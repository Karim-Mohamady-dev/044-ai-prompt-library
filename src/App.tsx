import { useEffect, useMemo, useState } from 'react'
import { en, ar } from './i18n'

type Lang = 'en' | 'ar'
type LegalKey = 'privacy' | 'terms'

const LANG_KEY = 'lang-044-prompts'
const COOKIE_KEY = 'cookie-044-prompts'

function readLang(): Lang {
  try {
    return localStorage.getItem(LANG_KEY) === 'ar' ? 'ar' : 'en'
  } catch {
    return 'en'
  }
}

function Arrow() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true" className="rtl:-scale-x-100">
      <path d="M5 12h13M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export default function App() {
  const [lang, setLang] = useState<Lang>(readLang)
  const [legal, setLegal] = useState<LegalKey | null>(null)
  const [cookie, setCookie] = useState(false)
  const [filter, setFilter] = useState(0)
  const [copied, setCopied] = useState<number | null>(null)
  const t = useMemo(() => (lang === 'en' ? en : ar), [lang])

  useEffect(() => {
    const html = document.documentElement
    html.lang = lang
    html.dir = lang === 'ar' ? 'rtl' : 'ltr'
    document.title = t.meta.title
    try {
      localStorage.setItem(LANG_KEY, lang)
    } catch {
      /* noop */
    }
  }, [lang, t])

  useEffect(() => {
    try {
      if (!localStorage.getItem(COOKIE_KEY)) setCookie(true)
    } catch {
      setCookie(true)
    }
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLegal(null)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const dismiss = () => {
    setCookie(false)
    try {
      localStorage.setItem(COOKIE_KEY, '1')
    } catch {
      /* noop */
    }
  }

  const copy = async (i: number, text: string) => {
    try {
      await navigator.clipboard.writeText(text)
    } catch {
      /* clipboard unavailable */
    }
    setCopied(i)
    window.setTimeout(() => setCopied((c) => (c === i ? null : c)), 1600)
  }

  const visible = t.search.cards.filter((c) => filter === 0 || c.cat === t.search.filters[filter])

  return (
    <div className="min-h-screen bg-slate-deep text-chalk">
      <a href="#library" className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:bg-mint focus:px-4 focus:py-2 focus:text-[#06120e]">{t.nav.skip}</a>

      <header className="sticky top-0 z-30 border-b border-slate-line bg-slate-deep/85 backdrop-blur">
        <div className="wrap flex items-center justify-between gap-6 py-3.5">
          <a href="#top" className="flex items-center gap-2.5">
            <span className="grid h-7 w-7 place-items-center rounded-md border border-mint/40 font-mono text-[0.72rem] text-mint">/&gt;</span>
            <span className="font-display text-[1.02rem] font-medium">{t.brand}</span>
          </a>
          <nav className="hidden items-center gap-7 text-[0.85rem] text-chalk-dim md:flex">
            <a href="#library" className="transition hover:text-chalk">{t.nav.library}</a>
            <a href="#collections" className="transition hover:text-chalk">{t.nav.collections}</a>
            <a href="#pricing" className="transition hover:text-chalk">{t.nav.pricing}</a>
          </nav>
          <div className="flex items-center gap-3">
            <button onClick={() => setLang(lang === 'en' ? 'ar' : 'en')} className="mono transition hover:text-chalk" aria-label={t.nav.language}>{lang === 'en' ? 'العربية' : 'EN'}</button>
            <a href="#library" className="btn btn-mint hidden !px-4 !py-2 text-[0.8rem] sm:inline-flex">{t.nav.search}</a>
          </div>
        </div>
      </header>

      <section id="top" className="relative overflow-hidden grid-lines">
        <div className="wrap grid items-center gap-10 py-14 md:grid-cols-[0.95fr_1.05fr] md:gap-14">
          <div className="rise">
            <p className="mono">{t.hero.kicker}</p>
            <h1 className="display mt-5">
              {t.hero.title1}
              <br />
              {t.hero.title2}
              <br />
              <span className="text-mint">{t.hero.title3}</span>
            </h1>
            <p className="mt-6 max-w-md text-[0.97rem] leading-relaxed text-chalk-dim">{t.hero.lead}</p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a href="#library" className="btn btn-mint">{t.hero.cta}<Arrow /></a>
              <a href="#why" className="btn btn-ghost">{t.hero.secondary}</a>
            </div>
            <p className="mt-4 text-[0.78rem] text-chalk-dim">{t.hero.note}</p>
          </div>

          <div id="library" className="card rise overflow-hidden shadow-[0_40px_90px_-60px_rgba(0,0,0,0.9)]">
            <div className="border-b border-slate-line p-3 sm:p-4">
              <div className="flex items-center gap-2 rounded-lg border border-slate-line bg-slate-deep/60 px-3 py-2">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="shrink-0 text-chalk-dim" aria-hidden="true">
                  <circle cx="11" cy="11" r="7" />
                  <path d="m20 20-3.5-3.5" strokeLinecap="round" />
                </svg>
                <span className="truncate text-[0.8rem] text-chalk-dim">{t.search.placeholder}</span>
              </div>
              <div className="mt-3 flex flex-wrap items-center gap-1.5">
                {t.search.filters.map((f, i) => (
                  <button key={f} onClick={() => setFilter(i)} className={`chip transition ${i === filter ? 'chip-on' : 'hover:text-chalk'}`}>{f}</button>
                ))}
              </div>
            </div>
            <div className="flex items-center justify-between px-4 py-2">
              <span className="mono">{t.search.label}</span>
              <span className="mono">{t.search.count}</span>
            </div>
            <div className="space-y-2 px-3 pb-4 sm:px-4">
              {visible.map((c, i) => (
                <div key={c.title} className="rounded-lg border border-slate-line bg-slate-deep/50 p-3">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-[0.86rem] font-medium leading-snug">{c.title}</p>
                      <p className="mt-0.5 text-[0.66rem] text-chalk-dim">{c.meta}</p>
                    </div>
                    <button onClick={() => copy(i, c.text)} className="shrink-0 rounded border border-slate-line px-2 py-1 text-[0.64rem] text-chalk-dim transition hover:border-mint/50 hover:text-mint">
                      {copied === i ? t.search.copied : t.search.copy}
                    </button>
                  </div>
                  <p className="prompt-text mt-2 line-clamp-3">{c.text}</p>
                </div>
              ))}
              {visible.length === 0 && <p className="px-1 py-4 text-center text-[0.8rem] text-chalk-dim">{t.search.empty}</p>}
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-slate-line bg-slate-panel/50">
        <div className="wrap grid grid-cols-2 gap-6 py-8 md:grid-cols-4">
          {t.stats.map((s) => (
            <div key={s.k}>
              <p className="font-display text-[1.7rem] leading-none text-mint">{s.v}</p>
              <p className="mt-1.5 text-[0.74rem] leading-snug text-chalk-dim">{s.k}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-14 md:py-20">
        <div className="wrap">
          <div className="max-w-2xl">
            <p className="mono">{t.cats.label}</p>
            <h2 className="h2 mt-3">{t.cats.title}</h2>
          </div>
          <div className="mt-9 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {t.cats.items.map((c) => (
              <div key={c.name} className="card p-5 transition hover:border-mint/40">
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="text-[1rem] font-medium" style={{ fontFamily: 'inherit' }}>{c.name}</h3>
                  <span className="mono whitespace-nowrap">{c.n}</span>
                </div>
                <p className="mt-2 text-[0.85rem] leading-relaxed text-chalk-dim">{c.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="why" className="border-t border-slate-line bg-slate-panel/40 py-14 md:py-20">
        <div className="wrap grid gap-10 md:grid-cols-[0.9fr_1.1fr] md:gap-16">
          <div>
            <p className="mono">{t.why.label}</p>
            <h2 className="h2 mt-3">{t.why.title}</h2>
            <p className="mt-4 max-w-md text-[0.93rem] leading-relaxed text-chalk-dim">{t.why.body}</p>
          </div>
          <div className="divide-y divide-slate-line border-y border-slate-line">
            {t.why.points.map((p) => (
              <div key={p.name} className="py-4">
                <p className="text-[0.98rem] font-medium">{p.name}</p>
                <p className="mt-1 text-[0.86rem] leading-relaxed text-chalk-dim">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="collections" className="py-14 md:py-20">
        <div className="wrap">
          <div className="max-w-2xl">
            <p className="mono">{t.collections.label}</p>
            <h2 className="h2 mt-3">{t.collections.title}</h2>
          </div>
          <div className="mt-9 grid gap-3 md:grid-cols-2">
            {t.collections.items.map((c, i) => (
              <div key={c.name} className="card flex items-start gap-4 p-5">
                <span className="font-mono text-[0.7rem] text-mint/70">{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <div className="flex flex-wrap items-baseline gap-x-3">
                    <h3 className="text-[1rem] font-medium" style={{ fontFamily: 'inherit' }}>{c.name}</h3>
                    <span className="mono">{c.n}</span>
                  </div>
                  <p className="mt-1 text-[0.85rem] leading-relaxed text-chalk-dim">{c.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-slate-line bg-slate-panel/40 py-12 md:py-16">
        <div className="wrap max-w-3xl">
          <p className="font-display text-[1.35rem] leading-snug md:text-[1.8rem]">“{t.quote.quote}”</p>
          <p className="mono mt-4">{t.quote.name} · {t.quote.role}</p>
        </div>
      </section>

      <section id="pricing" className="py-14 md:py-20">
        <div className="wrap">
          <div className="max-w-2xl">
            <p className="mono">{t.pricing.label}</p>
            <h2 className="h2 mt-3">{t.pricing.title}</h2>
          </div>
          <div className="mt-9 grid gap-3 md:grid-cols-3">
            {t.pricing.plans.map((p) => (
              <div key={p.name} className={`card flex flex-col p-6 ${p.featured ? '!border-mint/60' : ''}`}>
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-[1rem] font-medium" style={{ fontFamily: 'inherit' }}>{p.name}</h3>
                  {p.featured && <span className="chip chip-on">{t.pricing.featured}</span>}
                </div>
                <p className="mt-4 flex items-baseline gap-1.5">
                  <span className="font-display text-[2rem] leading-none">{p.price}</span>
                  <span className="text-[0.72rem] text-chalk-dim">{p.unit}</span>
                </p>
                <p className="mt-2.5 text-[0.85rem] leading-relaxed text-chalk-dim">{p.desc}</p>
                <ul className="mt-4 flex-1 space-y-2">
                  {p.features.map((f) => (
                    <li key={f} className="flex gap-2 text-[0.84rem] text-chalk/80">
                      <span className="mt-[0.42rem] h-[4px] w-[4px] shrink-0 rounded-full bg-mint" />
                      {f}
                    </li>
                  ))}
                </ul>
                <button className={`btn mt-5 w-full ${p.featured ? 'btn-mint' : 'btn-ghost'}`}>{p.cta}</button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-slate-line py-14 md:py-16">
        <div className="wrap flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <h2 className="h2 max-w-xl">{t.cta.title}</h2>
            <p className="mt-2 max-w-lg text-[0.9rem] text-chalk-dim">{t.cta.body}</p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-3">
            <a href="#library" className="btn btn-mint">{t.cta.button}<Arrow /></a>
            <a href="#why" className="btn btn-ghost">{t.cta.secondary}</a>
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-line py-12">
        <div className="wrap grid gap-10 md:grid-cols-[1.7fr_1fr_1fr]">
          <div>
            <p className="font-display text-[1.05rem]">{t.brand}</p>
            <p className="mt-2 max-w-xs text-[0.84rem] leading-relaxed text-chalk-dim">{t.footer.tag}</p>
          </div>
          <div>
            <p className="mono">{t.footer.product}</p>
            <ul className="mt-3 space-y-2 text-[0.85rem] text-chalk-dim">
              <li><a href="#library" className="transition hover:text-chalk">{t.nav.library}</a></li>
              <li><a href="#collections" className="transition hover:text-chalk">{t.nav.collections}</a></li>
              <li><a href="#why" className="transition hover:text-chalk">{t.footer.method}</a></li>
            </ul>
          </div>
          <div>
            <p className="mono">{t.footer.legal}</p>
            <ul className="mt-3 space-y-2 text-[0.85rem] text-chalk-dim">
              <li><button onClick={() => setLegal('privacy')} className="transition hover:text-chalk">{t.footer.privacy}</button></li>
              <li><button onClick={() => setLegal('terms')} className="transition hover:text-chalk">{t.footer.terms}</button></li>
            </ul>
          </div>
        </div>
        <div className="wrap mt-10 flex flex-col gap-2 border-t border-slate-line pt-5 text-[0.72rem] text-chalk-dim/70 md:flex-row md:items-center md:justify-between">
          <p>{t.footer.rights}</p>
          <p className="max-w-xl md:text-end">{t.footer.note}</p>
        </div>
      </footer>

      {cookie && (
        <div className="fixed inset-x-3 bottom-3 z-40 rounded-xl border border-slate-line bg-slate-panel p-4 shadow-2xl md:inset-x-auto md:end-6 md:bottom-6 md:max-w-sm">
          <p className="text-[0.82rem] leading-relaxed text-chalk-dim">{t.cookie.text}</p>
          <div className="mt-3 flex items-center gap-4">
            <button onClick={dismiss} className="btn btn-mint !px-4 !py-2 text-[0.78rem]">{t.cookie.accept}</button>
            <button onClick={() => setLegal('privacy')} className="text-[0.76rem] text-chalk-dim underline underline-offset-4">{t.cookie.more}</button>
          </div>
        </div>
      )}

      {legal && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 p-0 backdrop-blur-sm md:items-center md:p-6" role="dialog" aria-modal="true" onClick={() => setLegal(null)}>
          <div className="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-t-xl border border-slate-line bg-slate-panel p-6 md:rounded-xl md:p-8" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-start justify-between gap-6">
              <h2 className="font-display text-[1.4rem]">{t.legal[legal].title}</h2>
              <button onClick={() => setLegal(null)} className="mono transition hover:text-chalk">{t.legal.close}</button>
            </div>
            <div className="mt-4 space-y-3">
              {t.legal[legal].body.map((p, i) => (
                <p key={i} className="text-[0.87rem] leading-relaxed text-chalk-dim">{p}</p>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
