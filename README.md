# Site Erika Gomes — Neuropsicopedagoga e Escritora

Next.js (App Router) + TypeScript + Tailwind CSS + Lucide React. Site estático, sem banco de dados e sem backend.
Publicado na Cloudflare Workers via OpenNext.

## Rodar localmente
Requer Node.js 18.18 ou superior.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # testa a versão de produção
npm run preview  # testa a versão Cloudflare localmente
```

## Seções da página
Início (com destaque do livro) · O livro · O capítulo de Erika · Sobre · Propósito · Galeria · Atuação · Comprar · Contato.

## Onde editar tudo
- **Textos, WhatsApp, Instagram, dados do livro, preço, galerias:** `src/config/site.ts`
- **Link do anúncio no Mercado Livre:** `src/config/site.ts` → `purchase.mercadoLivreUrl`
  - Vazio: "Compre seu exemplar" abre o WhatsApp da Erika e o botão do Mercado Livre fica oculto.
  - Preenchido com o link completo do anúncio: os botões de compra passam a abrir o Mercado Livre.
- **Imagens:** pasta `public/images/` (leia `public/images/LEIA-ME.txt`)
- **Cores e fontes:** `tailwind.config.ts` (paleta azul/lilás da capa do livro), `src/app/globals.css` e `src/app/layout.tsx`

## Mercado Livre
O kit completo do anúncio (título, descrição, ficha técnica, fotos, tarifas, envio e passos da conta) está em
`docs/mercado-livre/ANUNCIO.md`.

## Publicar no Cloudflare Workers (OpenNext)
Em Workers Builds (conectado ao GitHub, branch `main`), use:
- **Build command:** `npx opennextjs-cloudflare build`
- **Deploy command:** `npx opennextjs-cloudflare deploy`

O nome em `wrangler.jsonc` (`name` e `services[].service`) deve ser igual ao nome do Worker no painel da Cloudflare.
Cada push na `main` republica o site automaticamente.

Opcional: defina a variável `NEXT_PUBLIC_SITE_URL` com o endereço final do site para o link de compartilhamento (Open Graph) ficar correto.
