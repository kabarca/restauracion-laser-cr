"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { Upload, X, ArrowLeft, ArrowRight } from "lucide-react";
import { OptionCard } from "@/components/ui/OptionCard";
import { StepIndicator, type Step } from "@/components/service-evaluation/StepIndicator";
import { EASE_OUT_EXPO } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { buildWhatsAppLink } from "@/lib/site-config";
import { scrollElementIntoView } from "@/lib/smooth-scroll";
import { trackEvent } from "@/lib/analytics";
import {
  WORK_LOCATIONS,
  PROVINCES,
  MATERIAL_TYPES,
  SURFACE_CONDITIONS,
  COATINGS,
  PAINT_AGES,
  COATING_THICKNESS,
  HAS_DETAILS_OPTIONS,
  ELECTRICAL_ACCESS_OPTIONS,
  VENTILATION_OPTIONS,
} from "@/lib/service-evaluation-options";

type SubmitState = "idle" | "submitting" | "success" | "error";

const MAX_FILES = 6;
const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024;

const STEPS: Step[] = [
  { id: 1, title: "Contacto" },
  { id: 2, title: "Material" },
  { id: 3, title: "Revestimiento" },
  { id: 4, title: "Dimensiones" },
  { id: 5, title: "Entorno" },
  { id: 6, title: "Fotos" },
];
const LAST_STEP = STEPS.length;

const fieldLabelClasses = "text-sm font-semibold";
const textInputClasses =
  "rounded-brand border border-text/20 bg-bg px-4 py-3 text-sm font-normal outline-none focus:border-accent";

const whatsappFallbackHref = buildWhatsAppLink(
  "Hola, quiero contarles sobre mi proyecto de restauración (formulario de evaluación).",
);

function StepHeading({ title, helper }: { title: string; helper?: string }) {
  return (
    <legend className="mb-4 flex w-full flex-col gap-2">
      <span className="font-display text-xl font-bold text-text sm:text-2xl">{title}</span>
      {helper && <span className="text-sm font-normal text-text/60">{helper}</span>}
    </legend>
  );
}

export function ServiceEvaluationForm() {
  const [state, setState] = useState<SubmitState>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const [step, setStep] = useState(1);
  // Lets someone jump back to a completed step without unlocking the ones ahead.
  const [furthest, setFurthest] = useState(1);

  // Text fields are controlled so a step can be validated before advancing; the
  // optional "otro" inputs stay uncontrolled since nothing gates on them.
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [dimensions, setDimensions] = useState("");

  const [workLocation, setWorkLocation] = useState("");
  const [locationProvince, setLocationProvince] = useState("");

  const [materialType, setMaterialType] = useState("");
  const [surfaceCondition, setSurfaceCondition] = useState("");
  const [coatingToRemove, setCoatingToRemove] = useState<string[]>([]);
  const [paintAge, setPaintAge] = useState("");
  const [coatingThickness, setCoatingThickness] = useState("");
  const [hasDetails, setHasDetails] = useState("");
  const [electricalAccess, setElectricalAccess] = useState("");
  const [ventilation, setVentilation] = useState("");

  const [files, setFiles] = useState<File[]>([]);
  const [fileError, setFileError] = useState("");
  const [isDragging, setIsDragging] = useState(false);

  const topRef = useRef<HTMLDivElement>(null);
  const successRef = useRef<HTMLDivElement>(null);

  // The confirmation is far shorter than the form it replaces, so the reader is left
  // parked below the footer looking at nothing unless we bring them back up to it.
  useEffect(() => {
    if (state === "success" && successRef.current) scrollElementIntoView(successRef.current);
  }, [state]);

  function toggleCoating(value: string, checked: boolean) {
    setCoatingToRemove((prev) => (checked ? [...prev, value] : prev.filter((v) => v !== value)));
    if (value === "pintura" && !checked) setPaintAge("");
  }

  /** Returns the first problem with a step, or null when it is complete. */
  function validateStep(target: number): string | null {
    switch (target) {
      case 1:
        if (name.trim().length < 2) return "Ingresá tu nombre completo o el de tu empresa.";
        // Count digits, not characters: "8901 9811" and "+506 8901-9811" are both fine.
        if (phone.replace(/\D/g, "").length < 8) return "Ingresá un número de teléfono válido.";
        if (!workLocation) return "Indicá dónde se realizaría el trabajo.";
        // Province only matters when we have to travel there.
        if (workLocation === "en-sitio" && !locationProvince) return "Seleccioná la provincia del trabajo.";
        return null;
      case 2:
        if (!materialType) return "Seleccioná el tipo de material o superficie.";
        if (!surfaceCondition) return "Seleccioná el estado de la superficie.";
        return null;
      case 3:
        if (coatingToRemove.length === 0) return "Seleccioná al menos un tipo de revestimiento a remover.";
        if (!coatingThickness) return "Seleccioná el grosor o número de capas aproximado.";
        return null;
      case 4:
        if (dimensions.trim().length === 0) return "Contanos las dimensiones aproximadas.";
        if (!hasDetails) return "Indicá si la superficie tiene relieves o detalles.";
        return null;
      case 5:
        if (!electricalAccess) return "Indicá si hay acceso a electricidad.";
        if (!ventilation) return "Indicá si el área es ventilada.";
        return null;
      case 6:
        if (files.length === 0) return "Adjuntá al menos una foto del objeto o superficie.";
        return null;
      default:
        return null;
    }
  }

  function goToStep(target: number) {
    setErrorMessage("");
    setStep(target);
    setFurthest((prev) => Math.max(prev, target));
    if (topRef.current) scrollElementIntoView(topRef.current, -120);
  }

  function goNext() {
    const problem = validateStep(step);
    if (problem) {
      setErrorMessage(problem);
      return;
    }
    const reached = Math.min(step + 1, LAST_STEP);
    // Step-level events are what reveal where a six-step form loses people.
    trackEvent("evaluation_step", { step: reached });
    goToStep(reached);
  }

  function goBack() {
    goToStep(Math.max(step - 1, 1));
  }

  function processFiles(fileList: FileList | File[]) {
    const selected = Array.from(fileList);

    const accepted: File[] = [];
    const rejected: string[] = [];

    for (const file of selected) {
      const isImageOrVideo = file.type.startsWith("image/") || file.type.startsWith("video/");
      if (!isImageOrVideo) {
        rejected.push(`${file.name} (formato no admitido)`);
        continue;
      }
      if (file.size > MAX_FILE_SIZE_BYTES) {
        rejected.push(`${file.name} (supera 5MB)`);
        continue;
      }
      accepted.push(file);
    }

    setFiles((prev) => [...prev, ...accepted].slice(0, MAX_FILES));
    setFileError(rejected.length > 0 ? `No se agregaron: ${rejected.join(", ")}` : "");
    if (accepted.length > 0) setErrorMessage("");
  }

  function handleFilesSelected(event: React.ChangeEvent<HTMLInputElement>) {
    if (event.target.files) processFiles(event.target.files);
    event.target.value = "";
  }

  function handleDragOver(event: React.DragEvent<HTMLLabelElement>) {
    event.preventDefault();
    setIsDragging(true);
  }

  function handleDragLeave(event: React.DragEvent<HTMLLabelElement>) {
    event.preventDefault();
    setIsDragging(false);
  }

  function handleDrop(event: React.DragEvent<HTMLLabelElement>) {
    event.preventDefault();
    setIsDragging(false);
    if (event.dataTransfer.files.length > 0) processFiles(event.dataTransfer.files);
  }

  function removeFile(index: number) {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  }

  // Enter inside a text field would submit the whole form from any step; on every
  // step but the last it should advance instead. Textareas keep their newlines.
  function handleKeyDown(event: React.KeyboardEvent<HTMLFormElement>) {
    if (event.key !== "Enter") return;
    const target = event.target as HTMLElement;
    if (target.tagName === "TEXTAREA") return;
    if (step !== LAST_STEP) {
      event.preventDefault();
      goNext();
    }
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage("");

    // Re-check everything, not just the visible step: someone could reach the end
    // and then clear a field on an earlier one.
    for (const { id } of STEPS) {
      const problem = validateStep(id);
      if (problem) {
        setErrorMessage(problem);
        goToStep(id);
        return;
      }
    }

    setState("submitting");

    const form = event.currentTarget;
    const formData = new FormData(form);
    files.forEach((file) => formData.append("files", file, file.name));

    try {
      const res = await fetch("/api/service-evaluation", { method: "POST", body: formData });

      if (!res.ok) {
        const data = await res.json().catch(() => null);
        throw new Error(data?.error ?? "No pudimos enviar tu formulario. Intentá de nuevo.");
      }

      trackEvent("evaluation_submit", { work_location: workLocation });
      setState("success");
      form.reset();
      setName("");
      setPhone("");
      setDimensions("");
      setWorkLocation("");
      setLocationProvince("");
      setMaterialType("");
      setSurfaceCondition("");
      setCoatingToRemove([]);
      setPaintAge("");
      setCoatingThickness("");
      setHasDetails("");
      setElectricalAccess("");
      setVentilation("");
      setFiles([]);
      setStep(1);
      setFurthest(1);
    } catch (error) {
      setState("error");
      setErrorMessage(error instanceof Error ? error.message : "Ocurrió un error inesperado.");
    }
  }

  if (state === "success") {
    return (
      <motion.div
        ref={successRef}
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4, ease: EASE_OUT_EXPO }}
        className="rounded-brand border border-accent bg-accent/5 p-8 text-center"
      >
        <h3 className="text-xl font-bold">¡Formulario enviado!</h3>
        <p className="mt-2 text-text/70">
          Vamos a revisar el detalle de tu proyecto y las fotos que compartiste, y te contactaremos pronto para
          coordinar la evaluación.
        </p>
      </motion.div>
    );
  }

  // Every step stays mounted and is hidden rather than unmounted, so FormData still
  // collects the whole form on submit. `required` is applied only to the visible
  // step: a required control inside a hidden container blocks submission with an
  // error the browser cannot focus.
  const on = (n: number) => step === n;

  return (
    <div ref={topRef} className="flex flex-col gap-8">
      <StepIndicator steps={STEPS} current={step} furthest={furthest} onJump={goToStep} />

      <form onSubmit={handleSubmit} onKeyDown={handleKeyDown} className="flex flex-col gap-8">
        <fieldset hidden={!on(1)} className="flex flex-col gap-4">
          <StepHeading title="Datos de contacto y ubicación" />

          <label className={cn("flex flex-col gap-2", fieldLabelClasses)}>
            Nombre completo / Empresa
            <input
              name="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required={on(1)}
              minLength={2}
              className={textInputClasses}
            />
          </label>

          <label className={cn("flex flex-col gap-2", fieldLabelClasses)}>
            Teléfono / WhatsApp
            <span className="text-xs font-normal text-text/50">Es la vía por la que te contactamos.</span>
            <input
              name="phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              placeholder="8888 8888"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required={on(1)}
              className={textInputClasses}
            />
          </label>

          <div className="flex flex-col gap-3">
            <span className={fieldLabelClasses}>¿Dónde se realizaría el trabajo?</span>
            <div className="flex flex-col gap-3">
              {WORK_LOCATIONS.map((option) => (
                <OptionCard
                  key={option.value}
                  type="radio"
                  name="workLocation"
                  value={option.value}
                  label={option.label}
                  checked={workLocation === option.value}
                  onChange={(checked) => {
                    if (!checked) return;
                    setWorkLocation(option.value);
                    // Province is only asked for on-site work; drop a stale answer.
                    if (option.value !== "en-sitio") setLocationProvince("");
                  }}
                  required={on(1)}
                />
              ))}
            </div>
          </div>

          {workLocation === "en-sitio" && (
            <div className="flex flex-col gap-3">
              <span className={fieldLabelClasses}>¿En qué provincia?</span>
              <div className="grid gap-3 sm:grid-cols-2">
                {PROVINCES.map((option) => (
                  <OptionCard
                    key={option.value}
                    type="radio"
                    name="locationProvince"
                    value={option.value}
                    label={option.label}
                    checked={locationProvince === option.value}
                    onChange={(checked) => checked && setLocationProvince(option.value)}
                  />
                ))}
              </div>
            </div>
          )}

          <label className={cn("flex flex-col gap-2", fieldLabelClasses)}>
            {/* One row: the parent label is a flex column, so these would otherwise stack. */}
            <span className="flex items-baseline gap-1.5">
              Cantón o zona <span className="font-normal text-text/50">(opcional)</span>
            </span>
            <span className="text-xs font-normal text-text/50">
              Ayuda a estimar el traslado — ejemplo: Escazú, Coyol, Tamarindo.
            </span>
            <input name="locationDetail" type="text" className={textInputClasses} />
          </label>
        </fieldset>

        <fieldset hidden={!on(2)} className="flex flex-col gap-6">
          <StepHeading title="Información del material base (sustrato)" />

          <div className="flex flex-col gap-3">
            <span className={fieldLabelClasses}>¿Qué tipo de material o superficie deseas restaurar?</span>
            <div className="flex flex-col gap-3">
              {MATERIAL_TYPES.map((option) => (
                <OptionCard
                  key={option.value}
                  type="radio"
                  name="materialType"
                  value={option.value}
                  label={option.label}
                  checked={materialType === option.value}
                  onChange={(checked) => checked && setMaterialType(option.value)}
                  required={on(2)}
                />
              ))}
            </div>
            {materialType === "otro" && (
              <input
                name="materialTypeOther"
                type="text"
                placeholder="Contanos qué material es"
                className={textInputClasses}
              />
            )}
          </div>

          <div className="flex flex-col gap-3">
            <span className={fieldLabelClasses}>¿En qué estado se encuentra la superficie?</span>
            <div className="grid gap-3 sm:grid-cols-2">
              {SURFACE_CONDITIONS.map((option) => (
                <OptionCard
                  key={option.value}
                  type="radio"
                  name="surfaceCondition"
                  value={option.value}
                  label={option.label}
                  checked={surfaceCondition === option.value}
                  onChange={(checked) => checked && setSurfaceCondition(option.value)}
                  required={on(2)}
                />
              ))}
            </div>
          </div>
        </fieldset>

        <fieldset hidden={!on(3)} className="flex flex-col gap-6">
          <StepHeading
            title="Revestimiento a remover"
            helper="¿Qué capa o residuo necesitas eliminar? Podés marcar varias opciones."
          />

          <div className="flex flex-col gap-3">
            {COATINGS.map((option) => (
              <div key={option.value} className="flex flex-col gap-3">
                <OptionCard
                  type="checkbox"
                  name="coatingToRemove"
                  value={option.value}
                  label={option.label}
                  checked={coatingToRemove.includes(option.value)}
                  onChange={(checked) => toggleCoating(option.value, checked)}
                />
                {option.value === "pintura" && coatingToRemove.includes("pintura") && (
                  <div className="ml-4 flex flex-col gap-2 border-l-2 border-text/10 pl-4">
                    <span className="text-xs font-semibold text-text/60">¿Es pintura reciente o antigua?</span>
                    <div className="grid gap-2 sm:grid-cols-2">
                      {PAINT_AGES.map((age) => (
                        <OptionCard
                          key={age.value}
                          type="radio"
                          name="paintAge"
                          value={age.value}
                          label={age.label}
                          checked={paintAge === age.value}
                          onChange={(checked) => checked && setPaintAge(age.value)}
                        />
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {coatingToRemove.includes("otro") && (
            <input
              name="coatingOtherText"
              type="text"
              placeholder="Contanos qué otro revestimiento hay que remover"
              className={textInputClasses}
            />
          )}

          <div className="flex flex-col gap-3">
            <span className={fieldLabelClasses}>¿Conocés el grosor aproximado o el número de capas a remover?</span>
            <div className="flex flex-col gap-3">
              {COATING_THICKNESS.map((option) => (
                <OptionCard
                  key={option.value}
                  type="radio"
                  name="coatingThickness"
                  value={option.value}
                  label={option.label}
                  checked={coatingThickness === option.value}
                  onChange={(checked) => checked && setCoatingThickness(option.value)}
                  required={on(3)}
                />
              ))}
            </div>
          </div>
        </fieldset>

        <fieldset hidden={!on(4)} className="flex flex-col gap-6">
          <StepHeading title="Dimensiones y estado del área" />

          <label className={cn("flex flex-col gap-2", fieldLabelClasses)}>
            Dimensiones aproximadas
            <span className="text-xs font-normal text-text/50">Ejemplo: 2m x 3m, o las dimensiones de la pieza</span>
            <input
              name="dimensions"
              type="text"
              value={dimensions}
              onChange={(e) => setDimensions(e.target.value)}
              required={on(4)}
              className={textInputClasses}
            />
          </label>

          <div className="flex flex-col gap-3">
            <span className={fieldLabelClasses}>¿La superficie tiene grietas, relieves o detalles complejos?</span>
            <div className="grid gap-3 sm:grid-cols-2">
              {HAS_DETAILS_OPTIONS.map((option) => (
                <OptionCard
                  key={option.value}
                  type="radio"
                  name="hasDetails"
                  value={option.value}
                  label={option.label}
                  checked={hasDetails === option.value}
                  onChange={(checked) => checked && setHasDetails(option.value)}
                  required={on(4)}
                />
              ))}
            </div>
          </div>
        </fieldset>

        <fieldset hidden={!on(5)} className="flex flex-col gap-6">
          <StepHeading title="Condición del entorno de trabajo" />

          <div className="flex flex-col gap-3">
            <span className={fieldLabelClasses}>
              ¿El espacio cuenta con acceso a conexión eléctrica de alta potencia?
            </span>
            <span className="text-xs font-normal text-text/50">Si el servicio es a domicilio</span>
            <div className="grid gap-3 sm:grid-cols-2">
              {ELECTRICAL_ACCESS_OPTIONS.map((option) => (
                <OptionCard
                  key={option.value}
                  type="radio"
                  name="electricalAccess"
                  value={option.value}
                  label={option.label}
                  checked={electricalAccess === option.value}
                  onChange={(checked) => checked && setElectricalAccess(option.value)}
                  required={on(5)}
                />
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <span className={fieldLabelClasses}>¿El área de trabajo es ventilada?</span>
            <div className="grid gap-3 sm:grid-cols-2">
              {VENTILATION_OPTIONS.map((option) => (
                <OptionCard
                  key={option.value}
                  type="radio"
                  name="ventilation"
                  value={option.value}
                  label={option.label}
                  checked={ventilation === option.value}
                  onChange={(checked) => checked && setVentilation(option.value)}
                  required={on(5)}
                />
              ))}
            </div>
          </div>
        </fieldset>

        <fieldset hidden={!on(6)} className="flex flex-col gap-4">
          <StepHeading
            title="Evidencia visual"
            helper="Adjuntá 2 a 3 fotos claras del objeto o superficie a restaurar, y un acercamiento al detalle del revestimiento."
          />

          <div className="flex flex-col gap-3">
            <label
              htmlFor="evidence-files"
              onDragOver={handleDragOver}
              onDragEnter={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              className={cn(
                "flex cursor-pointer flex-col items-center justify-center gap-2 rounded-brand border-2 border-dashed border-text/25 bg-bg px-4 py-8 text-center transition-colors duration-200 hover:border-accent",
                isDragging && "border-accent bg-accent/10",
              )}
            >
              <Upload className="h-6 w-6 text-secondary" aria-hidden="true" />
              <span className="text-sm font-semibold">
                {isDragging ? "Soltá los archivos aquí" : "Tocá o arrastrá fotos o video aquí"}
              </span>
              <span className="text-xs text-text/50">Máx. {MAX_FILES} archivos, 5MB cada uno</span>
              <input
                id="evidence-files"
                type="file"
                accept="image/*,video/*"
                multiple
                onChange={handleFilesSelected}
                className="sr-only"
              />
            </label>

            {fileError && <p className="text-sm text-accent-link">{fileError}</p>}

            {files.length > 0 && (
              <ul className="flex flex-col gap-2">
                {files.map((file, index) => (
                  <li
                    key={`${file.name}-${index}`}
                    className="flex items-center gap-3 rounded-brand border border-text/10 bg-bg px-4 py-2 text-sm"
                  >
                    <span className="flex-1 truncate">{file.name}</span>
                    <span className="shrink-0 text-xs text-text/50">{(file.size / (1024 * 1024)).toFixed(1)} MB</span>
                    <button
                      type="button"
                      onClick={() => removeFile(index)}
                      aria-label={`Quitar ${file.name}`}
                      className="shrink-0 text-text/50 transition-colors hover:text-accent-link"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </fieldset>

        <input name="honeypot" type="text" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

        {errorMessage && (
          <p role="alert" className="text-sm font-medium text-accent-link">
            {errorMessage}
          </p>
        )}

        <div className="flex flex-wrap items-center gap-3 border-t border-text/10 pt-6">
          {step > 1 && (
            <button
              type="button"
              onClick={goBack}
              className="inline-flex items-center gap-2 rounded-brand border border-text/20 px-5 py-3 text-sm font-semibold transition-colors hover:border-accent hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Atrás
            </button>
          )}

          {step < LAST_STEP ? (
            <button
              type="button"
              onClick={goNext}
              className="inline-flex items-center gap-2 rounded-brand bg-accent px-6 py-3 text-sm font-semibold uppercase tracking-wide text-surface transition-[background-color,transform] duration-300 ease-out hover:brightness-110 active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              Siguiente
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          ) : (
            <button
              type="submit"
              disabled={state === "submitting"}
              className="inline-flex items-center justify-center gap-2 rounded-brand bg-accent px-6 py-3 text-sm font-semibold uppercase tracking-wide text-surface transition-[background-color,transform] duration-300 ease-out hover:brightness-110 active:scale-[0.98] disabled:opacity-60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              {state === "submitting" ? "Enviando..." : "Enviar formulario"}
            </button>
          )}

          <span className="ml-auto text-xs text-text/50">
            ¿Preferís WhatsApp?{" "}
            <a
              href={whatsappFallbackHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent("whatsapp_click", { source: "evaluation_form_fallback" })}
              className="font-semibold text-accent-link hover:underline"
            >
              Escribinos
            </a>
          </span>
        </div>
      </form>
    </div>
  );
}
