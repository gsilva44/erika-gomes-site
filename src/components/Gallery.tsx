import Image from "next/image";
import { siteConfig } from "@/config/site";

type Photo = (typeof siteConfig.gallery.author)[number];

function PhotoGrid({ photos, tall }: { photos: Photo[]; tall?: boolean }) {
  return (
    <ul className="mt-8 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
      {photos.map((p) => (
        <li key={p.src} className="reveal">
          <figure className="group h-full overflow-hidden rounded-3xl bg-cream-50 shadow-card">
            <div className={`relative overflow-hidden bg-sand-200 ${tall ? "aspect-[3/4]" : "aspect-[4/5]"}`}>
              <Image
                src={p.src}
                alt={p.alt}
                fill
                sizes="(min-width: 1024px) 270px, 45vw"
                style={{ objectPosition: p.position }}
                className="object-cover transition duration-500 group-hover:scale-[1.03]"
              />
            </div>
            <figcaption className="px-4 py-3 text-xs leading-snug text-ink sm:text-sm">{p.caption}</figcaption>
          </figure>
        </li>
      ))}
    </ul>
  );
}

export function Gallery() {
  const { gallery } = siteConfig;
  return (
    <section id="galeria" className="bg-sand-100 px-6 py-20 sm:px-8 lg:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="reveal text-center">
          <p className="text-xs uppercase tracking-[0.28em] text-ink">Galeria</p>
          <h2 className="mt-3 font-display text-3xl font-semibold text-brown-800 sm:text-4xl">
            Erika e o livro
          </h2>
        </div>

        <h3 className="mt-12 font-display text-xl font-semibold text-brown-800">A autora</h3>
        <PhotoGrid photos={gallery.author} tall />

        <h3 className="mt-14 font-display text-xl font-semibold text-brown-800">O livro</h3>
        <PhotoGrid photos={gallery.book} tall />
      </div>
    </section>
  );
}
