import { Link } from '@tanstack/react-router'
import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { profile } from '@/lib/profile'
import { cn } from '@/lib/utils'

const links = [
  { to: '/', label: 'Bosh sahifa' },
  { to: '/projects', label: 'Loyihalar' },
  { to: '/yol', label: "Yo'lim" },
  { to: '/blog', label: 'Blog' },
] as const

export function SiteHeader() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-300',
        scrolled ? 'py-3' : 'py-5',
      )}
    >
      <div
        className={cn(
          'mx-auto flex max-w-6xl items-center justify-between rounded-2xl px-4 py-2.5 transition-all duration-300 sm:px-5',
          scrolled ? 'glass mx-3 shadow-2xl shadow-black/30 sm:mx-auto' : 'mx-3 sm:mx-auto',
        )}
      >
        <Link to="/" className="flex items-center gap-2.5" onClick={() => setOpen(false)}>
          <span className="bg-gradient-brand grid size-9 place-items-center rounded-xl font-display text-sm font-bold text-white shadow-lg shadow-fuchsia-500/30">
            {profile.initials}
          </span>
          <span className="font-display text-sm font-bold tracking-tight">{profile.name}</span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              activeOptions={{ exact: l.to === '/' }}
              className="rounded-lg px-3.5 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-white"
              activeProps={{ className: 'text-white bg-white/[0.06]' }}
            >
              {l.label}
            </Link>
          ))}
          <Link
            to="/contact"
            className="bg-gradient-brand ml-2 rounded-xl px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-fuchsia-600/25 transition hover:brightness-110"
          >
            Aloqa
          </Link>
        </nav>

        <button
          className="grid size-10 place-items-center rounded-xl text-white md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Menyu"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {open && (
        <nav className="glass mx-3 mt-2 flex flex-col gap-1 rounded-2xl p-3 md:hidden">
          {[...links, { to: '/contact', label: 'Aloqa' } as const].map((l) => (
            <Link
              key={l.to}
              to={l.to}
              onClick={() => setOpen(false)}
              activeOptions={{ exact: l.to === '/' }}
              className="rounded-xl px-4 py-3 font-medium text-muted-foreground"
              activeProps={{ className: 'text-white bg-white/[0.06]' }}
            >
              {l.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  )
}
