import { Gauge } from 'lucide-react'

/**
 * Full-screen mobile Splash Screen shown briefly on initial app launch.
 */
export function SplashScreen() {
  return (
    <div
      role="status"
      aria-label="Loading Tactical Flow Meter"
      className="fixed inset-0 z-50 flex flex-col items-center justify-between bg-slate-50 px-6 py-12 text-slate-900"
    >
      <div className="h-6" />

      <div className="flex flex-col items-center gap-4 text-center">
        <div className="relative flex h-24 w-24 items-center justify-center rounded-3xl border border-slate-200 bg-white p-2.5 shadow-md">
          <img
            src="/tfm-badge.png"
            alt="Tactical Flow Meter logo"
            className="h-full w-full rounded-2xl object-contain"
          />
        </div>

        <div className="space-y-1.5">
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">
            Tactical Flow Meter
          </h1>
          <p className="text-xs font-medium uppercase tracking-widest text-slate-500">
            Industrial • Laboratory • Calibration
          </p>
        </div>
      </div>

      <div className="flex w-full max-w-[220px] flex-col items-center gap-3">
        <div className="h-1 w-full overflow-hidden rounded-full bg-slate-200">
          <div className="h-full w-2/3 animate-pulse rounded-full bg-primary" />
        </div>
        <p className="inline-flex items-center gap-1.5 text-[11px] font-medium text-slate-500">
          <Gauge className="h-3.5 w-3.5 text-primary" />
          Salinas, CA • Precision Flow Instrumentation
        </p>
      </div>
    </div>
  );
}
