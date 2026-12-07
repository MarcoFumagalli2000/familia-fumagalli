'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useLanguage } from '@/components/language-provider'
import { BrandMark } from '@/components/brand-mark'
import { FacebookIcon, InstagramIcon, WhatsappIcon } from '@/components/social-icons'

export function SiteFooter() {
  const { t } = useLanguage()
  const pathname = usePathname()
  const hideContactForm = pathname === '/visitanos'

  const links = [
    { href: '/', label: t.nav.home },
    { href: '/vinos', label: t.nav.wines },
    { href: '/contenido', label: t.nav.media },
    { href: '/visitanos', label: t.nav.contact },
  ]

  const socials = [
    { href: 'https://facebook.com', label: 'Facebook', Icon: FacebookIcon },
    { href: 'https://www.instagram.com/familiafumagalli/', label: 'Instagram', Icon: InstagramIcon },
    { href: 'https://wa.me/5492494672736', label: 'WhatsApp', Icon: WhatsappIcon },
  ]

  return (
    <footer className="mt-auto">
      {/* Main footer — slightly darker white than the body */}
      <div className="border-t border-border bg-footer text-footer-foreground">
        <div className={`mx-auto grid w-full max-w-7xl gap-8 px-6 ${hideContactForm ? 'py-8' : 'py-10'} md:grid-cols-12`}>
          <div className="md:col-span-6">
            <BrandMark />
            <p className="mt-4 max-w-sm text-pretty leading-relaxed text-muted-foreground">
              {t.footer.tagline}
            </p>
            {!hideContactForm && (
              <nav className="mt-5" aria-label="Navegación de pie de página">
                <h3 className="mb-3 text-xs uppercase tracking-[0.24em] text-bordeaux">
                  {t.footer.navTitle}
                </h3>
                <ul className="flex flex-col gap-2">
                  {links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-base text-foreground/80 transition-colors hover:text-bordeaux"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            )}
          </div>

          {hideContactForm ? (
            <nav
              className="flex flex-col justify-center gap-3 md:col-span-6"
              aria-label="Navegación de pie de página"
            >
              <h3 className="text-xs uppercase tracking-[0.24em] text-bordeaux">
                {t.footer.navTitle}
              </h3>
              <ul className="flex flex-wrap gap-x-6 gap-y-3">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-base text-foreground/80 transition-colors hover:text-bordeaux"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ) : (
            <div className="md:col-span-6">
              <h3 className="mb-3 text-xs uppercase tracking-[0.24em] text-bordeaux">
                {t.contact.emailTitle}
              </h3>
              <form
                action="mailto:familiafumagallivinos@gmail.com?subject=Consulta%20por%20vinos"
                method="post"
                encType="text/plain"
                className="flex flex-col gap-3"
              >
                <label htmlFor="footer-message" className="sr-only">
                  {t.contact.formMessage}
                </label>
                <textarea
                  id="footer-message"
                  name="Mensaje"
                  rows={3}
                  placeholder={t.contact.formMessage}
                  required
                  className="min-h-28 w-full resize-y border border-border bg-background px-3 py-2 text-base leading-relaxed outline-none transition-colors placeholder:text-muted-foreground focus:border-bordeaux"
                />
                <button
                  type="submit"
                  className="inline-flex h-11 items-center justify-center bg-bordeaux px-6 text-sm uppercase tracking-[0.18em] text-bordeaux-foreground transition-opacity hover:opacity-90"
                >
                  {t.contact.submitButton}
                </button>
              </form>
            </div>
          )}

        </div>
      </div>

      {/* Copyright row — same white as the main content */}
      <div className="border-t border-border bg-background">
        <div className="mx-auto flex w-full max-w-7xl flex-col items-center justify-between gap-3 px-6 py-4 sm:flex-row">
          <p className="text-sm tracking-wide text-muted-foreground">
            © {new Date().getFullYear()} Familia Fumagalli. {t.footer.rights}
          </p>
          <div className="flex items-center gap-3">
            {socials.map(({ href, label, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="inline-flex size-9 items-center justify-center border border-border text-foreground/70 transition-colors hover:border-bordeaux hover:text-bordeaux"
              >
                <Icon className="size-4" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
