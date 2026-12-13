import { siteConfig } from "@/config/site";

export function whatsappLink(message: string = siteConfig.contact.whatsappMessage) {
  return `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const instagramUrl = `https://www.instagram.com/${siteConfig.contact.instagramHandle}/`;

/** Link do anúncio no Mercado Livre (vazio enquanto o anúncio não estiver publicado). */
export const mercadoLivreUrl = siteConfig.purchase.mercadoLivreUrl.trim();
export const hasMercadoLivre = /^https:\/\/([a-z0-9-]+\.)*mercadoli(vre|bre)\.com(\.br)?\//i.test(
  mercadoLivreUrl,
);

/** Destino do botão principal "Compre seu exemplar". */
export const buyHref = hasMercadoLivre
  ? mercadoLivreUrl
  : whatsappLink(siteConfig.contact.whatsappBookMessage);

/** Mantido por compatibilidade com componentes antigos. */
export const bookHref = buyHref;
