import {
  ArrowRight,
  CheckCircle2,
  Download,
  HardDrive,
  Lock,
  ShieldCheck,
  Smartphone,
  Sparkles,
  X,
} from 'lucide-react'
import { useState } from 'react'
import { APP_INFO, SCREENSHOTS } from '../data/appData'

const MOCKUP_TABS = [
  { id: 0, label: 'Home' },
  { id: 1, label: 'KHQR Pay' },
  { id: 2, label: 'Campus ID' },
  { id: 3, label: 'E-Receipt' },
]

export function HeroSection({ downloader }) {
  const [activeScreenIdx, setActiveScreenIdx] = useState(0)
  const {
    downloadCount,
    isDownloading,
    isCompleted,
    progress,
    loadedFormatted,
    totalFormatted,
    startDownload,
    cancelDownload,
    dismissConfirmation,
    recordDirectDownload,
  } = downloader

  const currentScreen = SCREENSHOTS[activeScreenIdx] || SCREENSHOTS[0]

  return (
    <section
      id="top"
      className="relative overflow-hidden pt-10 pb-20 sm:pt-16 sm:pb-28 lg:pt-20"
    >
      {/* Decorative Ambient Gradient Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute -top-36 left-1/2 h-[540px] w-[920px] -translate-x-1/2 rounded-full bg-gradient-to-tr from-emerald-500/20 via-teal-400/15 to-amber-400/20 blur-3xl dark:from-emerald-500/20 dark:via-emerald-800/20 dark:to-amber-500/15" />
        <div className="absolute top-1/3 -right-32 h-80 w-80 rounded-full bg-amber-400/15 blur-3xl dark:bg-amber-400/10" />
        <div className="absolute bottom-0 -left-28 h-80 w-80 rounded-full bg-emerald-600/15 blur-3xl dark:bg-emerald-500/15" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Branding, Copy, CTAs, Metadata */}
          <div className="lg:col-span-7">
            {/* Official University Pill */}
            <div className="inline-flex flex-wrap items-center gap-2.5 rounded-full border border-emerald-700/15 bg-white/90 px-3.5 py-1.5 shadow-sm backdrop-blur-md dark:border-emerald-400/20 dark:bg-emerald-950/75">
              <img
                src="/branding/rupp-logo.png"
                alt="Royal University of Phnom Penh Crest"
                className="h-5 w-5 object-contain"
                width="20"
                height="20"
              />
              <span className="font-khmer text-xs font-semibold text-emerald-900 dark:text-emerald-200">
                {APP_INFO.khmerSubtitle}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-amber-400/20 px-2 py-0.5 text-[11px] font-bold text-amber-800 dark:bg-amber-400/20 dark:text-amber-300">
                <Sparkles className="h-3 w-3" />
                v{APP_INFO.version} Release
              </span>
            </div>

            {/* App Logo + Title */}
            <div className="mt-6 flex items-center gap-4">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-2xl border-2 border-amber-400/70 bg-[#0A2A1E] shadow-xl shadow-emerald-950/25 sm:h-20 sm:w-20">
                <img
                  src="/branding/app-icon.webp"
                  alt="RUPP Pay Official Android Icon"
                  className="h-full w-full object-cover"
                  width="80"
                  height="80"
                />
              </div>
              <div>
                <p className="text-xs font-bold tracking-widest text-emerald-700 uppercase dark:text-amber-400">
                  {APP_INFO.organization}
                </p>
                <h1 className="font-display text-3xl font-extrabold tracking-tight text-slate-950 sm:text-5xl dark:text-white">
                  {APP_INFO.name}
                </h1>
              </div>
            </div>

            <h2 className="font-display mt-5 text-2xl leading-snug font-bold text-slate-800 sm:text-3xl dark:text-emerald-50">
              Pay Tuition via KHQR, Manage Campus Cards &amp; Access Official E-Receipts in Seconds.
            </h2>

            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
              {APP_INFO.description}
            </p>

            {/* Primary & Secondary Action Buttons */}
            <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={startDownload}
                disabled={isDownloading}
                className="group relative inline-flex items-center justify-center gap-3 rounded-2xl bg-gradient-to-r from-[#0A2A1E] via-[#144934] to-[#1E6B4A] px-7 py-4 text-base font-bold text-white shadow-xl shadow-emerald-950/25 ring-1 ring-amber-400/40 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-2xl hover:brightness-110 active:translate-y-0 disabled:cursor-wait dark:from-emerald-500 dark:via-emerald-600 dark:to-teal-600 dark:text-slate-950 dark:ring-emerald-300/50"
              >
                <Download className="h-5 w-5 transition-transform group-hover:translate-y-0.5" />
                <span>
                  {isDownloading
                    ? `Downloading APK (${progress}%)`
                    : 'Download for Android'}
                </span>
                <span className="rounded-lg bg-white/15 px-2 py-0.5 text-xs font-semibold text-amber-200 dark:bg-slate-950/20 dark:text-slate-950">
                  {APP_INFO.fileSize}
                </span>
              </button>

              <a
                href="#features"
                className="inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-300 bg-white/90 px-6 py-4 text-base font-semibold text-slate-800 shadow-sm backdrop-blur transition-all hover:-translate-y-0.5 hover:border-emerald-500/50 hover:bg-emerald-50/70 hover:text-emerald-950 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-slate-100 dark:hover:border-emerald-500/50 dark:hover:bg-emerald-900/60"
              >
                <span>Learn More</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>

            {/* Live Progress Indicator */}
            {isDownloading && (
              <div
                role="status"
                aria-live="polite"
                className="mt-5 max-w-xl rounded-2xl border border-emerald-500/30 bg-white/95 p-4 shadow-lg dark:border-emerald-500/30 dark:bg-[#0B271C]"
              >
                <div className="flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-emerald-200">
                  <span>
                    Downloading <strong>{APP_INFO.downloadFilename}</strong>...
                  </span>
                  <div className="flex items-center gap-3">
                    <span>
                      {loadedFormatted} / {totalFormatted} ({progress}%)
                    </span>
                    <button
                      type="button"
                      onClick={cancelDownload}
                      className="text-rose-600 hover:underline dark:text-rose-400"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
                <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-emerald-100 dark:bg-emerald-950">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-emerald-600 to-amber-400 transition-all duration-150"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>
            )}

            {/* Download Confirmation Banner */}
            {isCompleted && (
              <div
                role="alert"
                className="mt-5 max-w-xl rounded-2xl border border-emerald-500/40 bg-emerald-50/95 p-4 shadow-md dark:border-emerald-400/30 dark:bg-emerald-950/85"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                    <div className="text-sm">
                      <p className="font-bold text-emerald-950 dark:text-emerald-100">
                        Download Started — {APP_INFO.downloadFilename} ({APP_INFO.fileSize})
                      </p>
                      <p className="mt-1 text-emerald-800/90 dark:text-emerald-200/80">
                        Open <strong>{APP_INFO.downloadFilename}</strong> from your Android
                        notifications or Downloads folder and tap <strong>Install</strong>.{' '}
                        <a
                          href="#install-guide"
                          className="font-semibold underline hover:text-emerald-950 dark:hover:text-white"
                        >
                          View 3-step install guide →
                        </a>
                      </p>
                      <p className="mt-1.5 text-xs text-emerald-700 dark:text-emerald-300/80">
                        Didn&apos;t start automatically?{' '}
                        <a
                          href={APP_INFO.apkPath}
                          download={APP_INFO.downloadFilename}
                          onClick={recordDirectDownload}
                          className="font-bold underline"
                        >
                          Click here for direct APK download
                        </a>
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={dismissConfirmation}
                    aria-label="Dismiss confirmation"
                    className="rounded-lg p-1 text-emerald-700 hover:bg-emerald-200/60 dark:text-emerald-300 dark:hover:bg-emerald-800/50"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>
            )}

            {/* Quick Technical Specs Strip */}
            <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div className="rounded-2xl border border-slate-200/80 bg-white/80 px-4 py-3 backdrop-blur dark:border-emerald-800/50 dark:bg-emerald-950/45">
                <div className="flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-emerald-300/75">
                  <Smartphone className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                  <span>Requires</span>
                </div>
                <p className="mt-1 text-sm font-bold text-slate-900 dark:text-white">
                  Android 7.0+
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200/80 bg-white/80 px-4 py-3 backdrop-blur dark:border-emerald-800/50 dark:bg-emerald-950/45">
                <div className="flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-emerald-300/75">
                  <HardDrive className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                  <span>APK Size</span>
                </div>
                <p className="mt-1 text-sm font-bold text-slate-900 dark:text-white">
                  {APP_INFO.fileSize}
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200/80 bg-white/80 px-4 py-3 backdrop-blur dark:border-emerald-800/50 dark:bg-emerald-950/45">
                <div className="flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-emerald-300/75">
                  <Download className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                  <span>Downloads</span>
                </div>
                <p className="mt-1 text-sm font-bold text-slate-900 dark:text-white">
                  {downloadCount.toLocaleString()}+
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200/80 bg-white/80 px-4 py-3 backdrop-blur dark:border-emerald-800/50 dark:bg-emerald-950/45">
                <div className="flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-emerald-300/75">
                  <Lock className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400" />
                  <span>Security</span>
                </div>
                <p className="mt-1 text-sm font-bold text-slate-900 dark:text-white">
                  256-Bit SSL
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Android Mobile Phone Mockup */}
          <div className="relative mx-auto flex w-full max-w-md flex-col items-center lg:col-span-5">
            {/* Floating Verified Badge */}
            <div className="animate-float-slow absolute -top-4 -left-2 z-20 hidden items-center gap-2.5 rounded-2xl border border-emerald-200 bg-white/95 px-3.5 py-2.5 shadow-xl backdrop-blur sm:flex dark:border-emerald-700/70 dark:bg-[#0B291E]/95">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-bold text-slate-900 dark:text-white">
                  Verified APK Build
                </p>
                <p className="text-[11px] text-slate-500 dark:text-emerald-200/75">
                  Bakong KHQR · OTP Ready
                </p>
              </div>
            </div>

            {/* Glow behind phone */}
            <div
              aria-hidden="true"
              className="animate-pulse-glow absolute inset-6 -z-10 rounded-[3rem] bg-gradient-to-b from-emerald-500/30 via-teal-500/20 to-amber-400/30 blur-2xl"
            />

            {/* Android Phone Bezel */}
            <div className="relative w-[300px] rounded-[2.8rem] border-[8px] border-slate-900 bg-slate-900 p-2 shadow-2xl ring-1 ring-white/15 sm:w-[326px] dark:border-[#10291F] dark:bg-[#0A1B14] dark:ring-amber-400/25">
              {/* Side Power & Volume Buttons */}
              <div className="absolute top-28 -right-[11px] h-12 w-[3px] rounded-r bg-slate-700" />
              <div className="absolute top-44 -right-[11px] h-16 w-[3px] rounded-r bg-slate-700" />

              {/* Inner Screen */}
              <div className="overflow-hidden rounded-[2.2rem] bg-white">
                <img
                  src={currentScreen.src}
                  alt={`RUPP Pay Mobile Screen – ${currentScreen.title}`}
                  className="h-auto w-full select-none object-cover transition-opacity duration-300"
                  width="380"
                  height="780"
                />
              </div>
            </div>

            {/* Interactive Mockup Screen Switcher */}
            <div
              role="tablist"
              aria-label="Preview RUPP Pay screens in phone mockup"
              className="mt-5 inline-flex items-center gap-1 rounded-2xl border border-slate-200/90 bg-white/90 p-1.5 shadow-md backdrop-blur dark:border-emerald-800/70 dark:bg-emerald-950/80"
            >
              {MOCKUP_TABS.map((tab) => {
                const active = activeScreenIdx === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveScreenIdx(tab.id)}
                    className={`rounded-xl px-3 py-1.5 text-xs font-bold transition-all ${
                      active
                        ? 'bg-[#0F3D2B] text-white shadow-sm dark:bg-amber-400 dark:text-slate-950'
                        : 'text-slate-600 hover:bg-emerald-50 hover:text-emerald-900 dark:text-emerald-200/80 dark:hover:bg-emerald-900/50'
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
