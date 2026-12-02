import Image from 'next/image'

export default function AboutPage() {
  return (
    <>
      <section className="relative flex min-h-[34vh] items-center justify-center overflow-hidden">
        <Image
          src="/images/tandil-sierras.avif"
          alt=""
          fill
          priority
          className="scale-105 object-cover blur-[3px]"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-black/45" />
        <h1 className="relative px-6 text-center font-serif text-5xl text-white md:text-6xl">
          Quienes somos
        </h1>
      </section>

      <section className="bg-background py-12 md:py-20">
        <div className="mx-auto max-w-5xl space-y-6 px-6 md:space-y-10">
          <p className="max-w-4xl text-pretty font-serif text-lg leading-relaxed text-foreground/85 first-letter:float-left first-letter:mr-2 first-letter:mt-1 first-letter:text-5xl first-letter:leading-[0.8] first-letter:text-bordeaux md:text-xl">
            Nuestra historia comienza en Carate Brianza, un pequeño pueblo ubicado a 27 kilómetros de Milán, Italia. Allí vivía Luciano Fumagalli, quien aprendió el oficio de hacer vino para compartirlo con su familia y su comunidad. De él heredamos no solo herramientas que todavía conservamos, sino también una pasión por la vitivinicultura que perdura hasta hoy.
          </p>

          <div aria-hidden="true" className="mx-auto flex w-28 items-center gap-3">
            <span className="h-px flex-1 bg-bordeaux/25" />
            <span className="size-1.5 rotate-45 border border-bordeaux/50" />
            <span className="h-px flex-1 bg-bordeaux/25" />
          </div>

          <div className="grid items-center gap-5 md:grid-cols-[0.9fr_1.1fr] md:gap-12">
            <div className="relative aspect-[4/3] overflow-hidden">
              <Image
                src="/images/luciano-fumagalli.png"
                alt="Luciano Fumagalli, cuya tradición familiar inspiró el proyecto"
                fill
                sizes="(min-width: 768px) 40vw, 100vw"
                className="object-cover"
              />
            </div>
            <p className="text-pretty font-serif text-lg leading-relaxed text-foreground/85 md:text-xl">
              Años más tarde, Luciano emigró a Argentina, donde formó su familia y transmitió a su hijo Pablo los primeros conocimientos sobre el mundo del vino. Así, una tradición que había comenzado en Italia encontró una nueva tierra donde continuar creciendo.
            </p>
          </div>

          <div aria-hidden="true" className="mx-auto flex w-28 items-center gap-3">
            <span className="h-px flex-1 bg-bordeaux/25" />
            <span className="size-1.5 rotate-45 border border-bordeaux/50" />
            <span className="h-px flex-1 bg-bordeaux/25" />
          </div>

          <div className="max-w-4xl space-y-3 md:space-y-4">
            <p className="text-pretty font-serif text-lg leading-relaxed text-foreground/85 md:text-xl">
              Hoy, Pablo y su hijo Marco damos continuidad a esa historia a través de este proyecto familiar. En cada vino buscamos mantener vivo ese legado, combinando nuestras raíces con nuestra propia manera de entender y disfrutar la vitivinicultura.
            </p>
            <div className="border-y border-bordeaux/20 py-4 text-center">
              <span aria-hidden="true" className="mx-auto mb-3 block h-px w-12 bg-bordeaux/60" />
              <p className="font-serif text-lg italic leading-relaxed text-bordeaux md:text-xl">
                Esperamos que disfruten nuestros vinos tanto como nosotros disfrutamos hacerlos.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
