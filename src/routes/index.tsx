import { createFileRoute, Link } from '@tanstack/react-router'
import { useEffect, useState } from 'react'
import { allBlogs, allProjects } from 'content-collections'
import { ArrowRight, ArrowUpRight, Sparkles } from 'lucide-react'
import { formatDate, profile } from '@/lib/profile'

export const Route = createFileRoute('/')({
  component: Home,
})

function useTypewriter(words: string[]) {
  const [index, setIndex] = useState(0)
  const [text, setText] = useState(words[0])
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const word = words[index % words.length]
    const done = !deleting && text === word
    const empty = deleting && text === ''
    const delay = done ? 1800 : empty ? 300 : deleting ? 45 : 90

    const t = setTimeout(() => {
      if (done) return setDeleting(true)
      if (empty) {
        setDeleting(false)
        setIndex((i) => i + 1)
        return
      }
      setText(deleting ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1))
    }, delay)
    return () => clearTimeout(t)
  }, [text, deleting, index, words])

  return text
}

function SectionTitle({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="mb-10">
      <p className="mb-3 text-sm font-semibold tracking-[0.2em] text-violet-300 uppercase">{eyebrow}</p>
      <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">{title}</h2>
    </div>
  )
}

function Home() {
  const role = useTypewriter(profile.roles)
  const featured = allProjects.filter((p) => p.featured).slice(0, 3)
  const posts = [...allBlogs].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 2)

  return (
    <>
      {/* Hero */}
      <section className="relative flex min-h-[100svh] items-center overflow-hidden pt-28 pb-16">
        <div className="grid-bg absolute inset-0" />
        <div className="blob top-10 -left-20 size-[28rem] bg-violet-600" />
        <div className="blob top-1/3 right-0 size-96 bg-pink-600 [animation-delay:-4s]" />
        <div className="blob bottom-0 left-1/3 size-80 bg-cyan-500 [animation-delay:-8s]" />

        <div className="relative mx-auto grid w-full max-w-6xl items-center gap-14 px-6 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <div className="animate-rise glass mb-7 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm text-violet-200">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
              </span>
              Yangi narsalarni o'rganishga tayyorman
            </div>

            <h1 className="animate-rise font-display text-5xl leading-[1.05] font-extrabold tracking-tight [animation-delay:80ms] sm:text-7xl">
              Salom, men
              <br />
              <span className="text-gradient">{profile.name}</span>
            </h1>

            <p className="animate-rise mt-6 font-display text-xl text-white/90 [animation-delay:160ms] sm:text-2xl">
              {profile.age} yoshli <span className="text-cyan-300">{role}</span>
              <span className="caret ml-0.5 text-pink-400">|</span>
            </p>

            <p className="animate-rise mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground [animation-delay:240ms]">
              {profile.tagline}
            </p>

            <div className="animate-rise mt-9 flex flex-wrap gap-4 [animation-delay:320ms]">
              <Link
                to="/projects"
                className="bg-gradient-brand group inline-flex items-center gap-2 rounded-2xl px-6 py-3.5 font-semibold text-white shadow-xl shadow-fuchsia-600/30 transition hover:brightness-110"
              >
                Loyihalarimni ko'rish
                <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                to="/contact"
                className="glass inline-flex items-center gap-2 rounded-2xl px-6 py-3.5 font-semibold text-white transition hover:bg-white/10"
              >
                Menga yozing
              </Link>
            </div>
          </div>

          {/* Avatar card */}
          <div className="animate-rise relative mx-auto w-full max-w-sm [animation-delay:200ms]">
            <div className="bg-gradient-brand absolute -inset-1 rounded-[2.2rem] opacity-70 blur-xl" />
            <div className="glass relative rounded-[2rem] bg-[#12101f]/80 p-7">
              <div className="bg-gradient-brand mx-auto grid aspect-square w-40 place-items-center rounded-[2rem] font-display text-5xl font-extrabold text-white shadow-2xl shadow-violet-700/40">
                {profile.initials}
              </div>
              <div className="mt-6 text-center">
                <p className="font-display text-lg font-bold">{profile.name}</p>
                <p className="text-sm text-muted-foreground">Dasturchi • Ijodkor</p>
              </div>
              <div className="mt-6 grid grid-cols-2 gap-3">
                {profile.stats.map((s) => (
                  <div key={s.label} className="rounded-2xl bg-white/[0.04] p-3 text-center">
                    <p className="text-gradient font-display text-2xl font-bold">{s.value}</p>
                    <p className="text-xs text-muted-foreground">{s.label}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="glass absolute -top-5 -right-4 rotate-6 rounded-2xl px-3 py-2 text-2xl">🚀</div>
            <div className="glass absolute -bottom-4 -left-5 -rotate-6 rounded-2xl px-3 py-2 text-2xl">🎨</div>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="haqida" className="mx-auto max-w-6xl px-6 py-24">
        <SectionTitle eyebrow="Men haqimda" title="Kichkina yosh, katta orzular" />
        <div className="grid gap-6 lg:grid-cols-5">
          <div className="glass glow-card rounded-3xl p-8 lg:col-span-3">
            <Sparkles className="mb-5 text-violet-300" />
            {profile.bio.map((p) => (
              <p key={p} className="mb-4 text-lg leading-relaxed text-white/85 last:mb-0">
                {p}
              </p>
            ))}
          </div>
          <div className="grid grid-cols-2 gap-4 lg:col-span-2">
            {profile.interests.map((i) => (
              <div key={i.title} className="glass glow-card rounded-3xl p-5">
                <div className="mb-3 text-3xl">{i.emoji}</div>
                <p className="font-display text-sm font-bold">{i.title}</p>
                <p className="mt-1 text-sm text-muted-foreground">{i.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills */}
      <section className="mx-auto max-w-6xl px-6 py-12">
        <SectionTitle eyebrow="Ko'nikmalar" title="Nimalarni bilaman" />
        <div className="glass grid gap-x-12 gap-y-7 rounded-3xl p-8 md:grid-cols-2">
          {profile.skills.map((s) => (
            <div key={s.name}>
              <div className="mb-2 flex justify-between text-sm">
                <span className="font-semibold">{s.name}</span>
                <span className="text-muted-foreground">{s.level}%</span>
              </div>
              <div className="h-2.5 overflow-hidden rounded-full bg-white/[0.06]">
                <div
                  className="bg-gradient-brand h-full rounded-full shadow-[0_0_20px_rgba(219,39,119,0.5)]"
                  style={{ width: `${s.level}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section className="mx-auto max-w-6xl px-6 py-24">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionTitle eyebrow="Loyihalar" title="Men yaratgan narsalar" />
          <Link to="/projects" className="mb-10 inline-flex items-center gap-1.5 font-semibold text-violet-300 hover:text-white">
            Barchasi <ArrowUpRight size={18} />
          </Link>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {featured.map((p) => (
            <Link key={p._meta.path} to="/projects" className="glass glow-card group block rounded-3xl p-7">
              <div className="mb-6 grid size-16 place-items-center rounded-2xl bg-gradient-to-br from-violet-500/25 to-cyan-400/20 text-3xl">
                {p.emoji ?? '✨'}
              </div>
              <h3 className="font-display text-lg font-bold">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.description}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {p.tags.map((t) => (
                  <span key={t} className="rounded-full bg-white/[0.06] px-3 py-1 text-xs text-white/80">
                    {t}
                  </span>
                ))}
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Blog */}
      <section className="mx-auto max-w-6xl px-6 pb-24">
        <SectionTitle eyebrow="Blog" title="So'nggi yozuvlarim" />
        <div className="grid gap-6 md:grid-cols-2">
          {posts.map((post) => (
            <Link
              key={post._meta.path}
              to="/blog/$slug"
              params={{ slug: post._meta.path }}
              className="glass glow-card group rounded-3xl p-7"
            >
              <p className="text-sm text-cyan-300">{formatDate(post.date)}</p>
              <h3 className="mt-2 font-display text-xl font-bold group-hover:text-violet-200">{post.title}</h3>
              <p className="mt-3 text-muted-foreground">{post.summary}</p>
              <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-violet-300">
                O'qish <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-6xl px-6 pb-28">
        <div className="relative overflow-hidden rounded-[2rem] p-10 text-center sm:p-16">
          <div className="bg-gradient-brand absolute inset-0 opacity-90" />
          <div className="grid-bg absolute inset-0 opacity-60" />
          <div className="relative">
            <h2 className="font-display text-3xl font-extrabold text-white sm:text-5xl">Birga nimadir yaratamizmi?</h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-white/85">
              Savolingiz, g'oyangiz yoki maslahatingiz bo'lsa — xabar qoldiring!
            </p>
            <Link
              to="/contact"
              className="mt-8 inline-flex items-center gap-2 rounded-2xl bg-white px-7 py-3.5 font-semibold text-violet-700 shadow-2xl transition hover:scale-[1.03]"
            >
              Xabar yozish <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
