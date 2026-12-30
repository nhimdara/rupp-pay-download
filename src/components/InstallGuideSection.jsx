import {
  AlertTriangle,
  CheckCircle2,
  Download,
  FileArchive,
  FolderOpen,
  ShieldCheck,
} from 'lucide-react'
import { APP_INFO, INSTALL_STEPS } from '../data/appData'

function StepIllustration({ step }) {
  if (step === 1) {
    return (
      <div className="rounded-2xl border border-emerald-200/80 bg-gradient-to-br from-emerald-50 to-white p-4 dark:border-emerald-800/60 dark:from-[#082218] dark:to-[#0D2E21]">
        <div className="flex items-center justify-between rounded-xl bg-[#0F3D2B] px-3.5 py-2.5 text-white shadow-sm">
          <div className="flex items-center gap-2">
            <Download className="h-4 w-4 text-amber-300" />
            <span className="text-xs font-bold">Download APK</span>
          </div>
          <span className="rounded bg-white/15 px-1.5 py-0.5 text-[10px] font-semibold">
            {APP_INFO.fileSize}
          </span>
        </div>
        <div className="mt-2.5 flex items-center justify-between text-[11px] text-slate-600 dark:text-emerald-200/80">
          <span>Saving {APP_INFO.downloadFilename}...</span>
          <span className="font-bold text-emerald-700 dark:text-amber-300">100%</span>
        </div>
        <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-emerald-200/70 dark:bg-emerald-950">
          <div className="h-full w-full rounded-full bg-emerald-600 dark:bg-amber-400" />
        </div>
      </div>
    )
  }

  if (step === 2) {
    return (
      <div className="rounded-2xl border border-emerald-200/80 bg-gradient-to-br from-emerald-50 to-white p-4 dark:border-emerald-800/60 dark:from-[#082218] dark:to-[#0D2E21]">
        <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-3 shadow-sm dark:border-emerald-800 dark:bg-[#0A241A]">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-100 text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-300">
              <FileArchive className="h-4 w-4" />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-900 dark:text-white">
                {APP_INFO.downloadFilename}
              </p>
              <p className="text-[10px] text-slate-500 dark:text-emerald-200/70">
                Download complete · {APP_INFO.fileSize}
              </p>
            </div>
          </div>
          <span className="rounded-lg bg-emerald-600 px-2.5 py-1 text-[11px] font-bold text-white">
            Open
          </span>
        </div>
      </div>
    )
  }

  return (
    <div className="rounded-2xl border border-emerald-200/80 bg-gradient-to-br from-emerald-50 to-white p-4 dark:border-emerald-800/60 dark:from-[#082218] dark:to-[#0D2E21]">
      <div className="rounded-xl border border-slate-200 bg-white p-3 shadow-sm dark:border-emerald-800 dark:bg-[#0A241A]">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-slate-800 dark:text-slate-100">
            Allow from this source
          </span>
          {/* Toggle switch illustration */}
          <span className="inline-flex h-5 w-9 items-center rounded-full bg-emerald-600 p-0.5">
            <span className="ml-auto h-4 w-4 rounded-full bg-white shadow" />
          </span>
        </div>
        <div className="mt-2.5 flex items-center justify-end gap-2 border-t border-slate-100 pt-2 dark:border-emerald-900">
          <span className="text-[11px] font-medium text-slate-400">Cancel</span>
          <span className="rounded-md bg-[#0F3D2B] px-2.5 py-1 text-[11px] font-bold text-white dark:bg-amber-400 dark:text-slate-950">
            Install
          </span>
        </div>
      </div>
    </div>
  )
}

const STEP_ICONS = {
  1: Download,
  2: FolderOpen,
  3: ShieldCheck,
}

export function InstallGuideSection() {
  return (
    <section
      id="install-guide"
      className="relative border-t border-slate-200/70 bg-white py-20 sm:py-28 dark:border-emerald-900/40 dark:bg-[#081F16]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-emerald-100 px-3.5 py-1 text-xs font-bold tracking-wide text-emerald-800 uppercase dark:bg-emerald-500/15 dark:text-emerald-300">
            Easy 3-Step Setup
          </span>
          <h2 className="font-display mt-4 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl dark:text-white">
            How to Install {APP_INFO.name} on Android
          </h2>
          <p className="mt-3 text-base text-slate-600 sm:text-lg dark:text-slate-300">
            Installing the official APK takes less than 30 seconds on any Android 7.0+ smartphone.
          </p>
        </div>

        {/* 3 Step Cards */}
        <div className="mt-14 grid gap-8 lg:grid-cols-3">
          {INSTALL_STEPS.map((item) => {
            const Icon = STEP_ICONS[item.step] || Download
            return (
              <div
                key={item.step}
                className="relative flex flex-col justify-between rounded-3xl border border-slate-200/90 bg-slate-50/70 p-7 shadow-sm transition-all hover:border-emerald-500/45 hover:bg-white hover:shadow-lg dark:border-emerald-800/50 dark:bg-[#0B271C]/80 dark:hover:border-amber-400/40"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-2 rounded-full bg-[#0A2A1E] px-3.5 py-1 text-xs font-extrabold text-amber-300">
                      Step {item.step}
                    </span>
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-300">
                      <Icon className="h-5 w-5" />
                    </div>
                  </div>

                  <h3 className="font-display mt-5 text-2xl font-extrabold text-slate-950 dark:text-white">
                    Step {item.step}: {item.title}
                  </h3>
                  <p className="mt-1 text-xs font-semibold tracking-wide text-emerald-700 uppercase dark:text-amber-300/90">
                    {item.subtitle}
                  </p>

                  <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6">
                  <StepIllustration step={item.step} />
                  <p className="mt-3 flex items-start gap-1.5 text-xs text-slate-500 dark:text-emerald-200/70">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                    <span>{item.tip}</span>
                  </p>
                </div>
              </div>
            )
          })}
        </div>

        {/* Mandatory Android Security Notice */}
        <div className="mt-10 rounded-2xl border border-amber-400/45 bg-amber-50/90 p-5 sm:p-6 dark:border-amber-400/30 dark:bg-amber-950/30">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-400/25 text-amber-800 dark:text-amber-300">
              <AlertTriangle className="h-5 w-5" />
            </div>
            <div>
              <h4 className="font-display text-sm font-bold text-amber-950 sm:text-base dark:text-amber-200">
                Important Android Security Note
              </h4>
              <p className="mt-0.5 text-sm leading-relaxed text-amber-900/90 dark:text-amber-100/85">
                A website cannot silently install an Android APK in the background. For your
                protection, users must always open the downloaded{' '}
                <strong>{APP_INFO.downloadFilename}</strong> file and confirm installation directly
                through Android&apos;s system installer.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
