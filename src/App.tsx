import { useEffect, useMemo, useState } from 'react'
import { BookmarkSimple, Copy, MagnifyingGlass, PencilSimple, Plus, ShareNetwork, Star, Trash, X } from '@phosphor-icons/react'
import { loadLang, saveLang, t, type Lang } from './i18n'

type Category = 'writing' | 'coding' | 'marketing' | 'images' | 'analysis' | 'other'
type Prompt = { id: string; title: string; description: string; text: string; category: Category; favorite: boolean; uses: number; created: number; demo?: boolean }
const KEY = 'promptbox-prompts-v1'
const CATEGORIES: Category[] = ['writing', 'coding', 'marketing', 'images', 'analysis', 'other']

function seed(): Prompt[] {
  const now = Date.now()
  return [
    { id: 'demo-1', title: 'Summarise a long article', description: 'Turn a long article into clear bullet points.', text: 'Summarise the following article in 5 bullet points. Keep the main facts and the conclusion. Article: [paste text here]', category: 'writing', favorite: true, uses: 3, created: now - 4000000, demo: true },
    { id: 'demo-2', title: 'Explain code in plain words', description: 'Understand a code snippet step by step.', text: 'Explain this code in plain words, line by line, and say what could go wrong. Code: [paste code here]', category: 'coding', favorite: false, uses: 1, created: now - 3000000, demo: true },
    { id: 'demo-3', title: 'Social post ideas', description: 'Generate post ideas for a product launch.', text: 'Suggest 7 social media post ideas for a product launch. Each idea needs a hook, a short caption and a call to action.', category: 'marketing', favorite: true, uses: 5, created: now - 2000000, demo: true },
    { id: 'demo-4', title: 'Product photo description', description: 'Describe a product photo for a shop listing.', text: 'Describe this product photo for an online shop listing. Mention colours, materials and the feeling it gives. Keep it under 80 words.', category: 'images', favorite: false, uses: 0, created: now - 1000000, demo: true },
    { id: 'demo-5', title: 'Compare two options', description: 'Weigh two options with pros and cons.', text: 'Compare option A and option B for [situation]. List pros and cons for each, then recommend one and explain why.', category: 'analysis', favorite: false, uses: 2, created: now - 500000, demo: true },
  ]
}
function load(): Prompt[] {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return seed()
    return JSON.parse(raw) as Prompt[]
  } catch {
    return seed()
  }
}

export default function App() {
  const [lang, setLang] = useState<Lang>(loadLang)
  const tr = (k: string) => t(lang, k)
  const [prompts, setPrompts] = useState<Prompt[]>(load)
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('all')
  const [favOnly, setFavOnly] = useState(false)
  const [sort, setSort] = useState<'newest' | 'oldest' | 'title'>('newest')
  const [formOpen, setFormOpen] = useState(false)
  const [editing, setEditing] = useState<Prompt | null>(null)
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [text, setText] = useState('')
  const [fCategory, setFCategory] = useState<Category>('writing')
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [copiedId, setCopiedId] = useState<string | null>(null)
  const [legal, setLegal] = useState<'privacy' | 'terms' | null>(null)
  const [confirmDelete, setConfirmDelete] = useState<string | null>(null)

  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'
    saveLang(lang)
  }, [lang])
  useEffect(() => {
    try { localStorage.setItem(KEY, JSON.stringify(prompts)) } catch { /* ignore */ }
  }, [prompts])

  const filtered = useMemo(() => {
    const list = prompts.filter((p) =>
      (category === 'all' || p.category === category) &&
      (!favOnly || p.favorite) &&
      (!search.trim() || `${p.title} ${p.description} ${p.text}`.toLowerCase().includes(search.trim().toLowerCase()))
    )
    return [...list].sort((a, b) => sort === 'title' ? a.title.localeCompare(b.title) : sort === 'oldest' ? a.created - b.created : b.created - a.created)
  }, [prompts, search, category, favOnly, sort])

  const counts = useMemo(() => {
    const c: Record<string, number> = { all: prompts.length }
    for (const cat of CATEGORIES) c[cat] = prompts.filter((p) => p.category === cat).length
    return c
  }, [prompts])

  function openNew() {
    setEditing(null); setTitle(''); setDescription(''); setText(''); setFCategory('writing'); setError(''); setFormOpen(true)
  }
  function openEdit(p: Prompt) {
    setEditing(p); setTitle(p.title); setDescription(p.description); setText(p.text); setFCategory(p.category); setError(''); setFormOpen(true)
  }
  function savePrompt() {
    if (!title.trim() || !text.trim()) { setError(tr('titleRequired')); return }
    if (editing) {
      setPrompts((ps) => ps.map((p) => p.id === editing.id ? { ...p, title: title.trim(), description, text, category: fCategory } : p))
    } else {
      setPrompts((ps) => [{ id: `${Date.now()}`, title: title.trim(), description, text, category: fCategory, favorite: false, uses: 0, created: Date.now() }, ...ps])
    }
    setFormOpen(false); setNotice(tr('saved'))
  }
  async function copyText(p: Prompt, forShare: boolean) {
    try { await navigator.clipboard.writeText(p.text) } catch { /* clipboard unavailable */ }
    setCopiedId(p.id)
    setNotice(forShare ? tr('shared') : tr('copied'))
    setPrompts((ps) => ps.map((x) => x.id === p.id ? { ...x, uses: x.uses + 1 } : x))
    window.setTimeout(() => setCopiedId((cur) => (cur === p.id ? null : cur)), 2000)
  }
  async function sharePrompt(p: Prompt) {
    if (navigator.share) {
      try { await navigator.share({ title: p.title, text: p.text }); return } catch { /* user cancelled */ return }
    }
    await copyText(p, true)
  }

  return (
    <div className="min-h-screen">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-white focus:px-4 focus:py-2 focus:text-sm">{tr('skipToContent')}</a>
      <header className="bg-[#181818] text-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#7C3AED]"><BookmarkSimple size={20} weight="bold" /></span>
            <div>
              <p className="text-base font-semibold leading-6">{tr('appName')}</p>
              <p className="text-xs font-medium leading-4 text-neutral-400">{tr('appTagline')}</p>
            </div>
          </div>
          <div className="flex items-center gap-2" role="group" aria-label={tr('language')}>
            <button type="button" onClick={() => setLang('en')} aria-pressed={lang === 'en'} className={`rounded-lg px-3 py-2 text-sm font-semibold duration-300 ${lang === 'en' ? 'bg-white text-[#181818]' : 'bg-[#272727] text-white'}`}>English</button>
            <button type="button" onClick={() => setLang('ar')} aria-pressed={lang === 'ar'} className={`rounded-lg px-3 py-2 text-sm font-semibold duration-300 ${lang === 'ar' ? 'bg-white text-[#181818]' : 'bg-[#272727] text-white'}`}>العربية</button>
          </div>
        </div>
      </header>

      <main id="main" className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
        <section className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <span className="inline-block rounded-full bg-[#F5F3FF] px-3 py-1 text-xs font-semibold text-[#7C3AED]">{tr('demoLabel')}</span>
            <h1 className="mt-4 text-4xl font-semibold leading-10 sm:text-5xl sm:leading-none">{tr('appName')}</h1>
            <p className="mt-4 max-w-[680px] text-base font-medium leading-6 text-neutral-600">{tr('demoNote')}</p>
          </div>
          <button type="button" onClick={openNew} className="flex items-center gap-2 rounded-xl bg-[#7C3AED] px-3 py-2 text-base font-semibold text-white duration-300 hover:bg-[#6D28D9]"><Plus size={18} weight="bold" /> {tr('newPrompt')}</button>
        </section>

        <section className="mt-8 flex flex-wrap items-center gap-3" aria-label={tr('searchPlaceholder')}>
          <div className="relative min-w-0 flex-1">
            <MagnifyingGlass size={18} className="pointer-events-none absolute start-3 top-1/2 -translate-y-1/2 text-neutral-400" />
            <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder={tr('searchPlaceholder')} aria-label={tr('searchPlaceholder')} className="w-full rounded-xl border border-neutral-300 bg-white py-2 pe-3 ps-10 text-base" />
          </div>
          <select value={sort} onChange={(e) => setSort(e.target.value as typeof sort)} aria-label={tr('sortLabel')} className="rounded-xl border border-neutral-300 bg-white px-3 py-2 text-sm font-medium">
            <option value="newest">{tr('sortNewest')}</option>
            <option value="oldest">{tr('sortOldest')}</option>
            <option value="title">{tr('sortTitle')}</option>
          </select>
          <button type="button" onClick={() => setFavOnly((v) => !v)} aria-pressed={favOnly} className={`flex items-center gap-1 rounded-xl border px-3 py-2 text-sm font-semibold duration-300 ${favOnly ? 'border-[#7C3AED] bg-[#F5F3FF] text-[#7C3AED]' : 'border-neutral-300 bg-white'}`}>
            <Star size={16} weight={favOnly ? 'fill' : 'regular'} /> {tr('favoritesOnly')}
          </button>
        </section>

        <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label={tr('category')}>
          <button type="button" onClick={() => setCategory('all')} aria-pressed={category === 'all'} className={`rounded-full px-3 py-2 text-sm font-semibold duration-300 ${category === 'all' ? 'bg-[#181818] text-white' : 'bg-white border border-neutral-300'}`}>{tr('allCategories')} ({counts.all})</button>
          {CATEGORIES.map((c) => (
            <button key={c} type="button" onClick={() => setCategory(c)} aria-pressed={category === c} className={`rounded-full px-3 py-2 text-sm font-semibold duration-300 ${category === c ? 'bg-[#181818] text-white' : 'bg-white border border-neutral-300'}`}>{tr(`category${c[0].toUpperCase()}${c.slice(1)}`)} ({counts[c]})</button>
          ))}
        </div>
        {notice && <p className="mt-4 text-sm font-medium text-green-700">{notice}</p>}

        {filtered.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-neutral-200 bg-white p-8 text-center">
            <BookmarkSimple size={32} className="mx-auto text-neutral-400" />
            <p className="mt-4 text-base font-semibold">{search || category !== 'all' || favOnly ? tr('emptySearchTitle') : tr('emptyTitle')}</p>
            <p className="mt-2 text-sm text-neutral-500">{search || category !== 'all' || favOnly ? tr('emptySearchBody') : tr('emptyBody')}</p>
            <button type="button" onClick={openNew} className="mt-4 rounded-xl bg-[#7C3AED] px-3 py-2 text-sm font-semibold text-white">{tr('addPrompt')}</button>
          </div>
        ) : (
          <ul className="mt-8 grid gap-4 md:grid-cols-2">
            {filtered.map((p) => (
              <li key={p.id} className="flex flex-col rounded-2xl border border-neutral-200 bg-white p-4 sm:p-6">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-base font-semibold leading-6">{p.title}</p>
                    <p className="mt-1 text-sm leading-5 text-neutral-600">{p.description}</p>
                  </div>
                  <button type="button" onClick={() => setPrompts((ps) => ps.map((x) => x.id === p.id ? { ...x, favorite: !x.favorite } : x))} aria-label={tr('favorites')} aria-pressed={p.favorite} className="shrink-0 rounded-lg p-2 duration-300 hover:bg-neutral-100">
                    <Star size={20} weight={p.favorite ? 'fill' : 'regular'} className={p.favorite ? 'text-amber-500' : 'text-neutral-400'} />
                  </button>
                </div>
                <p className="mt-4 flex-1 whitespace-pre-wrap rounded-xl bg-neutral-50 p-4 text-sm leading-5 text-neutral-700">{p.text}</p>
                <div className="mt-4 flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-[#F5F3FF] px-3 py-1 text-xs font-semibold text-[#7C3AED]">{tr(`category${p.category[0].toUpperCase()}${p.category.slice(1)}`)}</span>
                  <span className="text-xs text-neutral-500">{p.uses} {tr('useCount')}</span>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  <button type="button" onClick={() => copyText(p, false)} className="flex items-center gap-1 rounded-lg bg-[#181818] px-3 py-2 text-sm font-semibold text-white">{copiedId === p.id ? '✓ ' : <Copy size={16} />} {tr('copy')}</button>
                  <button type="button" onClick={() => sharePrompt(p)} className="flex items-center gap-1 rounded-lg border border-neutral-300 px-3 py-2 text-sm font-semibold"><ShareNetwork size={16} /> {tr('share')}</button>
                  <button type="button" onClick={() => openEdit(p)} className="flex items-center gap-1 rounded-lg border border-neutral-300 px-3 py-2 text-sm font-semibold"><PencilSimple size={16} /> {tr('edit')}</button>
                  {confirmDelete === p.id ? (
                    <>
                      <button type="button" onClick={() => { setPrompts((ps) => ps.filter((x) => x.id !== p.id)); setConfirmDelete(null) }} className="rounded-lg bg-red-700 px-3 py-2 text-sm font-semibold text-white">{tr('deleteConfirm')}</button>
                      <button type="button" onClick={() => setConfirmDelete(null)} className="rounded-lg border border-neutral-300 px-3 py-2 text-sm font-semibold">{tr('cancel')}</button>
                    </>
                  ) : (
                    <button type="button" onClick={() => setConfirmDelete(p.id)} aria-label={tr('delete')} className="flex items-center gap-1 rounded-lg border border-neutral-300 px-3 py-2 text-sm font-semibold text-red-700"><Trash size={16} /> {tr('delete')}</button>
                  )}
                </div>
              </li>
            ))}
          </ul>
        )}
      </main>

      <footer className="border-t border-neutral-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-6 sm:px-6">
          <p className="text-xs text-neutral-500">{tr('footerNote')}</p>
          <div className="flex gap-4">
            <button type="button" onClick={() => setLegal('privacy')} className="text-sm font-medium text-neutral-600 underline">{tr('privacy')}</button>
            <button type="button" onClick={() => setLegal('terms')} className="text-sm font-medium text-neutral-600 underline">{tr('terms')}</button>
          </div>
        </div>
      </footer>

      {formOpen && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 p-4 sm:items-center" role="dialog" aria-modal="true" aria-label={editing ? tr('editPrompt') : tr('newPrompt')}>
          <div className="w-full max-w-lg rounded-2xl bg-white p-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold">{editing ? tr('editPrompt') : tr('newPrompt')}</h2>
              <button type="button" onClick={() => setFormOpen(false)} aria-label={tr('close')} className="rounded-lg p-2 hover:bg-neutral-100"><X size={18} /></button>
            </div>
            <div className="mt-4 space-y-4">
              <div>
                <label htmlFor="pl-title" className="text-sm font-medium">{tr('title')}</label>
                <input id="pl-title" value={title} onChange={(e) => setTitle(e.target.value)} placeholder={tr('titlePlaceholder')} className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-base" />
                {error && <p className="mt-1 text-sm text-red-700">{error}</p>}
              </div>
              <div>
                <label htmlFor="pl-desc" className="text-sm font-medium">{tr('description')}</label>
                <input id="pl-desc" value={description} onChange={(e) => setDescription(e.target.value)} placeholder={tr('descriptionPlaceholder')} className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-base" />
              </div>
              <div>
                <label htmlFor="pl-text" className="text-sm font-medium">{tr('promptText')}</label>
                <textarea id="pl-text" value={text} onChange={(e) => setText(e.target.value)} rows={5} placeholder={tr('promptTextPlaceholder')} className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-base" />
              </div>
              <div>
                <label htmlFor="pl-cat" className="text-sm font-medium">{tr('category')}</label>
                <select id="pl-cat" value={fCategory} onChange={(e) => setFCategory(e.target.value as Category)} className="mt-1 w-full rounded-lg border border-neutral-300 bg-white px-3 py-2 text-base">
                  {CATEGORIES.map((c) => <option key={c} value={c}>{tr(`category${c[0].toUpperCase()}${c.slice(1)}`)}</option>)}
                </select>
              </div>
              <div className="flex gap-2">
                <button type="button" onClick={savePrompt} className="flex-1 rounded-xl bg-[#7C3AED] px-3 py-2 text-base font-semibold text-white">{editing ? tr('save') : tr('create')}</button>
                <button type="button" onClick={() => setFormOpen(false)} className="rounded-xl border border-neutral-300 px-3 py-2 text-base font-semibold">{tr('cancel')}</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {legal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4" role="dialog" aria-modal="true">
          <div className="w-full max-w-md rounded-2xl bg-white p-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold">{tr(legal)}</h2>
              <button type="button" onClick={() => setLegal(null)} aria-label={tr('close')} className="rounded-lg p-2 hover:bg-neutral-100"><X size={18} /></button>
            </div>
            <p className="mt-4 text-base leading-6 text-neutral-600">{tr(legal === 'privacy' ? 'privacyText' : 'termsText')}</p>
          </div>
        </div>
      )}
    </div>
  )
}
