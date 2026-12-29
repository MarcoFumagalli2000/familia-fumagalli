'use client'

import Image from 'next/image'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useRef } from 'react'
import type { WineProduct } from '@/lib/i18n'

type WineCarouselProps = {
  products: WineProduct[]
}

export function WineCarousel({ products }: WineCarouselProps) {
  const carouselRef = useRef<HTMLDivElement>(null)

  function scrollCarousel(direction: -1 | 1) {
    const carousel = carouselRef.current
    if (!carousel) return

    const firstCard = carousel.querySelector<HTMLElement>('[data-wine-card]')
    const distance = (firstCard?.getBoundingClientRect().width ?? carousel.clientWidth) + 16
    const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ? 'auto'
      : 'smooth'

    carousel.scrollBy({ left: direction * distance, behavior })
  }

  return (
    <section className="border-t border-border bg-footer py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-8 flex items-center justify-between gap-6">
          <h2 className="font-serif text-3xl leading-tight md:text-4xl">Nuestros vinos</h2>
          <div className="flex shrink-0 gap-2" role="group" aria-label="Controles del carrusel de vinos">
            <button
              type="button"
              aria-label="Mostrar vinos anteriores"
              onClick={() => scrollCarousel(-1)}
              className="inline-flex size-11 items-center justify-center border border-border bg-background text-foreground transition-colors hover:border-bordeaux hover:text-bordeaux focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bordeaux"
            >
              <ChevronLeft aria-hidden="true" className="size-5" />
            </button>
            <button
              type="button"
              aria-label="Mostrar vinos siguientes"
              onClick={() => scrollCarousel(1)}
              className="inline-flex size-11 items-center justify-center border border-border bg-background text-foreground transition-colors hover:border-bordeaux hover:text-bordeaux focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bordeaux"
            >
              <ChevronRight aria-hidden="true" className="size-5" />
            </button>
          </div>
        </div>

        <div
          ref={carouselRef}
          role="region"
          aria-roledescription="carrusel"
          aria-label="Productos de Familia Fumagalli"
          tabIndex={0}
          className="-mx-6 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bordeaux motion-safe:scroll-smooth sm:mx-0"
        >
          {products.map((wine) => (
            <article
              key={`${wine.name}-${wine.year}`}
              data-wine-card
              className="flex w-full flex-none snap-start flex-col border border-border bg-background sm:w-[calc((100%_-_1rem)/2)] xl:w-[calc((100%_-_2rem)/3)]"
            >
              <div className="relative aspect-[173/256] overflow-hidden bg-muted">
                <Image
                  src={wine.image}
                  alt={`Botella de ${wine.name} ${wine.year}`}
                  fill
                  sizes="(min-width: 1280px) 380px, (min-width: 640px) 45vw, calc(100vw - 3rem)"
                  className="object-cover"
                  style={{
                    transform: `translateY(${wine.imageOffsetY}%) scale(1.08)`,
                    transformOrigin: 'center',
                  }}
                />
              </div>
              <div className="flex flex-1 flex-col p-6 md:p-7">
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="font-serif text-2xl">{wine.name}</h3>
                  <span className="shrink-0 text-sm tracking-[0.15em] text-bordeaux">
                    {wine.year}
                  </span>
                </div>
                <p className="mt-3 flex-1 leading-relaxed text-muted-foreground">{wine.desc}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
