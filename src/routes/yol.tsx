import { createFileRoute } from '@tanstack/react-router'
import { allEducations } from 'content-collections'
import { PageHero } from '@/components/PageHero'
import { profile } from '@/lib/profile'

export const Route = createFileRoute('/yol')({
  head: () => ({ meta: [{ title: "Yo'lim" }] }),
  component: Journey,
})

function Journey() {
  const steps = [...allEducations].sort((a, b) => a.startDate.localeCompare(b.startDate))

  return (
    <>
      <PageHero eyebrow="Yo'lim" title={<>O'rganish <span className="text-gradient">sarguzashtim</span></>}>
        Qayerdan boshladim, nimalarni o'rgandim va hozir qayerdaman.
      </PageHero>

      <section className="mx-auto max-w-3xl px-6 pb-20">
        <ol className="relative border-l border-white/10 pl-8">
          <div className="bg-gradient-brand absolute top-0 -left-px h-full w-px" />
          {steps.map((s) => (
            <li key={s._meta.path} className="relative mb-10 last:mb-0">
              <span className="bg-gradient-brand absolute top-6 -left-[3.05rem] grid size-10 place-items-center rounded-full text-lg shadow-lg shadow-fuchsia-600/30 ring-4 ring-background">
                {s.icon ?? '⭐'}
              </span>
              <div className="glass glow-card rounded-3xl p-6">
                <p className="text-sm font-semibold text-cyan-300">
                  {s.startDate}
                  {s.endDate ? ` — ${s.endDate}` : ''}
                </p>
                <h2 className="mt-1 font-display text-xl font-bold">{s.school}</h2>
                <p className="mt-2 text-muted-foreground">{s.summary}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {s.tags.map((t) => (
                    <span key={t} className="rounded-full bg-white/[0.06] px-3 py-1 text-xs text-white/80">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="mx-auto max-w-3xl px-6 pb-28">
        <h2 className="mb-6 font-display text-2xl font-bold">Ko'nikmalarim</h2>
        <div className="glass space-y-5 rounded-3xl p-7">
          {profile.skills.map((s) => (
            <div key={s.name}>
              <div className="mb-2 flex justify-between text-sm">
                <span className="font-semibold">{s.name}</span>
                <span className="text-muted-foreground">{s.level}%</span>
              </div>
              <div className="h-2.5 overflow-hidden rounded-full bg-white/[0.06]">
                <div className="bg-gradient-brand h-full rounded-full" style={{ width: `${s.level}%` }} />
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}
