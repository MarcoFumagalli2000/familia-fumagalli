'use client'

import Image from 'next/image'
import { Clock, MessageCircle } from 'lucide-react'
import { useLanguage } from '@/components/language-provider'

export default function ContactPage() {
  const { t } = useLanguage()

  const inputClass =
    'h-11 border border-border bg-background px-3 text-sm outline-none transition-colors focus:border-bordeaux'
  const labelClass = 'mb-2 block text-xs uppercase tracking-[0.16em] text-foreground/70'

  return (
    <>
      {/* Contact header */}
      <section className="relative overflow-hidden py-20 md:py-24">
        <Image
          src="/images/tasting.png"
          alt="Copa de vino tinto para compartir"
          fill
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-black/55" />
        <div className="relative mx-auto max-w-3xl px-6 text-center text-background">
          <p className="mb-4 text-xs uppercase tracking-[0.3em] text-background/80">
            {t.contact.kicker}
          </p>
          <h1 className="text-balance font-serif text-5xl leading-tight md:text-6xl">
            {t.contact.title}
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-pretty leading-relaxed text-background/85">
            {t.contact.intro}
          </p>
          <a
            href="https://wa.me/5492494672736?text=Hola%2C%20quisiera%20saber%20qu%C3%A9%20vinos%20tienen%20disponibles%20y%20sus%20precios.%20Gracias."
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex h-12 items-center justify-center gap-3 bg-bordeaux px-8 text-xs uppercase tracking-[0.16em] text-bordeaux-foreground transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-background"
          >
            <MessageCircle aria-hidden="true" className="size-4" />
            {t.contact.whatsappCta}
          </a>
        </div>
      </section>

      <section className="bg-background py-16 md:py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="font-serif text-3xl leading-tight md:text-4xl">
              {t.contact.emailTitle}
            </h2>
            <p className="mt-3 max-w-xl leading-relaxed text-muted-foreground">
              {t.contact.emailNote}
            </p>

            <form
              action="mailto:familiafumagallivinos@gmail.com?subject=Consulta%20por%20vinos"
              method="post"
              encType="text/plain"
              className="mt-8 flex flex-col gap-6"
            >
              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className={labelClass}>
                    {t.contact.formName}
                  </label>
                  <input
                    id="name"
                    name="Nombre"
                    type="text"
                    autoComplete="name"
                    required
                    className={`w-full ${inputClass}`}
                  />
                </div>
                <div>
                  <label htmlFor="email" className={labelClass}>
                    {t.contact.formEmail}
                  </label>
                  <input
                    id="email"
                    name="Correo electrónico"
                    type="email"
                    autoComplete="email"
                    required
                    className={`w-full ${inputClass}`}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="message" className={labelClass}>
                  {t.contact.formMessage}
                </label>
                <textarea
                  id="message"
                  name="Mensaje"
                  rows={4}
                  required
                  className="w-full resize-y border border-border bg-background px-3 py-2 text-sm outline-none transition-colors focus:border-bordeaux"
                />
              </div>

              <button
                type="submit"
                className="inline-flex h-12 w-full items-center justify-center bg-bordeaux px-8 text-xs uppercase tracking-[0.18em] text-bordeaux-foreground transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bordeaux sm:w-auto"
              >
                {t.contact.submitButton}
              </button>
            </form>
          </div>

          <aside className="lg:col-span-5">
            <div className="border border-border bg-footer p-8">
              <div className="flex items-start gap-4">
                <Clock aria-hidden="true" className="mt-1 size-5 shrink-0 text-bordeaux" />
                <div className="flex-1">
                  <h2 className="text-xs uppercase tracking-[0.2em] text-foreground/70">
                    {t.contact.hoursTitle}
                  </h2>
                  <ul className="mt-3 flex flex-col gap-3">
                    {t.contact.hours.map((h) => (
                      <li key={h.day} className="flex justify-between gap-6 text-sm">
                        <span className="text-foreground/80">{h.day}</span>
                        <span className="text-muted-foreground">{h.time}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  )
}
