/**
 * VÉRTICE — arquivo central de configuração.
 *
 * Tudo o que precisa ser personalizado para um cliente real está aqui:
 * marca, profissional, contatos, modalidades, objetivos, metodologia,
 * formatos de atendimento, FAQ e depoimentos.
 *
 * Campos vazios ("") ou listas vazias ([]) são tratados pela interface:
 * nada é exibido como se fosse real enquanto não for preenchido.
 */

export type ImageAsset = { src: string; alt: string; position?: string };

export const brand = {
  name: "VÉRTICE",
  tagline: "Performance Training",
  /** Projeto conceitual — exibe avisos de demonstração quando true. */
  isDemo: true,
  siteUrl: "https://vertice-performance.vercel.app",
  description:
    "Treinamento personalizado para quem busca força, condicionamento, composição corporal e performance — com planejamento individual e acompanhamento de verdade.",
};

export const trainer = {
  firstName: "Rafael",
  lastName: "Monteiro",
  role: "Personal Trainer",
  /** Ex.: "CREF 000000-G/SP". Deixe vazio até confirmar com o profissional. */
  registry: "",
  /** Formações e certificações reais. Lista vazia = bloco reservado. */
  credentials: [] as string[],
  photo: {
    src: "/images/trainer-kettlebell.jpg",
    alt: "Imagem ilustrativa: personal trainer agachado ao lado de um kettlebell em academia escura",
    position: "50% 45%",
  } satisfies ImageAsset,
  intro:
    "Treinador que une estratégia, acompanhamento individualizado e movimento para ajudar cada aluno a desenvolver suas capacidades físicas — com clareza sobre o porquê de cada exercício.",
  philosophy: [
    {
      title: "Estratégia antes da intensidade",
      text: "Intensidade sem direção é só cansaço. Cada sessão parte de um objetivo claro.",
    },
    {
      title: "Execução é inegociável",
      text: "Técnica bem construída é o que sustenta a evolução a longo prazo.",
    },
    {
      title: "O plano se adapta a você",
      text: "Rotina, histórico e preferências fazem parte do planejamento — não o contrário.",
    },
  ],
};

export const contact = {
  /**
   * Número no formato internacional, apenas dígitos (ex.: "5511999999999").
   * Enquanto vazio, os CTAs abrem um modal informando que o projeto é demonstrativo.
   */
  whatsapp: "",
  whatsappMessage: "Olá! Vim pelo site e gostaria de agendar uma avaliação.",
  instagram: "", // ex.: "https://instagram.com/usuario"
  instagramHandle: "", // ex.: "@usuario"
  email: "", // ex.: "contato@dominio.com"
  location: "", // ex.: "São Paulo — SP"
  businessInfo: "", // ex.: razão social / CNPJ, se aplicável
};

export const navigation = [
  { label: "Método", href: "#metodo" },
  { label: "Sobre", href: "#sobre" },
  { label: "Modalidades", href: "#modalidades" },
  { label: "Objetivos", href: "#objetivos" },
  { label: "Formatos", href: "#formatos" },
  { label: "FAQ", href: "#faq" },
];

export const hero = {
  eyebrow: "Performance Training",
  headline: ["SUPERE", "SEUS", "LIMITES."],
  subheadline:
    "Treinamento inteligente, acompanhamento individualizado e evolução construída a cada conquista.",
  primaryCta: "Comece sua evolução",
  secondaryCta: { label: "Conheça o método", href: "#metodo" },
  image: {
    src: "/images/hero-barbell.jpg",
    alt: "Atleta em posição de levantamento terra segurando uma barra em academia escura",
    position: "50% 70%",
  } satisfies ImageAsset,
  disciplines: ["Força", "Condicionamento", "Composição", "Performance"],
};

export const manifesto = {
  lead: ["RESULTADO", "NÃO É SORTE."],
  highlight: "PROCESSO.",
  support: "Cada treino tem um propósito. Cada evolução começa com um plano construído para você.",
};

export const modalities = [
  {
    id: "hipertrofia",
    number: "01",
    title: "Hipertrofia",
    text: "Treinamento individualizado com foco no desenvolvimento de força e massa muscular.",
    tags: ["Força", "Massa muscular", "Progressão de carga"],
    image: {
      src: "/images/mod-hipertrofia.jpg",
      alt: "Homem realizando agachamento livre com barra em academia escura",
      position: "50% 40%",
    },
  },
  {
    id: "condicionamento",
    number: "02",
    title: "Condicionamento físico",
    text: "Estratégias de treinamento para melhorar resistência e capacidade física.",
    tags: ["Resistência", "Capacidade aeróbia", "Potência"],
    image: {
      src: "/images/mod-condicionamento.jpg",
      alt: "Homem treinando com cordas navais em academia escura",
      position: "50% 45%",
    },
  },
  {
    id: "composicao",
    number: "03",
    title: "Emagrecimento e composição corporal",
    text: "Treinamento estruturado conforme os objetivos e as necessidades individuais.",
    tags: ["Gasto energético", "Força", "Constância"],
    image: {
      src: "/images/mod-composicao.jpg",
      alt: "Homem realizando balanço com kettlebell em academia escura",
      position: "50% 40%",
    },
  },
  {
    id: "performance",
    number: "04",
    title: "Performance esportiva",
    text: "Preparação física orientada às demandas específicas de cada modalidade.",
    tags: ["Velocidade", "Potência", "Prevenção"],
    image: {
      src: "/images/mod-performance.jpg",
      alt: "Homem em arrancada lateral entre cones em academia escura",
      position: "50% 45%",
    },
  },
] as const;

export const goals = [
  {
    id: "massa",
    label: "Ganhar massa muscular",
    short: "Massa muscular",
    title: ["CONSTRUA", "FORÇA REAL."],
    text: "O acompanhamento parte da sua experiência e da sua rotina para organizar estímulos, técnica e progressão de forma consistente.",
    focus: ["Técnica de execução", "Progressão planejada", "Rotina sustentável"],
    cta: "Quero ganhar massa",
    image: {
      src: "/images/goal-massa.jpg",
      alt: "Homem posicionado para levantamento terra com barra carregada",
      position: "50% 50%",
    },
  },
  {
    id: "condicionamento",
    label: "Melhorar condicionamento",
    short: "Condicionamento",
    title: ["MAIS FÔLEGO.", "MAIS ENERGIA."],
    text: "Treinos estruturados para desenvolver sua capacidade física de forma gradual, respeitando o seu ponto de partida.",
    focus: ["Capacidade aeróbia", "Resistência", "Recuperação"],
    cta: "Quero mais condicionamento",
    image: {
      src: "/images/goal-condicionamento.jpg",
      alt: "Homem pedalando com intensidade em uma air bike",
      position: "50% 50%",
    },
  },
  {
    id: "composicao",
    label: "Reduzir gordura corporal",
    short: "Composição corporal",
    title: ["TREINO COM", "DIREÇÃO."],
    text: "Planejamento de treino pensado para o seu objetivo de composição corporal, construído em conjunto e ajustado ao longo do processo.",
    focus: ["Força como base", "Constância", "Ajustes contínuos"],
    cta: "Quero começar meu processo",
    image: {
      src: "/images/goal-gordura.jpg",
      alt: "Homem realizando exercício com kettlebells em academia escura",
      position: "50% 50%",
    },
  },
  {
    id: "performance",
    label: "Melhorar performance esportiva",
    short: "Performance",
    title: ["PREPARADO PARA", "COMPETIR."],
    text: "Preparação física alinhada às exigências do seu esporte, integrando força, velocidade e capacidade de repetir esforços.",
    focus: ["Demandas do esporte", "Potência e velocidade", "Calendário de treinos"],
    cta: "Quero mais performance",
    image: {
      src: "/images/goal-performance.jpg",
      alt: "Homem em corrida explosiva levantando poeira do piso da academia",
      position: "50% 50%",
    },
  },
] as const;

export const method = [
  {
    number: "01",
    title: "Avaliação inicial",
    text: "Uma conversa sobre histórico, rotina e objetivos, seguida da observação de movimentos para entender o seu ponto de partida.",
    detail: "Histórico · Rotina · Movimento",
    image: {
      src: "/images/step-avaliacao.jpg",
      alt: "Personal trainer com tablet observando e orientando o agachamento de uma aluna",
      position: "50% 50%",
    },
  },
  {
    number: "02",
    title: "Planejamento individualizado",
    text: "Com base na avaliação, o treino é estruturado para o seu objetivo, sua disponibilidade e o seu nível atual.",
    detail: "Objetivo · Estrutura · Prioridades",
    image: {
      src: "/images/step-planejamento.jpg",
      alt: "Personal trainer anotando o planejamento em um tablet enquanto conversa com a aluna",
      position: "50% 50%",
    },
  },
  {
    number: "03",
    title: "Execução e acompanhamento",
    text: "Durante os treinos, a atenção está na técnica, na intensidade adequada e em como você responde a cada estímulo.",
    detail: "Técnica · Intensidade · Feedback",
    image: {
      src: "/images/step-execucao.jpg",
      alt: "Personal trainer acompanhando de perto o agachamento com barra de uma aluna",
      position: "50% 50%",
    },
  },
  {
    number: "04",
    title: "Ajustes e evolução",
    text: "O progresso é acompanhado e o planejamento é revisado para que o treino continue fazendo sentido para você.",
    detail: "Revisão · Progressão · Continuidade",
    image: {
      src: "/images/step-evolucao.jpg",
      alt: "Personal trainer e aluna revisando juntos o progresso em um tablet",
      position: "50% 50%",
    },
  },
] as const;

export const movement = {
  words: ["FORÇA.", "FOCO.", "MOVIMENTO.", "EVOLUÇÃO."],
  frames: [
    { src: "/images/hero-mobile-pullup.jpg", alt: "Homem realizando barra fixa em academia escura", position: "50% 30%" },
    { src: "/images/move-sprint.jpg", alt: "Homem em corrida intensa sobre o piso da academia", position: "50% 40%" },
    { src: "/images/move-deadlift.jpg", alt: "Detalhe de mãos e pés no início de um levantamento terra", position: "50% 50%" },
    { src: "/images/move-heavybag.jpg", alt: "Homem golpeando um saco de pancada com impacto visível", position: "50% 50%" },
    { src: "/images/move-run-blur.jpg", alt: "Homem em movimento com rastro de velocidade", position: "50% 40%" },
    { src: "/images/move-getup.jpg", alt: "Homem realizando levantamento turco com kettlebell", position: "50% 40%" },
  ] satisfies ImageAsset[],
};

export const formats = [
  {
    id: "presencial",
    enabled: true,
    label: "Modo 01",
    title: "Personal presencial",
    text: "Treinos acompanhados presencialmente, com orientação e atenção à execução dos exercícios.",
    points: ["Correção técnica em tempo real", "Ajuste de carga e intensidade na sessão", "Local e horários a combinar"],
    cta: "Quero o presencial",
    image: {
      src: "/images/format-presencial.jpg",
      alt: "Personal trainer corrigindo de perto a postura de um aluno no levantamento terra",
      position: "62% 55%",
    },
  },
  {
    id: "online",
    enabled: true,
    label: "Modo 02",
    title: "Consultoria online",
    text: "Orientação e acompanhamento remoto, conforme a metodologia e disponibilidade do profissional.",
    points: ["Planejamento individual a distância", "Acompanhamento conforme combinado", "Para treinar onde você estiver"],
    cta: "Quero o online",
    image: {
      src: "/images/format-online.jpg",
      alt: "Aluna treinando sozinha em casa e conferindo o plano de treino no celular",
      position: "40% 45%",
    },
  },
];

export const pillars = [
  {
    number: "01",
    title: ["TREINO COM", "PROPÓSITO"],
    text: "Planejamento direcionado às necessidades e aos objetivos individuais.",
  },
  {
    number: "02",
    title: ["ACOMPANHAMENTO", "DE VERDADE"],
    text: "Orientação e ajustes durante o processo.",
  },
  {
    number: "03",
    title: ["EVOLUÇÃO", "CONTÍNUA"],
    text: "Acompanhamento do progresso e adaptação do treinamento.",
  },
];

/**
 * Depoimentos REAIS e AUTORIZADOS. Enquanto a lista estiver vazia,
 * a seção mostra a estrutura identificada como exemplo — nunca conteúdo inventado.
 */
export const testimonials: { name: string; context: string; quote: string }[] = [];

export const experience = [
  { title: "Você sabe o porquê de cada treino", text: "O planejamento é explicado, não apenas entregue." },
  { title: "Há alguém atento à sua execução", text: "Técnica observada e corrigida ao longo do processo." },
  { title: "O plano muda quando você muda", text: "Rotina, resposta ao treino e objetivos orientam os ajustes." },
];

export const faq = [
  {
    q: "Como funciona a primeira avaliação?",
    a: "É o ponto de partida do acompanhamento: uma conversa sobre histórico, rotina e objetivos, seguida da observação de alguns movimentos. O formato exato e o que é avaliado são definidos pelo profissional.",
  },
  {
    q: "Preciso ter experiência com academia?",
    a: "Não. O planejamento considera o seu nível atual, e a introdução aos exercícios acontece de forma gradual, com atenção à técnica.",
  },
  {
    q: "O treinamento é individualizado?",
    a: "Sim. O treino é estruturado a partir da avaliação inicial e revisado ao longo do acompanhamento, conforme sua evolução e sua rotina.",
  },
  {
    q: "Existe acompanhamento online?",
    a: "A proposta prevê consultoria online além do formato presencial. Disponibilidade, dinâmica e frequência de contato são definidas diretamente com o profissional.",
  },
  {
    q: "Como funciona o agendamento?",
    a: "O primeiro contato é feito pelos canais informados no site. A partir dele, são combinados data, formato e próximos passos da avaliação.",
  },
  {
    q: "Posso iniciar mesmo sendo iniciante?",
    a: "Pode. Começar do zero é comum e faz parte do processo — o plano é construído para o seu ponto de partida, não para um padrão.",
  },
];

export const finalCta = {
  headline: ["SUA EVOLUÇÃO", "COMEÇA AGORA."],
  text: "O primeiro passo é decidir começar. O próximo é construir um caminho que faça sentido para você.",
  cta: "Agendar minha avaliação",
  image: {
    src: "/images/cta-gym.jpg",
    alt: "Academia escura com feixe de luz e um homem agachado ao centro, ao lado de um kettlebell",
    position: "50% 50%",
  } satisfies ImageAsset,
};

export const credits = {
  designer: "Bernardo Pires",
  designerUrl: "https://www.bernardopiresdev.com.br/",
  photos: "Imagens: geradas por IA e Unsplash (Unsplash License)",
};
