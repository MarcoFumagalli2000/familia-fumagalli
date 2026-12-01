'use client'

import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { useLanguage } from '@/components/language-provider'

export default function HomePage() {
  const { t } = useLanguage()

  return (
    <>
      {/* Hero */}
      <section className="relative flex min-h-[88vh] items-center justify-center overflow-hidden">
        <Image
          src="/images/barricas.png"
          alt="Barricas de roble de Familia Fumagalli en la bodega"
          fill
          priority
          className="scale-105 object-cover blur-[3px]"
        />
        <div className="absolute inset-0 bg-black/45" />
        <div className="relative mx-auto max-w-3xl px-6 text-center text-background">
          <p className="mb-6 text-s tracking-[0.4em] text-background/80">
            {t.home.heroKicker}
          </p>
          <h1 className="text-balance font-serif text-5xl leading-[1.05] md:text-7xl">
            {t.home.heroTitle}
          </h1>

        </div>
      </section>

      {/* Quote */}
      <section className="border-b border-border bg-background py-20">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <span className="font-serif text-6xl leading-none text-bordeaux">&ldquo;</span>
          <blockquote className="mt-2 text-balance font-serif text-2xl italic leading-snug md:text-3xl">
            {t.home.quote}
          </blockquote>
          <cite className="mt-6 block text-xs uppercase not-italic tracking-[0.3em] text-muted-foreground">
            {t.home.quoteAuthor}
          </cite>
        </div>
      </section>

      {/* Time & place */}
      <section className="bg-background py-20">
        <div className="mx-auto max-w-3xl px-6">
          <div>
            <p className="mb-4 text-xs uppercase tracking-[0.3em] text-bordeaux">Terroir</p>
            <h2 className="text-balance font-serif text-4xl leading-tight md:text-5xl">
              {t.home.sectionTimeTitle}
            </h2>
            <p className="mt-6 text-pretty leading-relaxed text-muted-foreground">
              {t.home.sectionTimeBody}
            </p>
            <Link
              href="/vinos"
              className="mt-8 inline-flex items-center gap-2 text-sm uppercase tracking-[0.16em] text-bordeaux transition-opacity hover:opacity-70"
            >
              {t.cta.explore}
              <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Estate */}
      <section className="border-t border-border bg-background py-20">
        <div className="mx-auto max-w-3xl px-6">
          <div>
            <p className="mb-4 text-xs uppercase tracking-[0.3em] text-bordeaux">Familia</p>
            <h2 className="text-balance font-serif text-4xl leading-tight md:text-5xl">
              {t.home.sectionEstateTitle}
            </h2>
            <p className="mt-6 text-pretty leading-relaxed text-muted-foreground">
              {t.home.sectionEstateBody}
            </p>
            <Link
              href="/contenido"
              className="mt-8 inline-flex items-center gap-2 text-sm uppercase tracking-[0.16em] text-bordeaux transition-opacity hover:opacity-70"
            >
              Conoce nuestra historia
              <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </section>

    </>
  )
}
