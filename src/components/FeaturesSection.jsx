import {
  CheckCircle2,
  FileCheck2,
  GraduationCap,
  IdCard,
  QrCode,
  ShieldCheck,
  Wallet,
} from 'lucide-react'
import { FEATURES, PAYMENT_RAILS } from '../data/appData'

const ICON_MAP = {
  GraduationCap,
  QrCode,
  IdCard,
  FileCheck2,
  Wallet,
  ShieldCheck,
}

export function FeaturesSection() {
  return (
    <section
      id="features"
      className="relative border-t border-slate-200/70 bg-white py-20 sm:py-28 dark:border-emerald-900/40 dark:bg-[#081F16]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-emerald-100 px-3.5 py-1 text-xs font-bold tracking-wide text-emerald-800 uppercase dark:bg-emerald-500/15 dark:text-emerald-300">
            Built for RUPP Students
          </span>
          <h2 className="font-display mt-4 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl dark:text-white">
            Everything You Need for University Finance &amp; Campus Life
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
            Designed around Royal University of Phnom Penh&apos;s academic calendar, Cambodian
            KHQR banking standards, and digital campus services.
          </p>
        </div>

        {/* Supported Payment Rails Banner */}
        <div className="mt-12 overflow-hidden rounded-3xl border border-emerald-900/15 bg-gradient-to-br from-[#0A2A1E] via-[#123D2C] to-[#1A5A40] p-6 text-white shadow-xl sm:p-8">
          <div className="grid items-center gap-6 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="flex items-center gap-3">
                <img
                  src="/branding/rupp-campus.jpg"
                  alt="Royal University of Phnom Penh Campus"
                  className="h-16 w-24 shrink-0 rounded-xl border border-amber-400/40 object-cover shadow-md"
                  loading="lazy"
                  width="96"
                  height="64"
                />
                <div>
                  <p className="text-xs font-bold tracking-wider text-amber-300 uppercase">
                    Official Campus Fintech
                  </p>
                  <h3 className="font-display text-lg font-bold text-white sm:text-xl">
                    Multi-Bank Cambodian Checkout
                  </h3>
                </div>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-emerald-100/85">
                Skip long cashier queues at semester registration. Pay tuition in USD or KHR from
                anywhere and receive an instant Finance Office–approved digital receipt.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-7">
              {PAYMENT_RAILS.map((rail) => (
                <div
                  key={rail.name}
                  className="flex items-start gap-3 rounded-2xl border border-white/12 bg-white/8 p-4 backdrop-blur-sm"
                >
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" />
                  <div>
                    <p className="text-sm font-bold text-white">{rail.name}</p>
                    <p className="text-xs text-emerald-100/75">{rail.tag}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 6 Feature Cards */}
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature) => {
            const IconComponent = ICON_MAP[feature.icon] || ShieldCheck
            return (
              <article
                key={feature.id}
                className="group relative flex flex-col rounded-3xl border border-slate-200/85 bg-slate-50/70 p-7 transition-all duration-200 hover:-translate-y-1 hover:border-emerald-500/45 hover:bg-white hover:shadow-xl hover:shadow-emerald-950/5 dark:border-emerald-800/45 dark:bg-[#0B271C]/75 dark:hover:border-amber-400/40 dark:hover:bg-[#0E3123]"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-13 w-13 items-center justify-center rounded-2xl bg-gradient-to-br from-[#0F3D2B] to-[#1E6B4A] text-amber-300 shadow-md shadow-emerald-950/20 transition-transform duration-200 group-hover:scale-105">
                    <IconComponent className="h-6 w-6" />
                  </div>
                  <span className="rounded-full bg-emerald-100/90 px-3 py-1 text-[11px] font-bold text-emerald-800 dark:bg-emerald-500/15 dark:text-emerald-300">
                    {feature.badge}
                  </span>
                </div>

                <h3 className="font-display mt-6 text-xl font-bold text-slate-950 dark:text-white">
                  {feature.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {feature.description}
                </p>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
