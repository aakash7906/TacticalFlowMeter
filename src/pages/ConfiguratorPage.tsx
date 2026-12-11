import { useMemo, useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  BookmarkCheck,
  Check,
  Droplets,
  FlaskConical,
  Hammer,
  Layers,
  Shield,
  ShoppingCart,
  Wind,
} from 'lucide-react'
import {
  CALIBRATION_CERTS,
  CONFIG_TECHNOLOGIES,
  formatCurrency,
  HAZARDOUS_CERTS,
  OUTPUT_SIGNALS,
  PIPE_SIZES,
  PRESSURE_RATINGS,
  WETTED_MATERIALS,
  type CartItem,
  type SavedConfigRecord,
} from '@/data/catalog'
import { cn } from '@/lib/utils'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

interface ConfiguratorScreenProps {
  initialPreset?: SavedConfigRecord | null
  onBack: () => void
  onAddConfiguredToCart: (item: CartItem) => void
  onSaveConfiguration: (config: SavedConfigRecord) => void
}

const STEP_LABELS = ['Application', 'Specifications', 'Electronics & Certs', 'Review & Quote']

const BASE_PRICE = 2200

export function ConfiguratorScreen({
  initialPreset,
  onBack,
  onAddConfiguredToCart,
  onSaveConfiguration,
}: ConfiguratorScreenProps) {
  const [step, setStep] = useState(1)
  const [medium, setMedium] = useState<'liquid' | 'gas'>(initialPreset?.medium ?? 'liquid')
  const [pipeSizeId, setPipeSizeId] = useState(initialPreset?.pipeSizeId ?? '2.0')
  const [connection, setConnection] = useState<'NPT' | 'Flanged' | 'Sanitary'>(
    initialPreset?.connection ?? 'NPT',
  )
  const [materialId, setMaterialId] = useState(initialPreset?.materialId ?? '316L')
  const [technology, setTechnology] = useState(initialPreset?.technology ?? 'Vortex')
  const [pressure, setPressure] = useState(initialPreset?.pressure ?? '150#')
  const [output, setOutput] = useState(initialPreset?.output ?? '4-20mA + HART')
  const [hazardous, setHazardous] = useState(initialPreset?.hazardous ?? 'General')
  const [calibration, setCalibration] = useState(initialPreset?.calibration ?? 'Factory')
  const [savedToast, setSavedToast] = useState(false)

  const selectedPipe = PIPE_SIZES.find((p) => p.id === pipeSizeId) ?? PIPE_SIZES[2]
  const selectedMaterial =
    WETTED_MATERIALS.find((m) => m.id === materialId) ?? WETTED_MATERIALS[0]
  const selectedTech =
    CONFIG_TECHNOLOGIES.find((t) => t.id === technology) ?? CONFIG_TECHNOLOGIES[0]
  const selectedPressure =
    PRESSURE_RATINGS.find((p) => p.id === pressure) ?? PRESSURE_RATINGS[0]
  const selectedOutput = OUTPUT_SIGNALS.find((o) => o.id === output) ?? OUTPUT_SIGNALS[0]
  const selectedHazard = HAZARDOUS_CERTS.find((h) => h.id === hazardous) ?? HAZARDOUS_CERTS[0]
  const selectedCal = CALIBRATION_CERTS.find((c) => c.id === calibration) ?? CALIBRATION_CERTS[0]

  const totalPrice = useMemo(() => {
    return (
      BASE_PRICE +
      selectedPipe.delta +
      selectedMaterial.delta +
      selectedTech.delta +
      selectedPressure.delta +
      selectedOutput.delta +
      selectedHazard.delta +
      selectedCal.delta
    )
  }, [
    selectedPipe,
    selectedMaterial,
    selectedTech,
    selectedPressure,
    selectedOutput,
    selectedHazard,
    selectedCal,
  ])

  const partNumber = useMemo(() => {
    const techCode =
      technology === 'Coriolis'
        ? 'COR'
        : technology === 'Magnetic'
          ? 'MAG'
          : technology === 'Thermal'
            ? 'THM'
            : 'VRX'
    const medCode = medium === 'liquid' ? 'LIQ' : 'GAS'
    const sizeCode = pipeSizeId.replace('.', '')
    const connCode = connection === 'NPT' ? 'NPT' : connection === 'Flanged' ? 'FLG' : 'SAN'
    return `TFM-${techCode}-${medCode}-${sizeCode}-${connCode}-${selectedMaterial.code}`
  }, [technology, medium, pipeSizeId, connection, selectedMaterial])

  const materialIcon = (id: string) => {
    if (id === 'hastelloy') return FlaskConical
    if (id === 'brass') return Hammer
    if (id === 'carbon') return Layers
    return Shield
  }

  const techImage =
    technology === 'Coriolis'
      ? '/images/meters/coriolis-meter.webp'
      : technology === 'Magnetic'
        ? '/images/meters/magnetic-meter.webp'
        : technology === 'Thermal'
          ? '/images/meters/thermal-meter.webp'
          : '/images/meters/vortex-meter.webp'

  const handleAddToCart = () => {
    onAddConfiguredToCart({
      id: `cfg-${partNumber}-${Date.now()}`,
      name: `Custom ${selectedTech.label}`,
      subtitle: `${selectedPipe.short} • ${connection} • ${selectedMaterial.name}`,
      price: totalPrice,
      qty: 1,
      image: techImage,
      sku: partNumber,
    })
  }

  const handleSaveConfig = () => {
    onSaveConfiguration({
      id: `cfg-${Date.now()}`,
      name: `${selectedPipe.short} ${selectedTech.label} (${medium === 'liquid' ? 'Liquid' : 'Gas'})`,
      partNumber,
      medium,
      pipeSizeId,
      connection,
      materialId,
      technology,
      pressure,
      output,
      hazardous,
      calibration,
      price: totalPrice,
      updatedAt: 'Dec 01, 2026',
    })
    setSavedToast(true)
    window.setTimeout(() => setSavedToast(false), 1800)
  }

  return (
    <div className="min-h-screen w-full max-w-[480px] mx-auto bg-light-surface-container-low flex flex-col relative pb-32">
      {/* Top Sticky Lime Green Header */}
      <header className="bg-accent text-accent-foreground border-b border-border/60 px-3.5 sm:px-4 pt-4 pb-3 flex flex-col gap-2.5 sticky top-0 z-30 shadow-sm">
        <div className="flex items-center justify-between gap-2 min-w-0">
          <div className="flex items-center gap-2 min-w-0">
            <button
              type="button"
              onClick={() => (step > 1 ? setStep((s) => s - 1) : onBack())}
              aria-label="Back"
              className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-light-surface text-navy-deep hover:bg-light-surface-container transition-colors cursor-pointer shrink-0"
            >
              <ArrowLeft className="size-5" />
            </button>
            <h1 className="font-headline text-[17px] sm:text-[18px] leading-[24px] font-bold tracking-[-0.15px] text-on-brand-lime truncate">
              Configure Your Meter
            </h1>
          </div>
          <span className="px-2.5 py-1 rounded-full bg-navy-deep text-on-navy-deep font-mono text-[11px] font-semibold tabular-nums shrink-0">
            {step}/4
          </span>
        </div>

        <div className="flex flex-col gap-1.5">
          <div className="flex items-center justify-between font-label text-[12px] font-semibold text-on-brand-lime">
            <span>
              Step {step} of 4: {STEP_LABELS[step - 1]}
            </span>
            <span className="tabular-nums">{step * 25}%</span>
          </div>
          <div className="grid grid-cols-4 gap-1.5" role="progressbar" aria-valuenow={step * 25} aria-valuemin={0} aria-valuemax={100}>
            {[1, 2, 3, 4].map((seg) => (
              <div
                key={seg}
                className={cn(
                  'h-1.5 rounded-full transition-colors duration-150',
                  seg <= step ? 'bg-navy-deep' : 'bg-light-surface/75',
                )}
              />
            ))}
          </div>
        </div>
      </header>

      <main className="flex-1 px-2.5 pt-4 flex flex-col gap-5">
        {step === 1 && (
          <>
            {/* Process Medium Type */}
            <section className="flex flex-col gap-2">
              <h2 className="font-title text-[14px] font-bold text-light-on-surface">
                Process Medium Type
              </h2>
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => setMedium('liquid')}
                  className={cn(
                    'py-3 px-4 rounded-xl font-label text-[14px] font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer',
                    medium === 'liquid'
                      ? 'bg-navy-deep text-on-navy-deep shadow-xs'
                      : 'bg-light-surface border border-light-outline-variant text-light-on-surface hover:border-navy-action',
                  )}
                >
                  <Droplets className="size-4" />
                  <span>Liquid</span>
                </button>
                <button
                  type="button"
                  onClick={() => setMedium('gas')}
                  className={cn(
                    'py-3 px-4 rounded-xl font-label text-[14px] font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer',
                    medium === 'gas'
                      ? 'bg-navy-deep text-on-navy-deep shadow-xs'
                      : 'bg-light-surface border border-light-outline-variant text-light-on-surface hover:border-navy-action',
                  )}
                >
                  <Wind className="size-4" />
                  <span>Gas</span>
                </button>
              </div>
            </section>

            {/* Nominal Pipe Size */}
            <section className="flex flex-col gap-2">
              <label
                htmlFor="pipe-size-select"
                className="font-title text-[14px] font-bold text-light-on-surface"
              >
                Nominal Pipe Size (0.5&quot; to 96&quot;)
              </label>
              <Select value={pipeSizeId} onValueChange={setPipeSizeId}>
                <SelectTrigger
                  id="pipe-size-select"
                  className="w-full h-auto min-h-11 rounded-xl border-light-outline-variant bg-light-surface px-3.5 py-2.5 font-mono text-[13px] font-medium text-light-on-surface shadow-2xs"
                >
                  <SelectValue />
                </SelectTrigger>
                <SelectContent
                  position="popper"
                  className="w-(--radix-select-trigger-width) max-w-[calc(100vw-2rem)] bg-light-surface text-light-on-surface border border-light-outline-variant"
                >
                  {PIPE_SIZES.map((size) => (
                    <SelectItem
                      key={size.id}
                      value={size.id}
                      className="font-mono text-[12px] sm:text-[13px]"
                    >
                      {size.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </section>

            {/* Process Connection Type */}
            <section className="flex flex-col gap-2">
              <h2 className="font-title text-[14px] font-bold text-light-on-surface">
                Process Connection Type
              </h2>
              <div className="grid grid-cols-3 gap-2">
                {(['NPT', 'Flanged', 'Sanitary'] as const).map((conn) => {
                  const active = connection === conn
                  return (
                    <button
                      key={conn}
                      type="button"
                      onClick={() => setConnection(conn)}
                      className={cn(
                        'py-2.5 px-3 rounded-full font-label text-[13px] font-semibold transition-colors cursor-pointer',
                        active
                          ? 'bg-navy-deep text-on-navy-deep'
                          : 'bg-light-surface border border-light-outline-variant text-light-on-surface hover:border-navy-action',
                      )}
                    >
                      {conn}
                    </button>
                  )
                })}
              </div>
            </section>

            {/* Wetted Body Material */}
            <section className="flex flex-col gap-2">
              <h2 className="font-title text-[14px] font-bold text-light-on-surface">
                Wetted Body Material
              </h2>
              <div className="grid grid-cols-2 gap-2.5">
                {WETTED_MATERIALS.map((mat) => {
                  const Icon = materialIcon(mat.id)
                  const active = materialId === mat.id
                  return (
                    <button
                      key={mat.id}
                      type="button"
                      onClick={() => setMaterialId(mat.id)}
                      className={cn(
                        'relative text-left rounded-2xl bg-light-surface p-3.5 flex flex-col gap-2.5 transition-all cursor-pointer',
                        active
                          ? 'border-2 border-navy-action shadow-xs'
                          : 'border border-light-outline-variant hover:border-navy-action/60',
                      )}
                    >
                      <div className="flex items-start justify-between">
                        <div
                          className={cn(
                            'w-8 h-8 rounded-lg flex items-center justify-center',
                            mat.id === 'brass'
                              ? 'bg-brand-lime-tint text-brand-lime-dark'
                              : 'bg-navy-tint text-navy-action',
                          )}
                        >
                          <Icon className="size-4" />
                        </div>
                        {active && (
                          <span className="w-5 h-5 rounded-full bg-navy-action text-white flex items-center justify-center">
                            <Check className="size-3" strokeWidth={3} />
                          </span>
                        )}
                      </div>
                      <div>
                        <div className="font-title text-[13px] font-bold text-light-on-surface">
                          {mat.name}
                        </div>
                        <div className="font-mono text-[11px] text-light-on-surface-variant">
                          {mat.subtitle}
                        </div>
                      </div>
                    </button>
                  )
                })}
              </div>
            </section>
          </>
        )}

        {step === 2 && (
          <>
            <section className="flex flex-col gap-2">
              <h2 className="font-title text-[14px] font-bold text-light-on-surface">
                Sensor Technology
              </h2>
              <div className="grid grid-cols-2 gap-2.5">
                {CONFIG_TECHNOLOGIES.map((tech) => {
                  const active = technology === tech.id
                  return (
                    <button
                      key={tech.id}
                      type="button"
                      onClick={() => setTechnology(tech.id)}
                      className={cn(
                        'relative text-left rounded-2xl bg-light-surface p-3.5 flex flex-col gap-1.5 transition-all cursor-pointer',
                        active
                          ? 'border-2 border-navy-action shadow-xs'
                          : 'border border-light-outline-variant hover:border-navy-action/60',
                      )}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-title text-[13px] font-bold text-light-on-surface">
                          {tech.label}
                        </span>
                        {active && (
                          <span className="w-4 h-4 rounded-full bg-navy-action text-white flex items-center justify-center">
                            <Check className="size-2.5" strokeWidth={3} />
                          </span>
                        )}
                      </div>
                      <p className="font-body text-[11px] text-light-on-surface-variant">
                        {tech.desc}
                      </p>
                      <span className="font-mono text-[11px] font-semibold text-navy-action mt-0.5">
                        {tech.delta === 0
                          ? 'Standard'
                          : tech.delta > 0
                            ? `+${formatCurrency(tech.delta)}`
                            : formatCurrency(tech.delta)}
                      </span>
                    </button>
                  )
                })}
              </div>
            </section>

            <section className="flex flex-col gap-2">
              <h2 className="font-title text-[14px] font-bold text-light-on-surface">
                ASME Pressure Class
              </h2>
              <div className="flex flex-col gap-2">
                {PRESSURE_RATINGS.map((pr) => {
                  const active = pressure === pr.id
                  return (
                    <button
                      key={pr.id}
                      type="button"
                      onClick={() => setPressure(pr.id)}
                      className={cn(
                        'w-full rounded-xl bg-light-surface px-4 py-3 flex items-center justify-between transition-all cursor-pointer',
                        active
                          ? 'border-2 border-navy-action'
                          : 'border border-light-outline-variant hover:border-navy-action/60',
                      )}
                    >
                      <span className="font-label text-[13px] font-semibold text-light-on-surface">
                        {pr.label}
                      </span>
                      <span className="font-mono text-[12px] text-light-on-surface-variant">
                        {pr.delta === 0 ? 'Included' : `+${formatCurrency(pr.delta)}`}
                      </span>
                    </button>
                  )
                })}
              </div>
            </section>
          </>
        )}

        {step === 3 && (
          <>
            <section className="flex flex-col gap-2">
              <h2 className="font-title text-[14px] font-bold text-light-on-surface">
                Output &amp; Communications
              </h2>
              <div className="flex flex-col gap-2">
                {OUTPUT_SIGNALS.map((sig) => {
                  const active = output === sig.id
                  return (
                    <button
                      key={sig.id}
                      type="button"
                      onClick={() => setOutput(sig.id)}
                      className={cn(
                        'w-full rounded-xl bg-light-surface px-4 py-3 flex items-center justify-between transition-all cursor-pointer',
                        active
                          ? 'border-2 border-navy-action'
                          : 'border border-light-outline-variant hover:border-navy-action/60',
                      )}
                    >
                      <span className="font-label text-[13px] font-semibold text-light-on-surface">
                        {sig.label}
                      </span>
                      <span className="font-mono text-[12px] text-light-on-surface-variant">
                        {sig.delta === 0 ? 'Included' : `+${formatCurrency(sig.delta)}`}
                      </span>
                    </button>
                  )
                })}
              </div>
            </section>

            <section className="flex flex-col gap-2">
              <h2 className="font-title text-[14px] font-bold text-light-on-surface">
                Hazardous Area Classification
              </h2>
              <div className="flex flex-col gap-2">
                {HAZARDOUS_CERTS.map((hz) => {
                  const active = hazardous === hz.id
                  return (
                    <button
                      key={hz.id}
                      type="button"
                      onClick={() => setHazardous(hz.id)}
                      className={cn(
                        'w-full rounded-xl bg-light-surface px-4 py-3 flex items-center justify-between transition-all cursor-pointer',
                        active
                          ? 'border-2 border-navy-action'
                          : 'border border-light-outline-variant hover:border-navy-action/60',
                      )}
                    >
                      <span className="font-label text-[13px] font-semibold text-light-on-surface">
                        {hz.label}
                      </span>
                      <span className="font-mono text-[12px] text-light-on-surface-variant">
                        {hz.delta === 0 ? 'Included' : `+${formatCurrency(hz.delta)}`}
                      </span>
                    </button>
                  )
                })}
              </div>
            </section>

            <section className="flex flex-col gap-2">
              <h2 className="font-title text-[14px] font-bold text-light-on-surface">
                Calibration Certificate
              </h2>
              <div className="flex flex-col gap-2">
                {CALIBRATION_CERTS.map((cal) => {
                  const active = calibration === cal.id
                  return (
                    <button
                      key={cal.id}
                      type="button"
                      onClick={() => setCalibration(cal.id)}
                      className={cn(
                        'w-full rounded-xl bg-light-surface px-4 py-3 flex items-center justify-between transition-all cursor-pointer',
                        active
                          ? 'border-2 border-navy-action'
                          : 'border border-light-outline-variant hover:border-navy-action/60',
                      )}
                    >
                      <span className="font-label text-[13px] font-semibold text-light-on-surface">
                        {cal.label}
                      </span>
                      <span className="font-mono text-[12px] text-light-on-surface-variant">
                        {cal.delta === 0 ? 'Included' : `+${formatCurrency(cal.delta)}`}
                      </span>
                    </button>
                  )
                })}
              </div>
            </section>
          </>
        )}

        {step === 4 && (
          <section className="bg-light-surface rounded-2xl border border-light-outline-variant p-4 flex flex-col gap-4 shadow-2xs">
            <div className="flex items-center gap-3">
              <div className="w-16 h-16 rounded-xl bg-light-surface-container-low p-1.5 flex items-center justify-center shrink-0">
                <img
                  src={techImage}
                  alt={selectedTech.label}
                  className="w-full h-full object-contain mix-blend-multiply"
                />
              </div>
              <div className="min-w-0">
                <span className="inline-flex rounded bg-brand-lime-tint px-2 py-0.5 font-mono text-[11px] font-semibold text-brand-lime-dark">
                  {partNumber}
                </span>
                <h2 className="font-headline text-[16px] font-bold text-light-on-surface mt-1">
                  Custom {selectedTech.label}
                </h2>
                <p className="font-body text-[12px] text-light-on-surface-variant">
                  Ready to build • Ships in 3–5 business days
                </p>
              </div>
            </div>

            <div className="divide-y divide-light-outline-variant text-[13px]">
              <div className="py-2 flex justify-between">
                <span className="text-light-on-surface-variant">Process Medium</span>
                <span className="font-semibold capitalize">{medium}</span>
              </div>
              <div className="py-2 flex justify-between">
                <span className="text-light-on-surface-variant">Line Size &amp; Connection</span>
                <span className="font-semibold">
                  {selectedPipe.short} • {connection}
                </span>
              </div>
              <div className="py-2 flex justify-between">
                <span className="text-light-on-surface-variant">Wetted Material</span>
                <span className="font-semibold">{selectedMaterial.name}</span>
              </div>
              <div className="py-2 flex justify-between">
                <span className="text-light-on-surface-variant">Pressure Class</span>
                <span className="font-semibold">{selectedPressure.label}</span>
              </div>
              <div className="py-2 flex justify-between">
                <span className="text-light-on-surface-variant">Output Signal</span>
                <span className="font-semibold">{selectedOutput.label}</span>
              </div>
              <div className="py-2 flex justify-between">
                <span className="text-light-on-surface-variant">Area Approval</span>
                <span className="font-semibold">{selectedHazard.label}</span>
              </div>
              <div className="py-2 flex justify-between">
                <span className="text-light-on-surface-variant">Calibration</span>
                <span className="font-semibold">{selectedCal.label}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleSaveConfig}
              className="w-full py-2.5 rounded-xl border border-light-outline-variant bg-light-surface-container-low font-label text-[13px] font-semibold text-navy-action flex items-center justify-center gap-2 hover:border-navy-action cursor-pointer"
            >
              <BookmarkCheck className="size-4" />
              <span>
                {savedToast ? 'Saved to Profile Configurations!' : 'Save Configuration to Profile'}
              </span>
            </button>
          </section>
        )}
      </main>

      {/* Sticky Bottom Price & Next Bar */}
      <footer className="fixed bottom-[76px] left-1/2 -translate-x-1/2 w-full max-w-[480px] bg-light-surface border-t border-light-outline-variant px-3.5 sm:px-4 py-3 z-30 flex flex-col gap-2.5 shadow-[0_-4px_16px_rgba(15,23,42,0.06)]">
        <div className="flex items-center justify-between">
          <span className="font-body text-[12px] text-light-on-surface-variant">
            Estimated Configuration Price
          </span>
          <span className="font-display text-[18px] font-extrabold text-light-on-surface tabular-nums">
            {formatCurrency(totalPrice)}
          </span>
        </div>

        <div className="flex items-center gap-2">
          {step > 1 && (
            <button
              type="button"
              onClick={() => setStep((s) => s - 1)}
              className="px-4 py-3 rounded-xl border border-light-outline-variant bg-light-surface font-label text-[13px] font-semibold text-light-on-surface hover:bg-light-surface-container cursor-pointer"
            >
              Back
            </button>
          )}
          {step < 4 ? (
            <button
              type="button"
              onClick={() => setStep((s) => s + 1)}
              className="flex-1 py-3 rounded-xl bg-navy-deep text-on-navy-deep font-label text-[14px] font-bold flex items-center justify-center gap-2 hover:bg-navy-action transition-colors cursor-pointer"
            >
              <span>Next</span>
              <ArrowRight className="size-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={handleAddToCart}
              className="flex-1 py-3 rounded-xl bg-brand-lime text-on-brand-lime font-label text-[14px] font-extrabold flex items-center justify-center gap-2 hover:brightness-95 transition-all cursor-pointer"
            >
              <ShoppingCart className="size-4" />
              <span>Add to Cart</span>
            </button>
          )}
        </div>
      </footer>
    </div>
  )
}
