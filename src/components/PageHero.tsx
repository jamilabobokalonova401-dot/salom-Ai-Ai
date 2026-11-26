import type { ReactNode } from 'react'

export function PageHero({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string
  title: ReactNode
  children?: ReactNode
}) {
  return (
    <section className="relative overflow-hidden pt-36 pb-12">
      <div className="grid-bg absolute inset-0" />
      <div className="blob -top-24 left-1/4 size-80 bg-violet-600" />
      <div className="blob -top-10 right-1/4 size-72 bg-cyan-500 [animation-delay:-5s]" />
      <div className="relative mx-auto max-w-6xl px-6">
        <p className="animate-rise mb-4 text-sm font-semibold tracking-[0.2em] text-violet-300 uppercase">
          {eyebrow}
        </p>
        <h1 className="animate-rise font-display text-4xl font-bold tracking-tight [animation-delay:80ms] sm:text-6xl">
          {title}
        </h1>
        {children && (
          <div className="animate-rise mt-5 max-w-2xl text-lg text-muted-foreground [animation-delay:160ms]">
            {children}
          </div>
        )}
      </div>
    </section>
  )
}
