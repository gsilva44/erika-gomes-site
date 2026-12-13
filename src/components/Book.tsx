import Image from "next/image";
import { Check, ShoppingBag } from "lucide-react";
import { siteConfig } from "@/config/site";
import { buyHref } from "@/lib/links";
import { Button } from "./Button";

export function Book() {
  const { book, images, purchase } = siteConfig;

  const details = [
    { label: "Coordenação", value: book.coordination },
    { label: "Editora", value: book.publisher },
    { label: "Publicação", value: book.year },
    { label: "Páginas", value: book.pages },
  ];

  return (
    <section id="livro" className="relative overflow-x-clip bg-cream-50 px-6 py-20 sm:px-8 lg:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
        <div className="relative flex justify-center">
          <div className="absolute inset-x-6 bottom-0 top-10 -z-0 rounded-[2.5rem] bg-book" aria-hidden="true" />
          <Image
            src={images.bookCover}
            alt={images.bookCoverAlt}
            width={880}
            height={1150}
            sizes="(min-width: 1024px) 380px, 75vw"
            className="relative h-auto w-64 rounded-[1.75rem] shadow-card sm:w-80 lg:w-[22rem]"
          />
        </div>

        <div className="reveal">
          <p className="text-xs uppercase tracking-[0.28em] text-ink">{book.eyebrow}</p>
          <h2 className="mt-3 max-w-lg font-display text-3xl font-semibold leading-tight text-brown-800 sm:text-4xl lg:text-[2.7rem]">
            {book.title}
          </h2>
          <p className="mt-3 text-sm font-semibold uppercase tracking-[0.16em] text-terracotta-500">{book.subtitle}</p>

          <p className="mt-5 max-w-xl leading-relaxed text-ink">{book.description}</p>
          <p className="mt-3 max-w-xl leading-relaxed text-ink">{book.descriptionMore}</p>

          <p className="mt-5 max-w-xl rounded-2xl border-l-4 border-terracotta-500 bg-sand-100 px-5 py-4 text-sm leading-relaxed text-brown-800">
            {book.participation}
          </p>

          <ul className="mt-6 grid gap-2.5">
            {book.highlights.map((h) => (
              <li key={h} className="flex items-start gap-3 text-sm text-ink">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-terracotta-500" aria-hidden="true" />
                {h}
              </li>
            ))}
          </ul>

          <dl className="mt-7 grid max-w-xl grid-cols-2 gap-x-6 gap-y-4 border-t border-sand-300 pt-6 sm:grid-cols-4">
            {details.map((d) => (
              <div key={d.label} className={d.label === "Coordenação" ? "col-span-2 sm:col-span-4" : ""}>
                <dt className="text-[0.68rem] uppercase tracking-[0.2em] text-ink/75">{d.label}</dt>
                <dd className="mt-1 text-sm font-semibold text-brown-800">{d.value}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Button
              href={buyHref}
              icon={<ShoppingBag className="h-[1.05rem] w-[1.05rem]" aria-hidden="true" />}
              className="uppercase tracking-[0.12em]"
            >
              {purchase.primaryCta}
            </Button>
            <p className="font-display text-2xl font-semibold text-brown-800">{book.price}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
