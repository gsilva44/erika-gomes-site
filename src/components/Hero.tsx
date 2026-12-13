import Image from "next/image";
import type { CSSProperties } from "react";
import { ShoppingBag } from "lucide-react";
import { siteConfig } from "@/config/site";
import { buyHref } from "@/lib/links";
import { resolveImage } from "@/lib/images";
import { Branch } from "./Botanical";
import { Button } from "./Button";
import { PhotoPlaceholder } from "./PhotoPlaceholder";

const step = (i: number) => ({ "--i": i }) as CSSProperties;

export function Hero() {
  const { hero, images, book, purchase } = siteConfig;
  const photo = resolveImage(images.heroPortrait);

  return (
    <section id="inicio" className="relative overflow-hidden bg-book">
      <Branch className="absolute -left-8 top-4 hidden h-72 w-28 -rotate-[14deg] text-sand-300/80 sm:block" />

      <div className="mx-auto grid max-w-7xl items-center lg:min-h-[680px] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
        <div className="relative z-10 px-6 pb-6 pt-12 sm:px-12 lg:py-20 lg:pl-20 lg:pr-0">
          <p className="enter text-sm uppercase tracking-[0.3em] text-ink" style={step(0)}>
            {hero.eyebrow}
          </p>
          <h1 className="enter mt-4 font-display text-[clamp(4rem,9vw,7rem)] font-bold uppercase leading-[0.88] tracking-tight text-brown-800" style={step(1)}>
            <span className="block">{hero.firstName}</span>
            <span className="block">{hero.lastName}</span>
          </h1>
          <p className="enter mt-3 font-script text-4xl text-brown-700 sm:text-5xl" style={step(2)}>
            {hero.tagline}
          </p>
          <p className="enter mt-6 max-w-md text-base leading-relaxed text-ink" style={step(3)}>
            {hero.description}
          </p>

          {/* Destaque do livro */}
          <div
            className="enter mt-8 flex max-w-lg items-center gap-4 rounded-3xl bg-cream-50/90 p-4 shadow-card ring-1 ring-sand-300/60 backdrop-blur sm:gap-5 sm:p-5"
            style={step(4)}
          >
            <a href="#livro" className="shrink-0" aria-label={`Conheça o livro ${book.title}`}>
              <Image
                src={images.bookCover}
                alt=""
                width={880}
                height={1150}
                sizes="96px"
                className="h-auto w-20 rounded-lg shadow-soft sm:w-24"
              />
            </a>
            <div className="min-w-0">
              <p className="text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-terracotta-500">
                {hero.bookBadge}
              </p>
              <p className="mt-1 font-display text-lg font-semibold leading-snug text-brown-800 sm:text-xl">
                {book.title}
              </p>
              <p className="mt-0.5 text-xs text-ink">
                {book.publisher} · {book.year}
              </p>
              <Button
                href={buyHref}
                icon={<ShoppingBag className="h-4 w-4" aria-hidden="true" />}
                className="mt-3 !px-5 !py-2.5 text-xs uppercase tracking-[0.12em]"
              >
                {purchase.primaryCta}
              </Button>
            </div>
          </div>

          <div className="enter mt-5" style={step(5)}>
            <Button href={hero.secondaryHref} variant="outline" arrow>
              {hero.secondaryCta}
            </Button>
          </div>
        </div>

        <div className="enter relative h-[440px] sm:h-[560px] lg:h-full lg:min-h-[680px]" style={step(2)}>
          {photo ? (
            <Image
              src={photo}
              alt={`Retrato de ${siteConfig.name}, ${siteConfig.roleFull}, segurando um modelo de cérebro`}
              fill
              priority
              sizes="(min-width: 1024px) 52vw, 100vw"
              className="photo-fade object-cover object-[42%_15%]"
            />
          ) : (
            <div className="flex h-full items-center justify-center p-8 lg:pl-24">
              <PhotoPlaceholder kind="portrait" file={images.heroPortrait} className="h-full max-h-[480px] w-full max-w-md rounded-[2rem]" />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
