import Image from "next/image";
import { ShieldCheck, ShoppingBag, Truck } from "lucide-react";
import { siteConfig } from "@/config/site";
import { buyHref, hasMercadoLivre, mercadoLivreUrl } from "@/lib/links";
import { Button } from "./Button";
import { WhatsAppIcon } from "./icons";

export function Purchase() {
  const { book, purchase, images } = siteConfig;

  return (
    <section id="comprar" className="bg-cream-100 px-6 py-20 sm:px-8 lg:py-24">
      <div className="reveal mx-auto grid max-w-5xl items-center gap-10 overflow-hidden rounded-[2rem] bg-cream-50 p-6 shadow-card sm:p-10 md:grid-cols-[auto_minmax(0,1fr)] md:gap-12">
        <Image
          src={images.bookCover}
          alt=""
          width={880}
          height={1150}
          sizes="200px"
          className="mx-auto h-auto w-40 rounded-2xl shadow-card sm:w-48"
        />

        <div>
          <p className="text-xs uppercase tracking-[0.28em] text-ink">Garanta o seu</p>
          <h2 className="mt-3 font-display text-3xl font-semibold leading-tight text-brown-800 sm:text-4xl">
            {book.title}
          </h2>
          <p className="mt-2 text-sm text-ink">
            {book.publisher} · {book.year} · {book.pages} páginas
          </p>
          <p className="mt-5 font-display text-4xl font-bold text-brown-800">{book.price}</p>

          {hasMercadoLivre ? (
            <ul className="mt-5 grid gap-2 text-sm text-ink">
              <li className="flex items-center gap-2.5">
                <ShieldCheck className="h-4 w-4 shrink-0 text-terracotta-500" aria-hidden="true" />
                Compra, pagamento e entrega pelo Mercado Livre
              </li>
              <li className="flex items-center gap-2.5">
                <Truck className="h-4 w-4 shrink-0 text-terracotta-500" aria-hidden="true" />
                Frete e prazo calculados no anúncio para o seu CEP
              </li>
            </ul>
          ) : (
            <p className="mt-5 max-w-lg text-sm leading-relaxed text-ink">
              O anúncio oficial no Mercado Livre está sendo finalizado. Enquanto isso, garanta o seu
              exemplar diretamente com a Erika pelo WhatsApp.
            </p>
          )}

          <div className="mt-7 flex flex-wrap gap-3">
            <Button
              href={buyHref}
              icon={
                hasMercadoLivre ? (
                  <ShoppingBag className="h-[1.05rem] w-[1.05rem]" aria-hidden="true" />
                ) : (
                  <WhatsAppIcon className="h-[1.1rem] w-[1.1rem]" />
                )
              }
              className="uppercase tracking-[0.12em]"
            >
              {purchase.primaryCta}
            </Button>
            {hasMercadoLivre && (
              <Button href={mercadoLivreUrl} variant="outline" arrow className="uppercase tracking-[0.08em]">
                {purchase.mercadoLivreCta}
              </Button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
