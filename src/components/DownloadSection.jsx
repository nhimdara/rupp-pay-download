import {
  Check,
  CheckCircle2,
  Copy,
  Cpu,
  Download,
  FileCheck,
  HardDrive,
  QrCode,
  ShieldCheck,
  Smartphone,
  Sparkles,
} from 'lucide-react'
import QRCode from 'qrcode'
import { useEffect, useState } from 'react'
import { APP_INFO } from '../data/appData'

export function DownloadSection({ downloader }) {
  const {
    downloadCount,
    isDownloading,
    isCompleted,
    progress,
    loadedFormatted,
    totalFormatted,
    startDownload,
    cancelDownload,
    recordDirectDownload,
  } = downloader

  const [qrDataUrl, setQrDataUrl] = useState('')
  const [apkAbsoluteUrl] = useState(() =>
    typeof window !== 'undefined'
      ? `${window.location.origin}${APP_INFO.apkPath}`
      : APP_INFO.apkPath
  )
  const [copiedHash, setCopiedHash] = useState(false)
  const [copiedLink, setCopiedLink] = useState(false)

  useEffect(() => {
    let active = true
    QRCode.toDataURL(apkAbsoluteUrl, {
      width: 300,
      margin: 2,
      errorCorrectionLevel: 'H',
      color: {
        dark: '#0A2A1E',
        light: '#FFFFFF',
      },
    })
      .then((url) => {
        if (active) setQrDataUrl(url)
      })
      .catch(() => {})

    return () => {
      active = false
    }
  }, [apkAbsoluteUrl])

  const handleCopyChecksum = async () => {
    try {
      await navigator.clipboard.writeText(APP_INFO.sha256)
      setCopiedHash(true)
      setTimeout(() => setCopiedHash(false), 2200)
    } catch {
      // Clipboard unavailable
    }
  }

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(apkAbsoluteUrl)
      setCopiedLink(true)
      setTimeout(() => setCopiedLink(false), 2200)
    } catch {
      // Clipboard unavailable
    }
  }

  return (
    <section
      id="download"
      className="relative border-t border-slate-200/70 bg-gradient-to-b from-slate-100/80 via-emerald-50/50 to-slate-50 py-20 sm:py-28 dark:border-emerald-900/40 dark:from-[#061811] dark:via-[#0B281C] dark:to-[#061811]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-amber-400/25 px-3.5 py-1 text-xs font-bold tracking-wide text-amber-900 uppercase dark:bg-amber-400/15 dark:text-amber-300">
            <Sparkles className="h-3.5 w-3.5" />
            Official Production APK
          </span>
          <h2 className="font-display mt-4 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl dark:text-white">
            Download {APP_INFO.name} for Android
          </h2>
          <p className="mt-3 text-base text-slate-600 sm:text-lg dark:text-slate-300">
            Download directly to your Android phone or scan the QR code below with your mobile
            camera for instant installation.
          </p>
        </div>

        <div className="mt-12 grid items-stretch gap-8 lg:grid-cols-12">
          {/* Main Release & Download Card */}
          <div className="flex flex-col justify-between rounded-3xl border border-emerald-900/15 bg-white p-7 shadow-xl sm:p-10 lg:col-span-7 dark:border-emerald-700/40 dark:bg-[#0B251B]">
            <div>
              {/* App Header inside Download Card */}
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200/80 pb-6 dark:border-emerald-800/60">
                <div className="flex items-center gap-4">
                  <img
                    src="/branding/app-icon.webp"
                    alt="RUPP Pay Icon"
                    className="h-16 w-16 rounded-2xl border-2 border-amber-400/60 bg-[#0A2A1E] object-cover shadow-md"
                    width="64"
                    height="64"
                  />
                  <div>
                    <div className="flex items-center gap-2.5">
                      <h3 className="font-display text-2xl font-extrabold text-slate-950 dark:text-white">
                        {APP_INFO.name}
                      </h3>
                      <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-extrabold text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-300">
                        v{APP_INFO.version}
                      </span>
                    </div>
                    <p className="mt-0.5 text-sm text-slate-500 dark:text-emerald-200/75">
                      {APP_INFO.organization} · Production Release
                    </p>
                  </div>
                </div>

                {/* Live Download Counter Pill */}
                <div className="rounded-2xl border border-emerald-200 bg-emerald-50/80 px-4 py-2.5 text-right dark:border-emerald-700/60 dark:bg-emerald-950/70">
                  <p className="text-[11px] font-bold tracking-wider text-emerald-700 uppercase dark:text-emerald-300">
                    Total Downloads
                  </p>
                  <p
                    data-testid="download-counter"
                    className="font-display text-xl font-extrabold text-emerald-950 dark:text-amber-300"
                  >
                    {downloadCount.toLocaleString()}
                  </p>
                </div>
              </div>

              {/* Release Specifications Grid */}
              <dl className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-slate-200/80 bg-slate-50/80 p-4 dark:border-emerald-800/50 dark:bg-emerald-950/45">
                  <dt className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 dark:text-emerald-300/75">
                    <FileCheck className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                    Latest Version
                  </dt>
                  <dd className="mt-1 text-sm font-bold text-slate-900 dark:text-white">
                    Version {APP_INFO.version} (Build {APP_INFO.versionCode})
                  </dd>
                </div>

                <div className="rounded-2xl border border-slate-200/80 bg-slate-50/80 p-4 dark:border-emerald-800/50 dark:bg-emerald-950/45">
                  <dt className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 dark:text-emerald-300/75">
                    <HardDrive className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                    APK File Size
                  </dt>
                  <dd className="mt-1 text-sm font-bold text-slate-900 dark:text-white">
                    {APP_INFO.fileSize} (21,326,358 bytes)
                  </dd>
                </div>

                <div className="rounded-2xl border border-slate-200/80 bg-slate-50/80 p-4 dark:border-emerald-800/50 dark:bg-emerald-950/45">
                  <dt className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 dark:text-emerald-300/75">
                    <Smartphone className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                    Android Compatibility
                  </dt>
                  <dd className="mt-1 text-sm font-bold text-slate-900 dark:text-white">
                    {APP_INFO.minAndroid}
                  </dd>
                </div>

                <div className="rounded-2xl border border-slate-200/80 bg-slate-50/80 p-4 dark:border-emerald-800/50 dark:bg-emerald-950/45">
                  <dt className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 dark:text-emerald-300/75">
                    <Cpu className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                    Package &amp; SDK Target
                  </dt>
                  <dd
                    className="mt-1 truncate text-xs font-bold text-slate-900 dark:text-white"
                    title={APP_INFO.packageName}
                  >
                    {APP_INFO.sdkInfo}
                  </dd>
                </div>
              </dl>

              {/* SHA-256 Integrity Checksum */}
              <div className="mt-4 rounded-2xl border border-slate-200/80 bg-slate-50/80 px-4 py-3 dark:border-emerald-800/50 dark:bg-emerald-950/45">
                <div className="flex items-center justify-between gap-2">
                  <span className="flex items-center gap-1.5 text-xs font-semibold text-slate-600 dark:text-emerald-200/80">
                    <ShieldCheck className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                    SHA-256 Checksum
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyChecksum}
                    className="inline-flex items-center gap-1 rounded-lg bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 shadow-xs ring-1 ring-slate-200 transition hover:bg-emerald-50 hover:text-emerald-800 dark:bg-emerald-900/60 dark:text-emerald-200 dark:ring-emerald-700"
                  >
                    {copiedHash ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-300" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        Copy SHA-256
                      </>
                    )}
                  </button>
                </div>
                <p className="mt-1.5 break-all font-mono text-[11px] text-slate-500 dark:text-emerald-200/65">
                  {APP_INFO.sha256}
                </p>
              </div>
            </div>

            {/* Large Download Button + Live Progress + Confirmation */}
            <div className="mt-7">
              <button
                type="button"
                onClick={startDownload}
                disabled={isDownloading}
                data-testid="main-apk-download-btn"
                className="group flex w-full items-center justify-center gap-3 rounded-2xl bg-gradient-to-r from-[#0A2A1E] via-[#144934] to-[#1E6B4A] px-8 py-5 text-lg font-extrabold text-white shadow-xl shadow-emerald-950/25 ring-2 ring-amber-400/50 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-2xl hover:brightness-110 active:translate-y-0 disabled:cursor-wait dark:from-amber-400 dark:via-amber-400 dark:to-amber-500 dark:text-slate-950 dark:ring-amber-300/60"
              >
                <Download className="h-6 w-6 transition-transform group-hover:translate-y-0.5" />
                <span>
                  {isDownloading
                    ? `Downloading ${APP_INFO.downloadFilename} (${progress}%)`
                    : `Download APK (${APP_INFO.fileSize})`}
                </span>
              </button>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-emerald-200/70">
                <span>
                  Filename: <strong className="text-slate-700 dark:text-white">{APP_INFO.downloadFilename}</strong>
                </span>
                <a
                  href={APP_INFO.apkPath}
                  download={APP_INFO.downloadFilename}
                  onClick={recordDirectDownload}
                  className="font-semibold text-emerald-700 underline hover:text-emerald-900 dark:text-amber-300 dark:hover:text-amber-200"
                >
                  Direct browser APK link
                </a>
              </div>

              {/* Download Progress Bar */}
              {isDownloading && (
                <div
                  role="status"
                  aria-live="polite"
                  className="mt-4 rounded-2xl border border-emerald-500/35 bg-emerald-50/70 p-4 dark:bg-emerald-950/75"
                >
                  <div className="flex items-center justify-between text-xs font-bold text-emerald-950 dark:text-emerald-100">
                    <span>Streaming verified APK package...</span>
                    <div className="flex items-center gap-3">
                      <span>
                        {loadedFormatted} / {totalFormatted} ({progress}%)
                      </span>
                      <button
                        type="button"
                        onClick={cancelDownload}
                        className="text-rose-600 underline dark:text-rose-400"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                  <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-emerald-200 dark:bg-emerald-900">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-emerald-600 to-amber-500 transition-all duration-150"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                </div>
              )}

              {/* Download Confirmation Message */}
              {isCompleted && (
                <div
                  role="alert"
                  data-testid="download-confirmation"
                  className="mt-4 rounded-2xl border border-emerald-500/45 bg-emerald-50 p-4 dark:border-emerald-400/35 dark:bg-emerald-950/90"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                    <div className="text-sm">
                      <p className="font-bold text-emerald-950 dark:text-emerald-100">
                        Thank you for downloading {APP_INFO.name} v{APP_INFO.version}!
                      </p>
                      <p className="mt-1 text-emerald-900/85 dark:text-emerald-200/85">
                        Your file <strong>{APP_INFO.downloadFilename}</strong> is ready. Tap the
                        downloaded file on your Android phone, enable{' '}
                        <strong>Allow from this source</strong> if prompted, and press{' '}
                        <strong>Install</strong>.
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right Card: Dynamic Scan-to-Download QR Code */}
          <div className="flex flex-col items-center justify-between rounded-3xl border border-emerald-900/15 bg-gradient-to-b from-[#0A2A1E] via-[#103828] to-[#164D37] p-7 text-center text-white shadow-xl sm:p-10 lg:col-span-5">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1 text-xs font-bold text-amber-300">
                <QrCode className="h-3.5 w-3.5" />
                Scan with Android Camera
              </div>
              <h3 className="font-display mt-4 text-2xl font-extrabold text-white">
                Instant QR Download
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-emerald-100/80">
                Viewing on a laptop or desktop? Point your Android phone&apos;s camera at this QR
                code to download <strong>{APP_INFO.downloadFilename}</strong> directly.
              </p>
            </div>

            {/* Generated Real QR Code Canvas Image */}
            <div className="my-7">
              <div className="relative mx-auto flex h-60 w-60 items-center justify-center rounded-3xl border-4 border-amber-400/70 bg-white p-3 shadow-2xl">
                {qrDataUrl ? (
                  <>
                    <img
                      src={qrDataUrl}
                      alt={`QR Code to download ${APP_INFO.downloadFilename}`}
                      className="h-full w-full rounded-xl object-contain"
                      width="240"
                      height="240"
                    />
                    <div className="pointer-events-none absolute flex h-12 w-12 items-center justify-center rounded-xl border-2 border-white bg-[#0A2A1E] p-1 shadow-md">
                      <img
                        src="/branding/rupp-logo.png"
                        alt=""
                        className="h-full w-full object-contain"
                      />
                    </div>
                  </>
                ) : (
                  <div className="text-xs font-semibold text-slate-500">Generating QR...</div>
                )}
              </div>
              <p className="mt-3 font-mono text-[11px] break-all text-emerald-200/75">
                {apkAbsoluteUrl}
              </p>
            </div>

            {/* QR Helper Actions */}
            <div className="flex w-full flex-col gap-2.5 sm:flex-row">
              <button
                type="button"
                onClick={handleCopyLink}
                className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-xs font-bold text-white backdrop-blur transition hover:bg-white/20"
              >
                {copiedLink ? (
                  <>
                    <Check className="h-4 w-4 text-amber-300" />
                    Direct Link Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 text-amber-300" />
                    Copy Direct APK URL
                  </>
                )}
              </button>

              {qrDataUrl && (
                <a
                  href={qrDataUrl}
                  download="RUPP-Pay-Download-QR.png"
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-amber-400/40 bg-amber-400/15 px-4 py-3 text-xs font-bold text-amber-200 transition hover:bg-amber-400/25"
                >
                  <Download className="h-4 w-4" />
                  Save QR Image
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
