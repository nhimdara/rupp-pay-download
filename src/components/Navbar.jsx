import { Download, Menu, Moon, Sun, X } from 'lucide-react'
import { useState } from 'react'
import { APP_INFO } from '../data/appData'

const NAV_LINKS = [
  { label: 'Features', href: '#features' },
  { label: 'Screenshots', href: '#screenshots' },
  { label: 'Install Guide', href: '#install-guide' },
  { label: 'Download', href: '#download' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
]

export function Navbar({ isDark, onToggleTheme, onDownload, isDownloading, progress }) {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 border-b border-emerald-900/10 bg-white/85 backdrop-blur-xl transition-colors dark:border-emerald-400/10 dark:bg-[#071D15]/85">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Brand */}
        <a
          href="#top"
          className="group flex items-center gap-3 focus:outline-none"
          aria-label="RUPP Pay Home"
        >
          <div className="relative flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-amber-400/50 bg-[#0A2A1E] shadow-md shadow-emerald-950/20 transition-transform duration-200 group-hover:scale-105">
            <img
              src="/branding/app-icon.webp"
              alt="RUPP Pay Logo"
              className="h-full w-full object-cover"
              width="44"
              height="44"
            />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-display text-lg font-extrabold tracking-tight text-slate-900 dark:text-white">
                {APP_INFO.name}
              </span>
              <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[11px] font-bold text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-300">
                v{APP_INFO.version}
              </span>
            </div>
            <p className="text-xs font-medium text-slate-500 dark:text-emerald-200/70">
              Royal University of Phnom Penh
            </p>
          </div>
        </a>

        {/* Desktop Links */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary Navigation">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-lg px-3.5 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-emerald-50 hover:text-emerald-900 dark:text-slate-300 dark:hover:bg-emerald-900/40 dark:hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-slate-100/80 text-slate-700 transition-all hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-800 dark:border-emerald-800/70 dark:bg-emerald-950/70 dark:text-amber-300 dark:hover:border-amber-400/50 dark:hover:bg-emerald-900/70"
          >
            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={onDownload}
            disabled={isDownloading}
            className="hidden items-center gap-2 rounded-xl bg-gradient-to-r from-[#0F3D2B] to-[#1E6B4A] px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-emerald-900/20 transition-all hover:brightness-110 active:scale-[0.98] disabled:cursor-wait disabled:opacity-85 sm:inline-flex dark:from-emerald-600 dark:to-teal-600"
          >
            <Download className="h-4 w-4" />
            <span>{isDownloading ? `Downloading ${progress}%` : 'Download APK'}</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 lg:hidden dark:border-emerald-800/70 dark:bg-emerald-950 dark:text-slate-200"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-200/80 bg-white px-4 pt-3 pb-5 shadow-xl lg:hidden dark:border-emerald-800/50 dark:bg-[#082017]">
          <nav className="flex flex-col gap-1" aria-label="Mobile Navigation">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3.5 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-emerald-50 hover:text-emerald-900 dark:text-slate-200 dark:hover:bg-emerald-900/50"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="mt-4 pt-3 border-t border-slate-100 dark:border-emerald-800/50">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false)
                onDownload()
              }}
              disabled={isDownloading}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#0F3D2B] to-[#1E6B4A] px-4 py-3 text-sm font-bold text-white shadow-lg shadow-emerald-950/25 dark:from-emerald-600 dark:to-teal-600"
            >
              <Download className="h-4 w-4" />
              <span>
                {isDownloading
                  ? `Downloading RUPP-Pay.apk (${progress}%)`
                  : `Download for Android (${APP_INFO.fileSize})`}
              </span>
            </button>
          </div>
        </div>
      )}
    </header>
  )
}
