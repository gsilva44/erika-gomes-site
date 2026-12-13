import { Quote } from "lucide-react";
import { siteConfig } from "@/config/site";

/** Tema do capítulo assinado por Erika (texto divulgado por ela). */
export function Excerpt() {
  const { book } = siteConfig;
  return (
    <section id="capitulo" className="bg-book-deep px-6 py-20 text-cream-50 sm:px-8 lg:py-24">
      <div className="reveal mx-auto max-w-4xl text-center">
        <p className="text-xs uppercase tracking-[0.28em] text-cream-50/80">O capítulo de Erika</p>
        <Quote className="mx-auto mt-6 h-10 w-10 text-terracotta-300" strokeWidth={1.2} aria-hidden="true" />
        <blockquote className="mt-4">
          <p className="font-display text-2xl font-medium leading-snug sm:text-4xl">
            {book.chapterQuestion}
          </p>
        </blockquote>
        <p className="mx-auto mt-6 max-w-2xl text-sm leading-relaxed text-cream-50/85 sm:text-base">
          No capítulo que assina, Erika convida pais e educadores a refletir sobre o lugar das telas na
          rotina das crianças e sobre como o desenvolvimento acontece nessa fase da vida.
        </p>
      </div>
    </section>
  );
}
