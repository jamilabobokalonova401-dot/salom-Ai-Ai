import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import { CheckCircle2, Send, ShieldCheck } from 'lucide-react'
import { PageHero } from '@/components/PageHero'

export const Route = createFileRoute('/contact')({
  head: () => ({ meta: [{ title: 'Aloqa' }] }),
  component: Contact,
})

const inputClass =
  'w-full rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-white placeholder:text-white/35 outline-none transition focus:border-violet-400/60 focus:ring-4 focus:ring-violet-500/15'

function Contact() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')

  return (
    <>
      <PageHero eyebrow="Aloqa" title={<>Menga <span className="text-gradient">xabar</span> yozing</>}>
        Savol, g'oya yoki maslahat — hammasiga xursand bo'laman. Iloji boricha tezroq javob beraman!
      </PageHero>

      <section className="mx-auto max-w-2xl px-6 pb-28">
        <div className="glass rounded-3xl p-7 sm:p-10">
          {status === 'sent' ? (
            <div className="py-8 text-center">
              <CheckCircle2 className="mx-auto mb-4 size-14 text-emerald-400" />
              <h2 className="font-display text-2xl font-bold">Xabar yuborildi!</h2>
              <p className="mt-2 text-muted-foreground">Rahmat! Tez orada javob beraman.</p>
              <button
                onClick={() => setStatus('idle')}
                className="glass mt-7 rounded-2xl px-6 py-3 font-semibold hover:bg-white/10"
              >
                Yana yozish
              </button>
            </div>
          ) : (
            <form
              name="contact"
              method="POST"
              data-netlify="true"
              netlify-honeypot="bot-field"
              onSubmit={(e) => {
                e.preventDefault()
                setStatus('sending')
                const formData = new FormData(e.currentTarget)
                fetch('/contact.html', {
                  method: 'POST',
                  headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                  body: new URLSearchParams(formData as unknown as Record<string, string>).toString(),
                })
                  .then((res) => setStatus(res.ok ? 'sent' : 'error'))
                  .catch(() => setStatus('error'))
              }}
              className="space-y-5"
            >
              <input type="hidden" name="form-name" value="contact" />
              <p hidden>
                <label>
                  To'ldirmang: <input name="bot-field" />
                </label>
              </p>

              <div>
                <label htmlFor="name" className="mb-2 block text-sm font-semibold">Ismingiz</label>
                <input id="name" name="name" required className={inputClass} placeholder="Ismingiz" />
              </div>
              <div>
                <label htmlFor="email" className="mb-2 block text-sm font-semibold">Email</label>
                <input id="email" name="email" type="email" required className={inputClass} placeholder="siz@email.com" />
              </div>
              <div>
                <label htmlFor="message" className="mb-2 block text-sm font-semibold">Xabar</label>
                <textarea id="message" name="message" required rows={6} className={`${inputClass} resize-none`} placeholder="Xabaringizni yozing..." />
              </div>

              {status === 'error' && (
                <p className="text-sm text-red-400">Xatolik yuz berdi. Iltimos, qaytadan urinib ko'ring.</p>
              )}

              <button
                type="submit"
                disabled={status === 'sending'}
                className="bg-gradient-brand inline-flex w-full items-center justify-center gap-2 rounded-2xl px-6 py-3.5 font-semibold text-white shadow-xl shadow-fuchsia-600/25 transition hover:brightness-110 disabled:opacity-60"
              >
                <Send size={18} />
                {status === 'sending' ? 'Yuborilmoqda...' : 'Yuborish'}
              </button>
            </form>
          )}
        </div>

        <p className="mt-6 flex items-center justify-center gap-2 text-center text-sm text-muted-foreground">
          <ShieldCheck size={16} className="text-emerald-400" />
          Xabarlar faqat menga keladi va hech kimga ko'rsatilmaydi.
        </p>
      </section>
    </>
  )
}
