import { ChevronDown, HelpCircle } from 'lucide-react'
import { useState } from 'react'
import { FAQS } from '../data/appData'

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section
      id="faq"
      className="relative border-t border-slate-200/70 bg-white py-20 sm:py-28 dark:border-emerald-900/40 dark:bg-[#081F16]"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-emerald-100 px-3.5 py-1 text-xs font-bold tracking-wide text-emerald-800 uppercase dark:bg-emerald-500/15 dark:text-emerald-300">
            <HelpCircle className="h-3.5 w-3.5" />
            Frequently Asked Questions
          </span>
          <h2 className="font-display mt-4 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl dark:text-white">
            Common Questions About RUPP Pay
          </h2>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
            Everything you need to know about downloading, installing, and paying tuition with the
            Android APK.
          </p>
        </div>

        <div className="mt-12 space-y-3.5">
          {FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx
            return (
              <div
                key={faq.question}
                className={`overflow-hidden rounded-2xl border transition-colors ${
                  isOpen
                    ? 'border-emerald-500/50 bg-emerald-50/40 shadow-sm dark:border-amber-400/45 dark:bg-[#0C2B1F]'
                    : 'border-slate-200/90 bg-slate-50/60 hover:border-emerald-300 dark:border-emerald-800/50 dark:bg-[#0A241A]/70'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span className="font-display text-base font-bold text-slate-900 sm:text-lg dark:text-white">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-emerald-700 transition-transform duration-200 dark:text-amber-300 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="border-t border-emerald-200/60 px-6 pt-3.5 pb-5 text-sm leading-relaxed text-slate-600 sm:text-base dark:border-emerald-800/60 dark:text-slate-300">
                    {faq.answer}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
