import { createFileRoute } from '@tanstack/react-router'
import { useMemo, useState } from 'react'
import { allProjects } from 'content-collections'
import { ExternalLink, Github } from 'lucide-react'
import { PageHero } from '@/components/PageHero'
import { cn } from '@/lib/utils'

export const Route = createFileRoute('/projects')({
  head: () => ({ meta: [{ title: 'Loyihalar' }] }),
  component: Projects,
})

const statusColor: Record<string, string> = {
  Tayyor: 'bg-emerald-400/15 text-emerald-300',
  Ishlanmoqda: 'bg-amber-400/15 text-amber-300',
}

function Projects() {
  const [active, setActive] = useState('Barchasi')
  const tags = useMemo(
    () => ['Barchasi', ...new Set(allProjects.flatMap((p) => p.tags))],
    [],
  )
  const shown = active === 'Barchasi' ? allProjects : allProjects.filter((p) => p.tags.includes(active))

  return (
    <>
      <PageHero eyebrow="Loyihalar" title={<>Men <span className="text-gradient">yaratgan</span> narsalar</>}>
        O'yinlar, veb-sahifalar, rasmlar va kichik dasturlar — har biri men uchun yangi sarguzasht.
      </PageHero>

      <section className="mx-auto max-w-6xl px-6 pb-28">
        <div className="mb-10 flex flex-wrap gap-2">
          {tags.map((t) => (
            <button
              key={t}
              onClick={() => setActive(t)}
              className={cn(
                'rounded-full px-4 py-2 text-sm font-medium transition',
                active === t
                  ? 'bg-gradient-brand text-white shadow-lg shadow-fuchsia-600/25'
                  : 'glass text-muted-foreground hover:text-white',
              )}
            >
              {t}
            </button>
          ))}
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {shown.map((p) => (
            <article key={p._meta.path} className="glass glow-card flex flex-col rounded-3xl p-7">
              <div className="mb-6 flex items-start justify-between">
                <div className="grid size-16 place-items-center rounded-2xl bg-gradient-to-br from-violet-500/25 to-cyan-400/20 text-3xl">
                  {p.emoji ?? '✨'}
                </div>
                {p.status && (
                  <span className={cn('rounded-full px-3 py-1 text-xs font-semibold', statusColor[p.status] ?? 'bg-violet-400/15 text-violet-300')}>
                    {p.status}
                  </span>
                )}
              </div>
              <h2 className="font-display text-lg font-bold">{p.title}</h2>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{p.description}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {p.tags.map((t) => (
                  <span key={t} className="rounded-full bg-white/[0.06] px-3 py-1 text-xs text-white/80">
                    {t}
                  </span>
                ))}
              </div>
              {(p.github || p.liveUrl) && (
                <div className="mt-6 flex gap-4 border-t border-white/[0.06] pt-5 text-sm">
                  {p.github && (
                    <a href={p.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-muted-foreground hover:text-white">
                      <Github size={16} /> Kod
                    </a>
                  )}
                  {p.liveUrl && (
                    <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-violet-300 hover:text-white">
                      <ExternalLink size={16} /> Ko'rish
                    </a>
                  )}
                </div>
              )}
            </article>
          ))}
        </div>
      </section>
    </>
  )
}
