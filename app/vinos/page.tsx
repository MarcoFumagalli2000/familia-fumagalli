'use client'

import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { useLanguage } from '@/components/language-provider'
import { WineCarousel } from '@/components/wine-carousel'

export default function WinesPage() {
  const { t } = useLanguage()

  return (
    <>
      {/* Page header */}
      <section className="relative flex min-h-[42vh] items-center justify-center overflow-hidden">
        <Image
          src="/images/tandil-sierras.avif"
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

      <WineCarousel products={t.wines.list} />

      {/* CTA */}
      <section className="relative overflow-hidden py-24 md:py-28">
        <Image
          src="/images/barricas-call-to-action.png"
          alt=""
          fill
          sizes="100vw"
          className="scale-105 object-cover blur-[3px]"
        />
        <div className="absolute inset-0 bg-black/55" />
        <div className="relative mx-auto max-w-2xl px-6 text-center text-background">
          <h2 className="text-balance font-serif text-4xl leading-tight md:text-5xl">
            {t.wines.ctaTitle}
          </h2>
          <Link
            href="/visitanos"
            className="mt-8 inline-flex h-12 items-center gap-2 bg-bordeaux px-8 text-xs uppercase tracking-[0.18em] text-bordeaux-foreground transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-background"
          >
            {t.wines.ctaButton}
            <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
      </section>
    </>
  )
}
