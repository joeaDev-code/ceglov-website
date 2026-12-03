"use client";

import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Compass,
  Crown,
  ShieldCheck,
  MapPin,
  CalendarDays,
  Clock3,
  Cross,
  Users,
  HeartHandshake,
  Music2,
  Baby,
  Sparkles,
  Network,
  Send,
  Quote,
  LucideSend,
  ArrowLeft,
} from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { useTranslation } from "@/hooks/useTranslation";
import Image from "next/image";
export function SectionHeading({
  eyebrow,
  title,
  description,
  centered = false,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  centered?: boolean;
}) {
  return (
    <div className={`section-heading ${centered ? "centered" : ""}`}>
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {description && <p className="section-description">{description}</p>}
    </div>
  );
}
function AnchorButton({
  children,
  hash,
  variant = "default",
  className = "",
}: {
  children: ReactNode;
  hash: string;
  variant?: "default" | "outline";
  className?: string;
}) {
  return (
    <Button variant={variant} asChild className={`cta ${className}`}>
      <a href={`#${hash}`}>
        {children}
        <ArrowUpRight />
      </a>
    </Button>
  );
}
export function HeroSection() {
  const { t } = useTranslation();
  return (
    <section id="accueil" className="hero">
      <Image
        className="hero-image"
        src="/images/worship.jpg"
        width={1920}
        height={1024}
        alt={t.heroAlt}
        fetchPriority="high"
      />
      <div className="hero-shade" />
      <div className="container hero-content">
        <p className="hero-eyebrow">
          <span />
          {t.name}
        </p>
        <h1 className="uppercase">{t.mission}</h1>
        <p className="hero-description text-shadow-2xs text-shadow-zinc-600">{t.heroDescription}</p>
        <div className="hero-buttons">
          <AnchorButton hash="eglise">{t.discover}</AnchorButton>
          <AnchorButton hash="cultes" variant="outline" className="hero-secondary">
            {t.scheduleButton}
          </AnchorButton>
        </div>
      </div>
      <div className="hero-caption">{t.imageNote}</div>
      <div className="hero-bottom">
        <div className="container">
          <span>
            <MapPin size={16} />
            {t.location}
          </span>
          <span className="hero-reference">
            {t.verse}
            <span className="small-rule" />
          </span>
        </div>
      </div>
    </section>
  );
}
export function ChurchIntroduction() {
  const { t } = useTranslation();

  return (
    <section
      id="eglise"
      className="section introduction-section relative isolate overflow-hidden bg-[#faf7f3] px-4 py-16 sm:px-6 sm:py-24 lg:py-28"
    >
      {/* Décoration d'arrière-plan */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-0 -z-10 h-80 w-80 rounded-full bg-[#6b1d35]/[0.05] blur-3xl"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -right-20 -z-10 h-80 w-80 rounded-full bg-amber-500/[0.07] blur-3xl"
      />

      <div className="container relative mx-auto max-w-5xl">
        {/* Carte de présentation */}
        <div className="relative overflow-hidden rounded-3xl border border-white/80 bg-white/90 px-6 py-10 shadow-[0_20px_70px_rgba(57,24,36,0.09)] backdrop-blur-sm sm:px-10 sm:py-14 lg:px-16 lg:py-16">
          {/* Accent supérieur */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#6b1d35] via-[#a45a48] to-amber-300"
          />

          {/* Ornement */}
          <div className="mb-7 flex justify-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-full border border-[#6b1d35]/15 bg-[#6b1d35]/[0.05] text-[#6b1d35]">
              <Cross size={27} strokeWidth={1.2} aria-hidden="true" />
            </div>
          </div>

          {/* Présentation */}
          <div className="mx-auto max-w-3xl text-center">
            <p className="mb-4 text-xs font-normal uppercase tracking-[0.24em] text-[#6b1d35] sm:text-sm">
              {t.welcome}
            </p>

            <h2 className="font-serif text-3xl font-normal leading-tight tracking-tight text-stone-900 sm:text-4xl lg:text-5xl">
              {t.introductionTitle}
            </h2>

            <div
              aria-hidden="true"
              className="mx-auto my-7 flex items-center justify-center gap-2"
            >
              <span className="h-px w-10 bg-[#6b1d35]/30" />
              <Sparkles
                size={15}
                strokeWidth={1.3}
                className="text-amber-700"
              />
              <span className="h-px w-10 bg-[#6b1d35]/30" />
            </div>

            <p className="text-base font-normal leading-8 text-stone-600 sm:text-lg sm:leading-9">
              {t.introduction}
            </p>
          </div>

          {/* Historique */}
          <div className="mx-auto mt-9 flex max-w-2xl items-start justify-center gap-3 rounded-2xl border border-[#6b1d35]/10 bg-[#faf7f3] px-5 py-5 text-left sm:px-7">
            <span className="mt-1 h-8 w-1 shrink-0 rounded-full bg-[#6b1d35]/70" />

            <p className="text-sm font-normal leading-7 text-stone-600 sm:text-base">
              {t.founded}
            </p>
          </div>

          {/* Responsable spirituel */}
          <div className="mt-8 flex flex-col items-center gap-2 text-center">
            <span className="text-xs font-normal uppercase tracking-[0.18em] text-stone-400">
              {t.leader}
            </span>

            <p className="font-serif text-xl font-normal text-[#6b1d35] sm:text-2xl">
              {t.prophet}
            </p>
          </div>

          {/* Informations complémentaires */}
          <details className="group mx-auto mt-9 max-w-2xl overflow-hidden rounded-2xl border border-stone-200/80 bg-white transition-colors open:border-[#6b1d35]/20">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-sm font-normal text-stone-700 transition-colors hover:bg-stone-50 sm:px-6">
              <span className="flex items-center gap-3">
                <BookOpen
                  size={18}
                  strokeWidth={1.4}
                  className="shrink-0 text-[#6b1d35]"
                />
                {t.more}
              </span>

              <ArrowRight
                size={18}
                strokeWidth={1.4}
                className="shrink-0 text-[#6b1d35] transition-transform duration-300 group-open:rotate-90"
              />
            </summary>

            <div className="border-t border-stone-100 px-5 py-5 sm:px-6">
              <p className="text-sm font-normal leading-7 text-stone-600 sm:text-base">
                {t.future}
              </p>
            </div>
          </details>
        </div>
      </div>
    </section>
  );
}
const pillarIcons = [Compass, BookOpen, Crown, ShieldCheck];

export function VisionSection() {
  const { t } = useTranslation();

  return (
    <section
      id="vision"
      className="section vision-section"
      style={{
        backgroundImage: "url('/images/home/vision-section/background.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div className="container">
        <SectionHeading
          eyebrow={t.visionLabel}
          title={t.visionTitle}
          description={t.visionDescription}
          centered
        />

        <div className="vision-grid">
          {t.pillars.map((pillar, index) => {
            const Icon = pillarIcons[index] ?? Compass;

            return (
              <article className="vision-card" key={index}>
                <div className="vision-card-top">
                  <Icon size={26} strokeWidth={1.4} />
                  <span>0{index + 1}</span>
                </div>

                <h3>{pillar.title}</h3>
                <p>{pillar.description}</p>

                <div className="references">
                  <BookOpen size={13} />
                  <span>{pillar.references}</span>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function VerseQuoteSection() {
  const { t } = useTranslation();

  return (
    <section
      className="relative isolate my-0 overflow-visible bg-[#2b1019] bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage: "url('/images/home/verse-quote/background.png')",
      }}
    >
      {/* Voile bordeaux transparent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[#5b1028]/75"
      />

      <div className="container relative">
        <div className="grid grid-cols-1 items-center gap-8 py-12 md:grid-cols-[minmax(250px,0.75fr)_minmax(0,1.5fr)] md:gap-10 md:py-16 lg:grid-cols-[minmax(300px,0.85fr)_minmax(0,1.65fr)] lg:gap-14 lg:py-20">
          {/* Cadre du portrait */}
          <div className="relative z-10 mx-auto flex w-full max-w-[300px] justify-center md:mx-0 md:max-w-none md:self-stretch">
            <div className="relative flex min-h-[320px] w-full items-end justify-center rounded-t-[160px] border border-white/25 bg-white/10 px-3 pt-8 shadow-2xl backdrop-blur-[2px] sm:min-h-[380px] md:absolute md:inset-x-0 md:bottom-[-5rem] md:top-[-5rem] md:min-h-0 md:rounded-t-[180px] md:px-2 md:pt-10 lg:bottom-[-6rem] lg:top-[-6rem] lg:rounded-t-[220px]">
              {/* Contour décoratif */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-3 rounded-t-[150px] border border-amber-100/30 sm:inset-4 md:rounded-t-[165px] lg:rounded-t-[205px]"
              />

              <Image
                src="/images/home/verse-quote/prophet.jpg"
                alt="Portrait de l'homme de Dieu"
                fill
                priority
                className="relative z-10 block h-full max-h-[440px] w-full object-contain object-bottom md:max-h-none rounded-4xl"
              />
            </div>
          </div>

          {/* Citation */}
          <div className="relative z-10 min-w-0 py-2 text-center md:py-0 md:text-left">
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.25em] text-amber-200 sm:text-sm">
              {t.verse}
            </p>

            <Quote
              size={34}
              strokeWidth={1.2}
              className="mx-auto mb-4 text-amber-200/80 md:mx-0"
              aria-hidden="true"
            />

            <blockquote className="font-serif text-2xl font-medium leading-relaxed text-white sm:text-3xl lg:text-4xl lg:leading-snug">
              « {t.quote} »
            </blockquote>

            <div className="mt-7 flex flex-col items-center gap-2 md:items-start">
              <span className="h-px w-14 bg-amber-200/80" />

              <strong className="text-base font-semibold text-amber-100 sm:text-lg">
                {t.prophet}
              </strong>

              {/* <span className="text-sm leading-relaxed text-white/75 sm:text-base">
                {t.personalMotto}
              </span> */}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
export function ServiceScheduleSection() {
  const { t } = useTranslation();

  const [activeIndex, setActiveIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);

  const services = [
    { city: "Abidjan", time: "10:00 – 13:00", number: "01" },
    { city: "Agboville", time: "09:00 – 11:30", number: "02" },
  ];

  const previous = () => {
    setActiveIndex((current) =>
      current === 0 ? services.length - 1 : current - 1
    );
  };

  const next = () => {
    setActiveIndex((current) =>
      current === services.length - 1 ? 0 : current + 1
    );
  };

  const handleTouchStart = (event: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = event.touches[0].clientX;
    touchEndX.current = null;
  };

  const handleTouchMove = (event: React.TouchEvent<HTMLDivElement>) => {
    touchEndX.current = event.touches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (touchStartX.current === null || touchEndX.current === null) return;

    const distance = touchStartX.current - touchEndX.current;

    if (distance > 50) next();
    if (distance < -50) previous();

    touchStartX.current = null;
    touchEndX.current = null;
  };

  return (
    <section
      id="cultes"
      className="section schedule-section relative isolate overflow-hidden bg-[#faf7f3] py-16 sm:py-20 lg:py-24"
    >
      {/* Décoration d'arrière-plan */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -top-32 -z-10 h-96 w-96 rounded-full bg-[#6b1d35]/[0.05] blur-3xl"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -left-32 -z-10 h-96 w-96 rounded-full bg-amber-600/[0.06] blur-3xl"
      />

      <div className="container relative">
        {/* En-tête */}
        <div className="mb-10 flex items-end justify-between gap-5 sm:mb-12">
          <div className="max-w-3xl">
            <p className="mb-4 text-xs font-normal uppercase tracking-[0.2em] text-[#6b1d35]">
              {t.join}
            </p>

            <SectionHeading
              eyebrow=""
              title={t.scheduleTitle}
              description={t.scheduleDescription}
            />
          </div>

          <div className="hidden h-14 w-14 shrink-0 items-center justify-center rounded-full border border-[#6b1d35]/15 bg-white text-[#6b1d35] sm:flex">
            <Cross size={28} strokeWidth={1.2} aria-hidden="true" />
          </div>
        </div>

        {/* Barre de navigation */}
        <div className="mb-5 flex items-center justify-between">
          <p className="text-sm font-normal text-stone-500">
            {String(activeIndex + 1).padStart(2, "0")}
            <span className="mx-2 text-stone-300">/</span>
            {String(services.length).padStart(2, "0")}
            <span className="ml-3">Lieux de culte</span>
          </p>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={previous}
              aria-label="Lieu précédent"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-stone-200 bg-white text-stone-700 transition-all duration-200 hover:border-[#6b1d35] hover:bg-[#6b1d35] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6b1d35] focus-visible:ring-offset-2"
            >
              <ArrowLeft size={18} />
            </button>

            <button
              type="button"
              onClick={next}
              aria-label="Lieu suivant"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-stone-200 bg-white text-stone-700 transition-all duration-200 hover:border-[#6b1d35] hover:bg-[#6b1d35] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6b1d35] focus-visible:ring-offset-2"
            >
              <ArrowRight size={18} />
            </button>
          </div>
        </div>

        {/* Slider personnalisé */}
        <div
          className="overflow-hidden rounded-2xl"
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          <div
            className="flex items-stretch transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
            style={{
              transform: `translateX(-${activeIndex * 100}%)`,
            }}
          >
            {services.map(({ city, time, number }) => (
              <div
                key={city}
                className="w-full min-w-0 shrink-0"
                aria-hidden={undefined}
              >
                <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-stone-200/80 bg-white shadow-[0_8px_30px_rgba(41,25,25,0.04)] sm:flex-row">
                  {/* Bandeau décoratif */}
                  <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#6b1d35] via-[#a45a48] to-amber-300" />

                  {/* Informations du culte */}
                  <div className="flex min-w-0 flex-1 flex-col p-5 sm:p-8 lg:p-10">
                    <div className="flex items-center gap-3">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#6b1d35]/[0.07] text-[#6b1d35] transition-colors duration-300 group-hover:bg-[#6b1d35] group-hover:text-white">
                        <MapPin size={22} strokeWidth={1.4} />
                      </div>

                      <div className="min-w-0 flex-1">
                        <span className="block text-xs font-normal text-stone-400">
                          Lieu de culte
                        </span>
                        <h3 className="mt-1 font-serif text-2xl font-normal text-stone-900 sm:text-3xl">
                          {city}
                        </h3>
                      </div>

                      <span className="font-serif text-3xl font-normal text-stone-200">
                        {number}
                      </span>
                    </div>

                    <div className="my-6 border-y border-stone-100 py-5">
                      <p className="text-sm font-normal text-stone-500">
                        {t.worship}
                      </p>

                      <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-4">
                        <span className="flex items-center gap-2 text-sm font-normal text-stone-600">
                          <CalendarDays
                            size={17}
                            className="text-[#6b1d35]"
                          />
                          {t.sunday}
                        </span>

                        <span className="flex items-center gap-2 text-sm font-normal tabular-nums text-stone-800">
                          <Clock3
                            size={17}
                            className="text-[#6b1d35]"
                          />
                          {time}
                        </span>
                      </div>
                    </div>

                    <div className="mt-auto">
                      <p className="text-sm font-normal leading-6 text-stone-500">
                        {t.addressPending}
                      </p>
                    </div>
                  </div>

                  {/* Espace réservé à la carte géographique */}
                  <div className="relative flex min-h-64 flex-col justify-between overflow-hidden border-t border-stone-200 bg-[#f3eee8] p-5 sm:w-[42%] sm:border-l sm:border-t-0 sm:p-6 lg:min-h-[340px]">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(107,29,53,0.12)_1px,transparent_0)] bg-[size:20px_20px]"
                    />

                    <div className="relative flex items-center justify-between">
                      <span className="rounded-full border border-white/80 bg-white/80 px-3 py-1.5 text-xs font-normal text-stone-600 backdrop-blur-sm">
                        Localisation
                      </span>

                      <MapPin
                        size={20}
                        strokeWidth={1.3}
                        className="text-[#6b1d35]"
                      />
                    </div>

                    <div className="relative flex flex-1 flex-col items-center justify-center py-8 text-center">
                      <div className="relative flex h-14 w-14 items-center justify-center rounded-full border border-[#6b1d35]/15 bg-white text-[#6b1d35] shadow-[0_8px_25px_rgba(107,29,53,0.10)]">
                        <MapPin size={25} strokeWidth={1.2} />

                        <span className="absolute inset-[-7px] animate-ping rounded-full border border-[#6b1d35]/15 motion-reduce:animate-none" />
                      </div>

                      <p className="mt-5 font-serif text-xl font-normal text-stone-800">
                        {city}
                      </p>

                      <p className="mt-2 max-w-52 text-sm font-normal leading-6 text-stone-500">
                        {t.addressPending}
                      </p>
                    </div>

                    <button
                      type="button"
                      disabled
                      title="Disponible lorsque l'adresse sera renseignée"
                      className="relative flex w-full cursor-not-allowed items-center justify-center gap-2 rounded-xl border border-[#6b1d35]/15 bg-white/70 px-4 py-3 text-sm font-normal text-[#6b1d35]/60"
                    >
                      <LucideSend size={16} />
                      Voir l’itinéraire
                      <ArrowUpRight size={15} />
                    </button>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>

        {/* Pagination personnalisée */}
        <div className="mt-6 flex items-center justify-center gap-2">
          {services.map((service, index) => (
            <button
              key={service.city}
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-label={`Afficher ${service.city}`}
              aria-current={activeIndex === index ? "true" : undefined}
              className={`h-1.5 rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6b1d35] focus-visible:ring-offset-2 ${
                activeIndex === index
                  ? "w-9 bg-[#6b1d35]"
                  : "w-3 bg-stone-300 hover:bg-stone-400"
              }`}
            />
          ))}
        </div>

        {/* Réunions de la semaine */}
        <div className="mt-12 overflow-hidden rounded-2xl border border-stone-200/80 bg-white sm:mt-14">
          <div className="border-b border-stone-100 px-5 py-5 sm:px-7">
            <p className="text-xs font-normal uppercase tracking-[0.18em] text-[#6b1d35]">
              Notre programme
            </p>
            <h3 className="mt-2 font-serif text-2xl font-normal text-stone-900">
              Les rendez-vous de la semaine
            </h3>
          </div>

          <div className="grid grid-cols-1 divide-y divide-stone-100 md:grid-cols-2 md:divide-x md:divide-y-0">
            <div className="flex items-start gap-4 p-5 transition-colors hover:bg-stone-50 sm:p-7">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#6b1d35]/[0.07] text-[#6b1d35]">
                <CalendarDays size={20} />
              </div>

              <div>
                <span className="text-xs font-normal text-stone-400">
                  Agboville
                </span>
                <h4 className="mt-1 font-serif text-xl font-normal text-stone-900">
                  {t.tuesday}
                </h4>
                <p className="mt-2 text-sm font-normal text-stone-600">
                  {t.prophetic}
                </p>
                <span className="mt-3 inline-flex items-center gap-2 text-sm font-normal tabular-nums text-[#6b1d35]">
                  <Clock3 size={15} />
                  17:30 – 19:00
                </span>
              </div>
            </div>

            <div className="flex items-start gap-4 p-5 transition-colors hover:bg-stone-50 sm:p-7">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-600/[0.09] text-amber-800">
                <CalendarDays size={20} />
              </div>

              <div>
                <span className="text-xs font-normal text-stone-400">
                  Agboville
                </span>
                <h4 className="mt-1 font-serif text-xl font-normal text-stone-900">
                  {t.thursday}
                </h4>
                <p className="mt-2 text-sm font-normal leading-6 text-stone-600">
                  {t.reception}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
const ministryIcons = [
  Crown,
  Network,
  Cross,
  Send,
  Users,
  Music2,
  ShieldCheck,
  Baby,
  HeartHandshake,
];
export function MinistriesSection() {
  const { t } = useTranslation();

  const [activeIndex, setActiveIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);

  const ministries = t.ministries;
  const total = ministries.length;

  const previous = () => {
    if (total === 0) return;
    setActiveIndex((current) => (current === 0 ? total - 1 : current - 1));
  };

  const next = () => {
    if (total === 0) return;
    setActiveIndex((current) => (current === total - 1 ? 0 : current + 1));
  };

  const handleTouchStart = (event: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = event.touches[0].clientX;
    touchEndX.current = null;
  };

  const handleTouchMove = (event: React.TouchEvent<HTMLDivElement>) => {
    touchEndX.current = event.touches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (touchStartX.current === null || touchEndX.current === null) return;

    const distance = touchStartX.current - touchEndX.current;

    if (distance > 50) next();
    if (distance < -50) previous();

    touchStartX.current = null;
    touchEndX.current = null;
  };

  if (total === 0) return null;

  return (
    <section
      id="ministeres"
      className="section ministries-section relative isolate overflow-hidden bg-[#faf7f3] py-16 sm:py-20 lg:py-24"
    >
      {/* Décorations */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-0 -z-10 h-80 w-80 rounded-full bg-[#6b1d35]/[0.05] blur-3xl"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -right-20 -z-10 h-80 w-80 rounded-full bg-amber-500/[0.06] blur-3xl"
      />

      <div className="container relative">
        {/* En-tête et navigation */}
        <div className="mb-10 flex flex-col gap-7 sm:mb-12 md:flex-row md:items-end md:justify-between">
          <div className="max-w-3xl">
            <SectionHeading
              eyebrow={t.serve}
              title={t.ministriesTitle}
              description={t.ministriesDescription}
            />
          </div>

          <div className="flex shrink-0 items-center gap-2 self-end md:self-auto">
            <button
              type="button"
              onClick={previous}
              aria-label="Ministère précédent"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-stone-200 bg-white text-stone-700 transition-all duration-200 hover:border-[#6b1d35] hover:bg-[#6b1d35] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6b1d35] focus-visible:ring-offset-2"
            >
              <ArrowLeft size={18} />
            </button>

            <button
              type="button"
              onClick={next}
              aria-label="Ministère suivant"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-stone-200 bg-white text-stone-700 transition-all duration-200 hover:border-[#6b1d35] hover:bg-[#6b1d35] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6b1d35] focus-visible:ring-offset-2"
            >
              <ArrowRight size={18} />
            </button>
          </div>
        </div>

        {/* Slider personnalisé */}
        <div
          className="overflow-hidden"
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          <div
            className="flex items-stretch transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
            style={{
              transform: `translateX(-${activeIndex * 100}%)`,
            }}
          >
            {ministries.map((name, index) => {
              const Icon = ministryIcons[index] ?? Sparkles;

              return (
                <div
                  key={`${name}-${index}`}
                  className="w-full min-w-0 shrink-0 px-0.5 pb-2 sm:w-1/2 sm:px-3 lg:w-1/3"
                >
                  <article className="group relative flex h-full min-h-[260px] flex-col overflow-hidden rounded-2xl border border-stone-200/80 bg-white p-6 shadow-[0_8px_30px_rgba(41,25,25,0.035)] transition-all duration-300 hover:-translate-y-1 hover:border-[#6b1d35]/20 hover:shadow-[0_18px_40px_rgba(65,20,40,0.09)] sm:p-7">
                    {/* Accent supérieur */}
                    <div
                      aria-hidden="true"
                      className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-[#6b1d35] to-amber-400 transition-transform duration-300 group-hover:scale-x-100"
                    />

                    {/* Numéro décoratif */}
                    <span className="pointer-events-none absolute -right-1 -top-5 font-serif text-8xl font-normal leading-none text-stone-100 transition-colors duration-300 group-hover:text-[#6b1d35]/[0.06]">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    {/* Icône */}
                    <div className="relative mb-8 flex items-start justify-between">
                      <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#6b1d35]/10 bg-[#6b1d35]/[0.06] text-[#6b1d35] transition-all duration-300 group-hover:bg-[#6b1d35] group-hover:text-white">
                        <Icon size={25} strokeWidth={1.4} aria-hidden="true" />
                      </div>

                      <ArrowUpRight
                        size={19}
                        className="mt-1 text-stone-300 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#6b1d35]"
                        aria-hidden="true"
                      />
                    </div>

                    {/* Contenu */}
                    <div className="relative flex flex-1 flex-col">
                      <h3 className="font-serif text-xl font-normal leading-snug text-stone-900 sm:text-2xl">
                        {name}
                      </h3>

                      <p className="mt-3 text-sm font-normal leading-6 text-stone-500">
                        {t.ministryPending}
                      </p>
                    </div>

                    {/* Pied de carte */}
                    <div className="mt-7 flex items-center gap-2 border-t border-stone-100 pt-4">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#6b1d35]/60" />
                      <span className="text-xs font-normal uppercase tracking-[0.14em] text-stone-400">
                        {t.serve}
                      </span>
                    </div>
                  </article>
                </div>
              );
            })}
          </div>
        </div>

        {/* Pagination */}
        <div className="mt-7 flex items-center justify-center gap-2">
          {ministries.map((name, index) => (
            <button
              key={`${name}-pagination-${index}`}
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-label={`Afficher le ministère ${name}`}
              aria-current={activeIndex === index ? "true" : undefined}
              className={`h-1.5 rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6b1d35] focus-visible:ring-offset-2 ${
                activeIndex === index
                  ? "w-9 bg-[#6b1d35]"
                  : "w-3 bg-stone-300 hover:bg-stone-400"
              }`}
            />
          ))}
        </div>

        {/* Indicateur de progression */}
        <p className="mt-4 text-center text-xs font-normal text-stone-400">
          {String(activeIndex + 1).padStart(2, "0")} /{" "}
          {String(total).padStart(2, "0")}
        </p>
      </div>
    </section>
  );
}
export function VisitSection() {
  const { t } = useTranslation();

  const images = [
    "/images/home/visit/visit-1.jpg",
    "/images/home/visit/visit-2.jpg",
    "/images/home/visit/visit-3.jpg",
    "/images/home/visit/visit-4.jpg",
    "/images/home/visit/visit-5.jpg",
    "/images/home/visit/visit-6.jpg",
    "/images/home/visit/visit-7.jpg",
  ];

  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % images.length);
    }, 5000);

    return () => window.clearInterval(interval);
  }, [images.length]);

  return (
    <section className="relative isolate overflow-hidden bg-[#35101f] py-24 sm:py-32 lg:py-40">
      {/* Images de fond en fondu */}
      <div className="absolute inset-0 -z-10">
        {images.map((image, index) => (
          <div
            key={image}
            aria-hidden="true"
            className={`absolute inset-0 bg-cover bg-center transition-opacity duration-[1500ms] ease-in-out ${
              activeIndex === index ? "opacity-100" : "opacity-0"
            }`}
            style={{ backgroundImage: `url('${image}')` }}
          />
        ))}
      </div>

      {/* Voile bordeaux */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[#4b1027]/75"
      />

      {/* Dégradé de profondeur */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-black/15 via-transparent to-black/35"
      />

      <div className="container relative z-10">
        <div className="mx-auto max-w-4xl text-center">
          <span
            aria-hidden="true"
            className="mx-auto mb-8 block h-px w-16 bg-amber-200/80"
          />

          <p className="mb-5 text-xs font-normal uppercase tracking-[0.28em] text-amber-200 sm:text-sm">
            {t.visitTitle}
          </p>

          <h2 className="font-serif text-3xl font-normal leading-tight text-white sm:text-4xl md:text-5xl lg:text-6xl lg:leading-[1.15]">
            {t.visitTitle}
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-sm font-normal leading-7 text-white/80 sm:text-base sm:leading-8 lg:text-lg">
            {t.visitDescription}
          </p>

          <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <AnchorButton hash="cultes">
              <span className="inline-flex items-center gap-2">
                {t.consult}
                <ArrowRight size={17} strokeWidth={1.5} />
              </span>
            </AnchorButton>

            <AnchorButton hash="contact" variant="outline">
              {t.contact}
            </AnchorButton>
          </div>
        </div>
      </div>

      {/* Pagination du carousel */}
      <div
        className="absolute bottom-7 left-1/2 z-10 flex -translate-x-1/2 items-center gap-2"
        aria-label="Images d'arrière-plan"
      >
        {images.map((image, index) => (
          <button
            key={image}
            type="button"
            aria-label={`Afficher l'image ${index + 1}`}
            aria-current={activeIndex === index ? "true" : undefined}
            onClick={() => setActiveIndex(index)}
            className={`h-1 rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#4b1027] ${
              activeIndex === index
                ? "w-8 bg-amber-200"
                : "w-3 bg-white/50 hover:bg-white/80"
            }`}
          />
        ))}
      </div>

      {/* Compteur */}
      <span className="absolute bottom-7 right-5 z-10 text-xs tabular-nums text-white/70 sm:right-8">
        {String(activeIndex + 1).padStart(2, "0")} / 05
      </span>
    </section>
  );
}
