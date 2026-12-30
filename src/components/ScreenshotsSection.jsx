import { ChevronLeft, ChevronRight, Download, Expand, X } from 'lucide-react'
import { useCallback, useEffect, useState } from 'react'
import { APP_INFO, SCREENSHOTS } from '../data/appData'

export function ScreenshotsSection({ onDownload }) {
  const [selectedIdx, setSelectedIdx] = useState(null)

  const closePreview = useCallback(() => setSelectedIdx(null), [])

  const showPrev = useCallback(() => {
    setSelectedIdx((idx) =>
      idx === null ? null : (idx - 1 + SCREENSHOTS.length) % SCREENSHOTS.length
    )
  }, [])

  const showNext = useCallback(() => {
    setSelectedIdx((idx) => (idx === null ? null : (idx + 1) % SCREENSHOTS.length))
  }, [])

  useEffect(() => {
    if (selectedIdx === null) return

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') closePreview()
      if (e.key === 'ArrowLeft') showPrev()
      if (e.key === 'ArrowRight') showNext()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [closePreview, selectedIdx, showNext, showPrev])

  const activeShot = selectedIdx !== null ? SCREENSHOTS[selectedIdx] : null

  return (
    <section
      id="screenshots"
      className="relative border-t border-slate-200/70 bg-gradient-to-b from-slate-50 via-emerald-50/35 to-slate-50 py-20 sm:py-28 dark:border-emerald-900/40 dark:from-[#061811] dark:via-[#0A261B] dark:to-[#061811]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-amber-400/20 px-3.5 py-1 text-xs font-bold tracking-wide text-amber-900 uppercase dark:bg-amber-400/15 dark:text-amber-300">
              App Interface Gallery
            </span>
            <h2 className="font-display mt-3 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl dark:text-white">
              Explore RUPP Pay Inside &amp; Out
            </h2>
            <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
              Click any mobile screen below to open a high-resolution preview of RUPP Pay&apos;s
              clean Material 3 interface.
            </p>
          </div>

          <p className="text-xs font-semibold text-emerald-800 dark:text-emerald-300">
            Click any screenshot to enlarge ({SCREENSHOTS.length} screens)
          </p>
        </div>

        {/* Modern Responsive Gallery Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {SCREENSHOTS.map((shot, index) => (
            <button
              key={shot.id}
              type="button"
              onClick={() => setSelectedIdx(index)}
              aria-label={`Preview screenshot: ${shot.title}`}
              className="group flex flex-col rounded-3xl border border-slate-200/90 bg-white p-3.5 text-left shadow-sm transition-all duration-200 hover:-translate-y-1.5 hover:border-emerald-500/50 hover:shadow-xl dark:border-emerald-800/55 dark:bg-[#0B261B] dark:hover:border-amber-400/50"
            >
              <div className="relative w-full overflow-hidden rounded-2xl border border-slate-200/70 bg-slate-900 dark:border-emerald-900">
                <img
                  src={shot.src}
                  alt={shot.title}
                  loading="lazy"
                  width="380"
                  height="780"
                  className="h-auto w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
                {/* Hover Preview Pill */}
                <div className="absolute inset-0 flex items-center justify-center bg-slate-950/0 opacity-0 transition-all duration-200 group-hover:bg-slate-950/35 group-hover:opacity-100">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3.5 py-1.5 text-xs font-bold text-slate-900 shadow-lg">
                    <Expand className="h-3.5 w-3.5 text-emerald-700" />
                    Preview
                  </span>
                </div>
              </div>

              <div className="mt-3.5 px-1 pb-1">
                <span className="text-[11px] font-bold tracking-wide text-emerald-700 uppercase dark:text-amber-300">
                  {shot.category}
                </span>
                <h3 className="font-display mt-0.5 text-sm font-bold text-slate-900 dark:text-white">
                  {shot.title}
                </h3>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Full-Screen Screenshot Lightbox Modal */}
      {activeShot && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Screenshot preview: ${activeShot.title}`}
          onClick={closePreview}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 p-4 backdrop-blur-md"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-white/15 bg-white shadow-2xl md:flex-row dark:bg-[#0A241A]"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={closePreview}
              aria-label="Close screenshot preview"
              className="absolute top-4 right-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-slate-900/80 text-white transition hover:bg-slate-900 dark:bg-white/15 dark:hover:bg-white/25"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Phone Image Container */}
            <div className="relative flex items-center justify-center bg-gradient-to-b from-[#0A2A1E] to-[#123D2C] p-6 md:w-1/2">
              <button
                type="button"
                onClick={showPrev}
                aria-label="Previous screenshot"
                className="absolute left-3 flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur transition hover:bg-white/30"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <img
                src={activeShot.src}
                alt={activeShot.title}
                className="max-h-[72vh] w-auto rounded-3xl border-4 border-slate-900 shadow-2xl"
                width="380"
                height="780"
              />

              <button
                type="button"
                onClick={showNext}
                aria-label="Next screenshot"
                className="absolute right-3 flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur transition hover:bg-white/30"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            {/* Screenshot Details Panel */}
            <div className="flex flex-col justify-between p-6 sm:p-8 md:w-1/2">
              <div>
                <div className="flex items-center gap-2">
                  <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-300">
                    {activeShot.category}
                  </span>
                  <span className="text-xs font-semibold text-slate-400">
                    Screen {selectedIdx + 1} of {SCREENSHOTS.length}
                  </span>
                </div>

                <h3 className="font-display mt-4 text-2xl font-extrabold text-slate-950 dark:text-white">
                  {activeShot.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
                  {activeShot.caption}
                </p>

                {/* Thumbnail Strip */}
                <div className="mt-6 flex items-center gap-2">
                  {SCREENSHOTS.map((thumb, idx) => (
                    <button
                      key={thumb.id}
                      type="button"
                      onClick={() => setSelectedIdx(idx)}
                      aria-label={`View ${thumb.title}`}
                      className={`h-2.5 rounded-full transition-all ${
                        idx === selectedIdx
                          ? 'w-8 bg-emerald-600 dark:bg-amber-400'
                          : 'w-2.5 bg-slate-300 hover:bg-slate-400 dark:bg-emerald-800'
                      }`}
                    />
                  ))}
                </div>
              </div>

              <div className="mt-8 border-t border-slate-200 pt-5 dark:border-emerald-800/60">
                <button
                  type="button"
                  onClick={() => {
                    closePreview()
                    onDownload()
                  }}
                  className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#0F3D2B] to-[#1E6B4A] px-5 py-3.5 text-sm font-bold text-white shadow-lg transition hover:brightness-110 dark:from-emerald-500 dark:to-teal-500 dark:text-slate-950"
                >
                  <Download className="h-4 w-4" />
                  <span>
                    Download {APP_INFO.name} APK ({APP_INFO.fileSize})
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
