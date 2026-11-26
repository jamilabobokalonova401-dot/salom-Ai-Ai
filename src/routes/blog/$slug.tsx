import { createFileRoute, Link } from '@tanstack/react-router'
import { allBlogs } from 'content-collections'
import { marked } from 'marked'
import { ArrowLeft, Calendar } from 'lucide-react'
import { formatDate } from '@/lib/profile'

export const Route = createFileRoute('/blog/$slug')({
  head: ({ params }) => ({
    meta: [{ title: allBlogs.find((p) => p._meta.path === params.slug)?.title ?? 'Blog' }],
  }),
  component: BlogPost,
})

function BlogPost() {
  const { slug } = Route.useParams()
  const post = allBlogs.find((p) => p._meta.path === slug)

  if (!post) {
    return (
      <div className="flex min-h-screen items-center justify-center px-6">
        <div className="text-center">
          <p className="mb-4 text-6xl">🛸</p>
          <h1 className="mb-4 font-display text-2xl font-bold">Yozuv topilmadi</h1>
          <Link to="/blog" className="text-violet-300 hover:text-white">
            Blogga qaytish
          </Link>
        </div>
      </div>
    )
  }

  return (
    <article className="relative overflow-hidden">
      <div className="blob -top-20 left-1/3 size-96 bg-violet-600" />
      <div className="relative mx-auto max-w-3xl px-6 pt-36 pb-28">
        <Link to="/blog" className="mb-10 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-white">
          <ArrowLeft size={16} /> Blogga qaytish
        </Link>
        <header className="mb-10">
          <p className="flex items-center gap-2 text-sm text-cyan-300">
            <Calendar size={14} /> {formatDate(post.date)}
          </p>
          <h1 className="mt-3 font-display text-4xl leading-tight font-bold sm:text-5xl">{post.title}</h1>
          <div className="mt-5 flex flex-wrap gap-2">
            {post.tags.map((t) => (
              <span key={t} className="rounded-full bg-white/[0.06] px-3 py-1 text-xs text-white/80">
                {t}
              </span>
            ))}
          </div>
        </header>
        <div className="prose-dark" dangerouslySetInnerHTML={{ __html: marked(post.content) }} />
      </div>
    </article>
  )
}
