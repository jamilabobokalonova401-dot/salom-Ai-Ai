import { createFileRoute, Link } from '@tanstack/react-router'
import { allBlogs } from 'content-collections'
import { ArrowRight, Calendar } from 'lucide-react'
import { PageHero } from '@/components/PageHero'
import { formatDate } from '@/lib/profile'

export const Route = createFileRoute('/blog/')({
  head: () => ({ meta: [{ title: 'Blog' }] }),
  component: BlogIndex,
})

function BlogIndex() {
  const posts = [...allBlogs].sort((a, b) => b.date.localeCompare(a.date))

  return (
    <>
      <PageHero eyebrow="Blog" title={<>Fikrlarim va <span className="text-gradient">tajribam</span></>}>
        O'rganganlarim, qiziq kashfiyotlarim va maslahatlarim haqida yozaman.
      </PageHero>

      <section className="mx-auto max-w-4xl space-y-6 px-6 pb-28">
        {posts.map((post) => (
          <Link
            key={post._meta.path}
            to="/blog/$slug"
            params={{ slug: post._meta.path }}
            className="glass glow-card group block rounded-3xl p-7"
          >
            <p className="flex items-center gap-2 text-sm text-cyan-300">
              <Calendar size={14} /> {formatDate(post.date)}
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold group-hover:text-violet-200">{post.title}</h2>
            <p className="mt-3 text-muted-foreground">{post.summary}</p>
            <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-2">
                {post.tags.map((t) => (
                  <span key={t} className="rounded-full bg-white/[0.06] px-3 py-1 text-xs text-white/80">
                    {t}
                  </span>
                ))}
              </div>
              <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-violet-300">
                O'qish <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
              </span>
            </div>
          </Link>
        ))}
      </section>
    </>
  )
}
