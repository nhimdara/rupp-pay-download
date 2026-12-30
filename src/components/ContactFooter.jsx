import {
  Clock,
  Download,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
} from 'lucide-react'
import { APP_INFO, CONTACT_INFO } from '../data/appData'

const CURRENT_YEAR = new Date().getFullYear()

export function ContactFooter({ onDownload, recordDirectDownload }) {
  return (
    <>
      {/* Contact Section */}
      <section
        id="contact"
        className="relative border-t border-slate-200/70 bg-slate-50 py-20 sm:py-24 dark:border-emerald-900/40 dark:bg-[#061811]"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <span className="inline-flex items-center gap-2 rounded-full bg-emerald-100 px-3.5 py-1 text-xs font-bold tracking-wide text-emerald-800 uppercase dark:bg-emerald-500/15 dark:text-emerald-300">
                Student Helpdesk
              </span>
              <h2 className="font-display mt-4 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl dark:text-white">
                Need Assistance Installing or Signing In?
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">
                Reach out to the Royal University of Phnom Penh Finance Office or your Faculty IT
                Desk for account credentials, tuition balance inquiries, or APK installation help.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={`mailto:${CONTACT_INFO.email}?subject=RUPP%20Pay%20Android%20App%20Support`}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#0F3D2B] px-5 py-3 text-sm font-bold text-white shadow-md transition hover:brightness-110 dark:bg-amber-400 dark:text-slate-950"
                >
                  <Mail className="h-4 w-4" />
                  Email Finance Support
                </a>
                <a
                  href={CONTACT_INFO.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition hover:border-emerald-500/50 hover:bg-emerald-50 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-slate-100"
                >
                  <span>Official RUPP Website</span>
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
              <div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs dark:border-emerald-800/55 dark:bg-[#0B251B]">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-100 text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-300">
                  <MapPin className="h-5 w-5" />
                </div>
                <h3 className="font-display mt-4 text-base font-bold text-slate-900 dark:text-white">
                  Campus Office
                </h3>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                  {CONTACT_INFO.campus}
                </p>
                <p className="mt-1 text-xs text-slate-500 dark:text-emerald-200/70">
                  {CONTACT_INFO.address}
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs dark:border-emerald-800/55 dark:bg-[#0B251B]">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-100 text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-300">
                  <Mail className="h-5 w-5" />
                </div>
                <h3 className="font-display mt-4 text-base font-bold text-slate-900 dark:text-white">
                  Email Support
                </h3>
                <p className="mt-1 text-sm">
                  <a
                    href={`mailto:${CONTACT_INFO.email}`}
                    className="font-semibold text-emerald-700 hover:underline dark:text-amber-300"
                  >
                    {CONTACT_INFO.email}
                  </a>
                </p>
                <p className="mt-1 text-xs text-slate-500 dark:text-emerald-200/70">
                  Faculty IT Desk: {CONTACT_INFO.itEmail}
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs dark:border-emerald-800/55 dark:bg-[#0B251B]">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-100 text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-300">
                  <Phone className="h-5 w-5" />
                </div>
                <h3 className="font-display mt-4 text-base font-bold text-slate-900 dark:text-white">
                  Phone Hotline
                </h3>
                <p className="mt-1 text-sm">
                  <a
                    href="tel:+85523883640"
                    className="font-semibold text-slate-800 hover:text-emerald-700 dark:text-slate-100 dark:hover:text-amber-300"
                  >
                    {CONTACT_INFO.phone}
                  </a>
                </p>
                <p className="mt-1 text-xs text-slate-500 dark:text-emerald-200/70">
                  Finance &amp; Student Identity Gateway Desk
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs dark:border-emerald-800/55 dark:bg-[#0B251B]">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-100 text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-300">
                  <Clock className="h-5 w-5" />
                </div>
                <h3 className="font-display mt-4 text-base font-bold text-slate-900 dark:text-white">
                  Support Hours
                </h3>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                  {CONTACT_INFO.hours}
                </p>
                <p className="mt-1 text-xs text-slate-500 dark:text-emerald-200/70">
                  24/7 Automated KHQR &amp; E-Receipt Processing
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-emerald-950/20 bg-[#071D15] text-emerald-100/85">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-12 md:items-center">
            <div className="md:col-span-6">
              <div className="flex items-center gap-3.5">
                <img
                  src="/branding/app-icon.webp"
                  alt="RUPP Pay Icon"
                  className="h-12 w-12 rounded-xl border border-amber-400/50 object-cover"
                  width="48"
                  height="48"
                />
                <div>
                  <p className="font-display text-lg font-extrabold text-white">
                    {APP_INFO.name}{' '}
                    <span className="text-xs font-semibold text-amber-300">
                      v{APP_INFO.version}
                    </span>
                  </p>
                  <p className="font-khmer text-xs text-emerald-200/75">
                    {APP_INFO.khmerSubtitle}
                  </p>
                </div>
              </div>
              <p className="mt-3 max-w-md text-xs leading-relaxed text-emerald-200/70">
                Official Android mobile payment &amp; digital campus card interface for students of
                the Royal University of Phnom Penh. Package:{' '}
                <code className="text-emerald-200/90">{APP_INFO.packageName}</code>
              </p>
            </div>

            <div className="flex flex-col gap-4 md:col-span-6 md:items-end">
              <div className="flex flex-wrap gap-4 text-xs font-semibold text-emerald-100/85">
                <a href="#features" className="hover:text-amber-300">
                  Features
                </a>
                <a href="#screenshots" className="hover:text-amber-300">
                  Screenshots
                </a>
                <a href="#install-guide" className="hover:text-amber-300">
                  Installation Guide
                </a>
                <a href="#download" className="hover:text-amber-300">
                  Download APK
                </a>
                <a href="#faq" className="hover:text-amber-300">
                  FAQ
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={onDownload}
                  className="inline-flex items-center gap-2 rounded-xl bg-amber-400 px-4 py-2 text-xs font-extrabold text-slate-950 transition hover:bg-amber-300"
                >
                  <Download className="h-3.5 w-3.5" />
                  Download {APP_INFO.downloadFilename} ({APP_INFO.fileSize})
                </button>
                <a
                  href={APP_INFO.apkPath}
                  download={APP_INFO.downloadFilename}
                  onClick={recordDirectDownload}
                  className="text-xs font-medium text-emerald-200/80 underline hover:text-white"
                >
                  Direct APK File
                </a>
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-emerald-200/65 sm:flex-row">
            <p>
              &copy; {CURRENT_YEAR} {APP_INFO.name} &middot; {APP_INFO.organization}.
              All rights reserved.
            </p>
            <p className="flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-amber-300" />
              <span>256-Bit SSL Encrypted &middot; Verified Production APK</span>
            </p>
          </div>
        </div>
      </footer>
    </>
  )
}
