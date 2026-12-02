'use client'

import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { useLanguage } from '@/components/language-provider'

export default function WinesPage() {
  const { t } = useLanguage()

  return (
    <>
      {/* Page header */}
      <section className="relative flex min-h-[42vh] items-center justify-center overflow-hidden">
        <Image
          src="/images/familia-vendimia-historica.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="scale-110 object-cover blur-[8px]"
        />
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative mx-auto max-w-4xl px-6 text-center text-background">
          <p className="mb-4 text-xs uppercase tracking-[0.3em] text-background/80">
            {t.wines.kicker}
          </p>
          <h1 className="text-balance font-serif text-5xl leading-tight md:text-6xl">
            {t.wines.title}
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-pretty leading-relaxed text-background/90">
            {t.wines.intro}
          </p>
        </div>
      </section>

      {/* Winery story */}
      <section className="bg-background py-12 md:py-20">
        <div className="mx-auto grid max-w-6xl items-center gap-6 px-6 md:grid-cols-[0.95fr_1.05fr] md:gap-12">
          <div className="relative aspect-[4/3] overflow-hidden">
            <Image
              src="/images/vinedo-sur-mendoza.png"
              alt="Viñedos del sur de Mendoza frente a la cordillera"
              fill
              sizes="(min-width: 768px) 45vw, 100vw"
              className="object-cover"
            />
          </div>
          <div>
            <p className="mb-4 text-xs uppercase tracking-[0.3em] text-bordeaux">
              Nuestra materia prima
            </p>
            <div className="space-y-5">
              <p className="text-pretty font-serif text-lg leading-relaxed text-foreground/85 md:text-xl">
                {t.wines.terroirBody}
              </p>
              <p className="text-pretty font-serif text-lg leading-relaxed text-foreground/85 md:text-xl">
                {t.wines.tastingBody}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Wine list */}
      <section className="border-t border-border bg-footer py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-8 md:grid-cols-3">
            {t.wines.list.map((wine) => (
              <article
                key={wine.name}
                className="flex flex-col border border-border bg-background"
              >
                <div className="relative aspect-[4/5] overflow-hidden bg-muted">
                  <Image
                    src="/images/vintage-bottle.png"
                    alt={`Botella ${wine.name} ${wine.year}`}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col p-7">
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="font-serif text-2xl">{wine.name}</h3>
                    <span className="text-sm tracking-[0.15em] text-bordeaux">{wine.year}</span>
                  </div>
                  <p className="mt-3 leading-relaxed text-muted-foreground">{wine.desc}</p>
                  <p className="mt-4 border-t border-border pt-4 text-sm italic leading-relaxed text-foreground/70">
                    {wine.notes}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden py-28">
        <Image
          src="/images/barrel-room.png"
          alt="Sala de barricas de la bodega"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/55" />
        <div className="relative mx-auto max-w-2xl px-6 text-center text-background">
          <h2 className="text-balance font-serif text-4xl leading-tight md:text-5xl">
            {t.home.experiencesTitle}
          </h2>
          <Link
            href="/visitanos"
            className="mt-8 inline-flex h-12 items-center gap-2 bg-bordeaux px-8 text-xs uppercase tracking-[0.18em] text-bordeaux-foreground transition-opacity hover:opacity-90"
          >
            <ArrowRight className="size-4" />
          </Link>
        </div>
      </section>
    </>
  )
}
