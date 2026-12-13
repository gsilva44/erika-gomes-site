/**
 * ARQUIVO ÚNICO DE CONFIGURAÇÃO
 * Edite aqui textos, telefone, Instagram, links e nomes de imagens.
 */

export const siteConfig = {
  /** Endereço final do site (também pode ser definido em NEXT_PUBLIC_SITE_URL). */
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3000"),

  name: "Erika Gomes",
  fullName: "Erika Gomes da Silva",
  role: "Neuropsicopedagoga",
  roleFull: "Neuropsicopedagoga e Escritora",

  seo: {
    title: "Erika Gomes | Neuropsicopedagoga e coautora de Cérebro, Comportamento & Emoção",
    description:
      "Neuropsicopedagoga e escritora. Coautora do livro Cérebro, Comportamento & Emoção (Editora Voe, 2026). Avaliação, intervenção e orientação que unem ciência e acolhimento.",
  },

  contact: {
    /** Somente números, com código do país e DDD. Ex.: 5511983416992 */
    whatsappNumber: "5511983416992",
    phoneDisplay: "(11) 98341-6992",
    /** Mensagem que aparece pronta ao abrir o WhatsApp. */
    whatsappMessage:
      "Olá, Erika! Vim pelo seu site e gostaria de conversar sobre um atendimento.",
    whatsappBookMessage:
      "Olá, Erika! Vim pelo seu site e quero comprar um exemplar do livro Cérebro, Comportamento & Emoção.",
    /** Sem o @ */
    instagramHandle: "erika_neuropsicopedagogaa",
    region: "Campo Limpo e Vila Andrade",
  },

  nav: [
    { label: "Início", href: "#inicio" },
    { label: "O livro", href: "#livro" },
    { label: "Sobre", href: "#sobre" },
    { label: "Galeria", href: "#galeria" },
    { label: "Atuação", href: "#atuacao" },
    { label: "Comprar", href: "#comprar" },
    { label: "Contato", href: "#contato" },
  ],

  hero: {
    eyebrow: "Prazer, eu sou a",
    firstName: "Erika",
    lastName: "Gomes",
    tagline: "Neuropsicopedagoga e Escritora",
    description:
      "Acredito no potencial de cada cérebro e no poder de um olhar sensível, científico e individualizado para transformar histórias.",
    bookBadge: "Coautora do livro",
    secondaryCta: "Conheça o livro",
    secondaryHref: "#livro",
  },

  about: {
    eyebrow: "Sobre mim",
    title: "Mais que uma profissão, um propósito de vida.",
    text: "Sou Erika Gomes, pedagoga, psicopedagoga e neuropsicopedagoga. Atuo com avaliação, intervenção e orientação, unindo ciência e acolhimento para promover o desenvolvimento humano de forma única e respeitosa.",
  },

  services: {
    eyebrow: "Minha atuação",
    title: "Conhecimento que acolhe e desenvolve.",
    items: [
      {
        icon: "brain",
        title: "Neuropsicopedagogia",
        description:
          "Avaliação e intervenção para compreender o cérebro, o comportamento e a aprendizagem.",
      },
      {
        icon: "pencil",
        title: "Psicopedagogia",
        description:
          "Estratégias personalizadas para superar dificuldades e potencializar aprendizagens.",
      },
      {
        icon: "puzzle",
        title: "Desenvolvimento Infantil",
        description:
          "Apoio integral ao desenvolvimento cognitivo, emocional e comportamental da criança.",
      },
      {
        icon: "users",
        title: "Orientação às Famílias e Escolas",
        description:
          "Escuta, orientação e parcerias para um ambiente mais saudável e acolhedor para aprender.",
      },
      {
        icon: "brain",
        title: "Neurociência do Desenvolvimento e ABA",
        description:
          "Atualmente cursando Neurociência do Desenvolvimento e Análise do Comportamento Aplicada (ABA), ampliando conhecimentos sobre o desenvolvimento humano, a aprendizagem e o comportamento.",
      },
    ],
  },

  /**
   * DADOS DO LIVRO
   * Fonte: capa do livro e informações da Erika. Erika é coautora (assina um
   * capítulo); a obra é coletiva, com coordenação de Juliana Ferraz e Regina Tolentino.
   */
  book: {
    eyebrow: "O livro",
    title: "Cérebro, Comportamento & Emoção",
    subtitle: "Estratégias comprovadas para pais conscientes",
    coordination: "Juliana Ferraz & Regina Tolentino",
    publisher: "Editora Voe",
    year: "2026",
    pages: "160",
    price: "R$ 50,00",
    description:
      "Uma obra coletiva que reúne psicólogas, pedagogas e psicopedagogas para ajudar pais, educadores e profissionais a compreender o que está por trás do comportamento das crianças e dos adolescentes.",
    descriptionMore:
      "Em linguagem acessível, os capítulos aproximam conhecimentos sobre o cérebro, as emoções e a aprendizagem do dia a dia das famílias — um convite para trocar julgamentos por compreensão e reações por mais consciência.",
    participation:
      "Erika Gomes é uma das autoras da obra e assina um capítulo do livro.",
    highlights: [
      "Desenvolvimento infantil explicado de forma acessível",
      "Emoções, comportamento e aprendizagem no dia a dia",
      "Reflexões práticas para pais, educadores e profissionais",
    ],
    /** Tema do capítulo de Erika (divulgado por ela como trecho do seu capítulo). */
    chapterQuestion:
      "O que acontece no cérebro da criança quando as telas ocupam espaço demais na infância?",
  },

  /**
   * COMPRA
   * Cole aqui o link DEFINITIVO do anúncio da Erika no Mercado Livre assim que ele
   * estiver publicado (ex.: https://produto.mercadolivre.com.br/MLB-XXXXXXXXXX).
   * Enquanto estiver vazio, "Compre seu exemplar" abre o WhatsApp da Erika e o
   * botão do Mercado Livre não aparece (nenhum link provisório é exibido).
   */
  purchase: {
    mercadoLivreUrl: "",
    primaryCta: "Compre seu exemplar",
    mercadoLivreCta: "Comprar pelo Mercado Livre",
  },

  cta: {
    title: "Vamos conversar sobre como posso ajudar?",
    text: "Estou aqui para acolher, orientar e caminhar com você nessa jornada.",
    button: "Falar no WhatsApp",
  },

  footer: {
    specialties: [
      "Neuropsicopedagogia",
      "Psicopedagogia",
      "Escritora",
      "Desenvolvimento Infantil",
    ],
  },

  /** Imagens ficam em /public/images. */
  images: {
    heroPortrait: "/images/primeirafoto.webp",
    aboutPortrait: "/images/segundafoto.webp",
    bookCover: "/images/livro-capa.webp",
    bookCoverAlt:
      "Capa do livro Cérebro, Comportamento & Emoção — Estratégias comprovadas para pais conscientes, Editora Voe",
  },

  /** Galerias (fotos reais enviadas pela Erika). width/height = tamanho real do arquivo. */
  gallery: {
    author: [
      {
        src: "/images/erika-evento-livro.webp",
        position: "50% 38%",
        width: 720,
        height: 1530,
        alt: "Erika Gomes sentada em uma poltrona de vime segurando o livro Cérebro, Comportamento & Emoção durante um evento",
        caption: "Com o livro em evento profissional",
      },
      {
        src: "/images/erika-arte-livro.webp",
        position: "50% 0%",
        width: 944,
        height: 1136,
        alt: "Arte de divulgação com Erika Gomes ao lado da capa do livro e o logotipo da Editora Voe",
        caption: "Escritora Erika Gomes — Editora Voe",
      },
      {
        src: "/images/primeirafoto.webp",
        position: "50% 20%",
        width: 682,
        height: 1024,
        alt: "Erika Gomes sorrindo e segurando um modelo de cérebro, cercada de livros e brinquedos pedagógicos",
        caption: "Neuropsicopedagogia na prática",
      },
      {
        src: "/images/segundafoto.webp",
        position: "50% 30%",
        width: 820,
        height: 1024,
        alt: "Erika Gomes sentada entre letras coloridas, livros e lápis de cera gigantes",
        caption: "Aprender com afeto",
      },
    ],
    book: [
      {
        src: "/images/livro-capa.webp",
        position: "50% 50%",
        width: 880,
        height: 1150,
        alt: "Capa do livro Cérebro, Comportamento & Emoção",
        caption: "A capa",
      },
      {
        src: "/images/livro-lancamento.webp",
        position: "50% 78%",
        width: 900,
        height: 1581,
        alt: "Exemplar do livro exposto em um suporte durante o lançamento, com o banner do evento ao fundo",
        caption: "No lançamento do livro",
      },
      {
        src: "/images/livro-exemplar-laco.webp",
        position: "50% 40%",
        width: 1000,
        height: 1223,
        alt: "Exemplar do livro com laço azul, ao lado de uma carta da Editora Voe",
        caption: "O exemplar da autora, com a carta da Editora Voe",
      },
      {
        src: "/images/livro-pagina-autora.webp",
        position: "50% 50%",
        width: 560,
        height: 560,
        alt: "Página interna do livro com o retrato de Erika Gomes na apresentação das autoras",
        caption: "A página da Erika dentro do livro",
      },
    ],
  },
};

export type SiteConfig = typeof siteConfig;
