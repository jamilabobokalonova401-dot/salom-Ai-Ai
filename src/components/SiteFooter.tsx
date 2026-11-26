import { Link } from '@tanstack/react-router'
import { Heart } from 'lucide-react'
import { profile } from '@/lib/profile'

export function SiteFooter() {
  return (
    <footer className="relative border-t border-white/[0.06]">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-10 text-sm text-muted-foreground sm:flex-row">
        <p className="flex items-center gap-1.5">
          © {new Date().getFullYear()} {profile.name}. <Heart size={14} className="fill-pink-500 text-pink-500" /> bilan yaratilgan
        </p>
        <div className="flex gap-5">
          <Link to="/projects" className="hover:text-white">Loyihalar</Link>
          <Link to="/blog" className="hover:text-white">Blog</Link>
          <Link to="/contact" className="hover:text-white">Aloqa</Link>
        </div>
      </div>
    </footer>
  )
}
