"use client";

import { useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { ArrowUpRight, Globe2, Menu, X, MapPin, Mail, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTranslation } from "@/hooks/useTranslation";
import Image from "next/image";
import Link from "next/link";
export const sectionIds = ["accueil", "eglise", "ministeres", "cultes", "contact"];
export function LanguageSwitcher({ id }: { id: string }) {
  const { language, setLanguage, t } = useTranslation();
  return (
    <div className="language-switcher">
      <Globe2 size={15} aria-hidden="true" />
      <label htmlFor={id} className="sr-only">
        {t.language}
      </label>
      <select id={id} value={language} onChange={(event) => setLanguage(event.target.value)}>
        <option value="fr">Français</option>
        <option value="en">English</option>
        <option value="ru">Русский</option>
      </select>
    </div>
  );
}
export function Header() {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);

  return (
    <>
      <a className="skip-link" href="#main">
        {t.skip}
      </a>

      <header className="site-header">
        {/* Top Header */}
        <div className="top-header">
          <div className="container top-header-inner">
            <div className="top-header-contacts">
              <a
                className="top-contact-link"
                href="mailto:bonjour@ceglov.org"
              >
                <Mail size={14} aria-hidden="true" />
                <span>bonjour@ceglov.org</span>
              </a>

              <a
                className="top-contact-link top-phone"
                href="tel:+225"
                aria-label="Contacter CEGLOV par téléphone"
              >
                <Phone size={14} aria-hidden="true" />
                <span>+225 XXXXXXXX</span>
              </a>
            </div>

            <LanguageSwitcher id="top-header-language" />
          </div>
        </div>

        {/* Navigation principale */}
        <div className="container header-inner">
          <Link
            href="/"
            className="brand"
            aria-label={`CEGLOV — ${t.nav[0]}`}
          >
            <Image
              src="/ceglov-logo.png"
              width={50}
              height={58}
              alt="CEGLOV"
            />
            <div>
              <span className="brand-name">CEGLOV</span>
              <span className="brand-subtitle">{t.name}</span>
            </div>
          </Link>

          <nav className="desktop-nav" aria-label={t.navigation}>
            {t.nav.map((item, index) => (
              <a
                key={item}
                href={`/${sectionIds[index] ?? "accueil"}`}
                className={index === 0 ? "nav-home" : ""}
              >
                {item}
              </a>
            ))}
          </nav>

          <div className="desktop-actions">
            <Button asChild className="visit-button">
              <a href="#cultes">
                {t.visit}
                <ArrowUpRight aria-hidden="true" />
              </a>
            </Button>
          </div>

          <Dialog.Root open={open} onOpenChange={setOpen}>
            <Dialog.Trigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="mobile-trigger"
                aria-label={t.menu}
              >
                <Menu />
              </Button>
            </Dialog.Trigger>

            <Dialog.Portal>
              <Dialog.Overlay className="menu-overlay" />

              <Dialog.Content
                className="mobile-menu"
                aria-describedby={undefined}
              >
                <div className="mobile-menu-head">
                  <Dialog.Title className="brand-name">
                    CEGLOV
                  </Dialog.Title>

                  <Dialog.Close asChild>
                    <Button
                      variant="ghost"
                      size="icon"
                      aria-label={t.close}
                    >
                      <X />
                    </Button>
                  </Dialog.Close>
                </div>

                <nav aria-label={t.navigation}>
                  {t.nav.map((item, index) => (
                    <a
                      key={item}
                      href={`#${sectionIds[index] ?? "accueil"}`}
                      onClick={() => setOpen(false)}
                    >
                      {item}
                      <ArrowUpRight size={18} />
                    </a>
                  ))}
                </nav>

                <LanguageSwitcher id="mobile-language" />

                <Button asChild className="visit-button mt-6">
                  <a href="#cultes" onClick={() => setOpen(false)}>
                    {t.visit}
                    <ArrowUpRight aria-hidden="true" />
                  </a>
                </Button>
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>
        </div>
      </header>
    </>
  );
}
export function Footer() {
  const { t } = useTranslation();
  return (
    <footer id="contact" className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-identity">
            <div className="footer-brand">
              <Image src="/ceglov-logo.png" width={66} height={76} alt="CEGLOV" />
              <span className="brand-name">CEGLOV</span>
            </div>
            <p className="footer-name">{t.name}</p>
            <p>{t.mission}</p>
            <span className="footer-location">
              <MapPin size={14} />
              {t.location}
            </span>
          </div>
          <div>
            <h3>{t.explore}</h3>
            <nav aria-label={t.explore}>
              {t.nav.slice(1, 4).map((item, index) => (
                <a href={`#${sectionIds[index + 1] ?? "eglise"}`} key={item}>
                  {item}
                </a>
              ))}
            </nav>
          </div>
          <div>
            <h3>{t.meetings}</h3>
            <p className="footer-city">Abidjan</p>
            <p>{t.sunday} · 10:00–13:00</p>
            <p className="footer-city">Agboville</p>
            <p>{t.sunday} · 09:00–11:30</p>
            <p>{t.tuesday} · 17:30–19:00</p>
            <p>
              {t.thursday} · {t.reception}
            </p>
          </div>
          <div>
            <h3>{t.contactTitle}</h3>
            <p>{t.contactPending}</p>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© CEGLOV — {t.rights}</span>
          <span>{t.verse}</span>
          <a href="#accueil" aria-label={t.nav[0]}>
            <ArrowUpRight size={19} />
          </a>
        </div>
      </div>
    </footer>
  );
}
