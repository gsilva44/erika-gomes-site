import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Book } from "@/components/Book";
import { Excerpt } from "@/components/Excerpt";
import { About } from "@/components/About";
import { Purpose } from "@/components/Purpose";
import { Gallery } from "@/components/Gallery";
import { Services } from "@/components/Services";
import { Purchase } from "@/components/Purchase";
import { ContactBanner } from "@/components/ContactBanner";
import { Footer } from "@/components/Footer";
import { siteConfig } from "@/config/site";
import { hasMercadoLivre, mercadoLivreUrl } from "@/lib/links";

/** Dados estruturados do livro (Google). Erika aparece como coautora/colaboradora. */
const bookJsonLd = {
  "@context": "https://schema.org",
  "@type": "Book",
  name: siteConfig.book.title,
  alternativeHeadline: siteConfig.book.subtitle,
  inLanguage: "pt-BR",
  numberOfPages: Number(siteConfig.book.pages),
  datePublished: siteConfig.book.year,
  image: siteConfig.images.bookCover,
  publisher: { "@type": "Organization", name: siteConfig.book.publisher },
  editor: siteConfig.book.coordination.split(" & ").map((name) => ({ "@type": "Person", name })),
  contributor: { "@type": "Person", name: siteConfig.fullName, jobTitle: siteConfig.roleFull },
  ...(hasMercadoLivre
    ? {
        offers: {
          "@type": "Offer",
          url: mercadoLivreUrl,
          price: "50.00",
          priceCurrency: "BRL",
          availability: "https://schema.org/InStock",
        },
      }
    : {}),
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(bookJsonLd) }}
      />
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-brown-700 focus:px-5 focus:py-2 focus:text-sm focus:text-cream-50"
      >
        Pular para o conteúdo
      </a>
      <Header />
      <main id="conteudo">
        <Hero />
        <Book />
        <Excerpt />
        <About />
        <Purpose />
        <Gallery />
        <Services />
        <Purchase />
        <ContactBanner />
      </main>
      <Footer />
    </>
  );
}
