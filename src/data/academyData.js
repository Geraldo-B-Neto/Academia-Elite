import { img } from '../assets';

const ADDRESS = 'Av. dos Bálsamos, 59 - 67 - Morada Nova, Patrocínio - MG, 38748-604';

/* Troque pelo número real (DDI + DDD + número, só dígitos). */
const WHATSAPP_NUMBER = '5534999999999';

/** Link de WhatsApp com mensagem pré-preenchida. */
export const whatsappLink = (message) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

export const links = {
  start: '#planos',
  contact: '#localizacao',
  schedule: whatsappLink('Olá! Quero agendar uma aula experimental na Academia Elite.'),
  whatsapp: whatsappLink('Olá! Gostaria de informações sobre os planos da Academia Elite.'),
};

export const brand = {
  name: 'Academia Elite',
  logo: img('brand/logo'),
  tagline: 'Treinos planejados com propósito para quem leva a evolução a sério.',
};

export const hero = {
  title: 'Transformamos treinos em evolução real',
  subtitle: 'Musculação, funcional, lutas, RPM e corrida para quem leva a própria evolução a sério.',
  primaryCta: { label: 'Comece agora', href: '#planos' },
  secondaryCta: { label: 'Aula Experimental', href: links.schedule },
  /*
   * VÍDEO DE FUNDO DA HERO:
   * Vídeos locais mobile e desktop colocados em /public/videos/.
   * Para usar Vimeo em vez disso, preencha vimeoId.
   */
  vimeoId: '', // deixe vazio para usar os vídeos locais
};

export const manifesto = [
  { text: 'Aqui, ninguém ' },
  { text: 'evolui', highlight: true },
  { text: ' sozinho. Vem ser ' },
  { text: 'ELITE', highlight: true },
];

export const modalities = [
  {
    id: 'musculacao',
    slug: 'musculacao',
    title: 'Musculação',
    headline: 'Força, hipertrofia e resultado com método.',
    description: 'Treinos planejados com propósito para ganhar força, hipertrofia e resistência sem improviso. Acompanhamento próximo do iniciante ao avançado para você evoluir com técnica e segurança.',
    longDescription: 'Na Academia Elite, a musculação vai além do simples levantar pesos. Cada treino é montado com estratégia e ciência, respeitando seu nível, seu objetivo e suas limitações. Nossos professores acompanham cada exercício, corrigem a execução e ajustam a carga para que sua progressão seja constante e segura.',
    benefits: ['Ganho de força e hipertrofia', 'Avaliação física e acompanhamento personalizado', 'Equipamentos modernos e conservados', 'Ambiente motivador e bem estruturado', 'Progressão segura do iniciante ao avançado'],
    image: img('modalities/musculacao'),
    imageAlt: 'Área de musculação equipada com pesos livres e máquinas da Academia Elite',
    cta: { label: 'Agendar aula experimental', href: links.schedule },
    responsibleIds: ['maicon', 'miller', 'michel', 'thiago'],
  },
  {
    id: 'rpm',
    slug: 'rpm',
    title: 'RPM / Spinning',
    headline: 'Alta intensidade, ritmo, superação e energia coletiva.',
    description: 'Pedalada indoor de alta intensidade ao ritmo da música para elevar seu condicionamento e queimar calorias. Energia coletiva e superação em cada subida, sprint e desafio.',
    longDescription: 'As aulas de RPM da Academia Elite combinam música, ritmo e esforço progressivo para transformar cada sessão em uma experiência única. Você pedalará em diferentes terrenos simulados — subidas, sprints e recuperações — com a energia da sala inteira ao seu lado.',
    benefits: ['Queima calórica intensa em pouco tempo', 'Melhora do condicionamento cardiovascular', 'Sem impacto nas articulações', 'Energia coletiva que potencializa a performance', 'Aulas com playlist motivacional selecionada'],
    image: img('modalities/rpm'),
    imageAlt: 'Aula imersiva de ciclismo indoor RPM na Academia Elite',
    cta: { label: 'Agendar aula experimental', href: links.schedule },
    responsibleIds: ['kenia', 'rafaela'],
  },
  {
    id: 'funcional',
    slug: 'funcional',
    title: 'Funcional',
    headline: 'Movimento real, performance completa e mais disposição.',
    description: 'Movimentos dinâmicos que desenvolvem agilidade, equilíbrio, força e resistência para o dia a dia. Aulas intensas e variadas para quem busca performance completa e mais disposição.',
    longDescription: 'O treinamento funcional da Academia Elite é baseado em movimentos naturais do corpo humano, aplicados de forma progressiva e estratégica. As aulas trabalham múltiplos grupos musculares ao mesmo tempo, melhoram a postura, aumentam a resistência e deixam seu corpo mais funcional para a vida diária.',
    benefits: ['Melhora da postura e mobilidade', 'Desenvolvimento de força funcional real', 'Variedade de exercícios — nunca monótono', 'Trabalha equilíbrio, agilidade e coordenação', 'Indicado para todos os perfis e idades'],
    image: img('modalities/funcional'),
    imageAlt: 'Circuito de treinamento funcional com kettlebells e agilidade',
    cta: { label: 'Agendar aula experimental', href: links.schedule },
    responsibleIds: ['kenia', 'rafaela', 'thiago'],
  },
  {
    id: 'lutas',
    slug: 'lutas',
    title: 'Lutas',
    headline: 'Disciplina, técnica e condicionamento físico de verdade.',
    description: 'Disciplina, foco e condicionamento físico em treinos que trabalham técnica, reflexo e autocontrole. Uma modalidade desafiadora para fortalecer o corpo, aliviar o estresse e superar limites.',
    longDescription: 'As aulas de lutas da Academia Elite reúnem técnicas do karatê, boxe e artes marciais em geral, combinando condicionamento físico intenso com fundamentos técnicos sólidos. Seja para competir, se defender ou simplesmente transformar o corpo e a mente, esta modalidade tem tudo que você precisa.',
    benefits: ['Condicionamento físico de alta intensidade', 'Desenvolvimento de disciplina e autocontrole', 'Aprenda técnicas reais de defesa pessoal', 'Alívio de estresse e melhora do foco', 'Instrutores certificados e experientes'],
    image: img('modalities/lutas'),
    imageAlt: 'Treino de boxe e artes marciais com luvas na Academia Elite',
    cta: { label: 'Agendar aula experimental', href: links.schedule },
    responsibleIds: ['sergio', 'marcus'],
  },
];

export const team = [
  {
    id: 'maicon',
    slug: 'maicon',
    name: 'Maicon',
    fullName: 'Maycon Marins da Silva',
    role: 'Head Coach',
    cref: 'CREF: 045414-G/MG',
    specialties: ['Musculação', 'Personal Training'],
    bio: 'Com 4 anos de dedicação e compromisso com a Academia Elite, Maycon é referência em aulas motivantes e treinos eficientes. Professor dinâmico, carismático e atencioso, cuida de cada aluno com dedicação e respeito.',
    traits: [
      { label: 'Professor Dinâmico', desc: 'Aulas motivantes e treinos eficientes!' },
      { label: 'Professor Carismático', desc: 'Energia positiva que contagia e inspira!' },
      { label: 'Professor Atencioso', desc: 'Cuida de cada aluno com dedicação e respeito!' },
    ],
    schedule: 'Segunda a Sexta — 08:00 às 11:00 (manhã)',
    yearsAtElite: '4 anos',
    profileCard: img('team-profiles/maicon'),
  },
  {
    id: 'kenia',
    slug: 'kenia',
    name: 'Kênia',
    fullName: 'Kênia Carla Rosa',
    role: 'Instrutora',
    specialties: ['Spinning', 'Funcional'],
    bio: 'Com 2 anos de dedicação e energia na Academia Elite, Kênia é professora de spinning e funcional. Sua energia contagiante, aulas divertidas e motivação constante fazem cada aluno ir além dos seus limites.',
    traits: [
      { label: 'Energia Contagiante', desc: 'Professora que transforma cada aula em experiência.' },
      { label: 'Aulas Divertidas', desc: 'Que fazem você ir além dos limites.' },
      { label: 'Motivadora', desc: 'Que acredita no seu potencial.' },
    ],
    schedule: null,
    yearsAtElite: '2 anos',
    profileCard: img('team-profiles/kenia'),
  },
  {
    id: 'thiago',
    slug: 'thiago',
    name: 'Thiago',
    fullName: 'Thiago Henrique Rosa',
    role: 'Treinador',
    specialties: ['Funcional', 'Futebol'],
    bio: 'Treinador desportivo de futebol com 1 ano e 6 meses na Academia Elite. Especialista em treinamento funcional e aulas personalizadas para qualquer público, Thiago acompanha cada aluno de perto com treinos seguros, inteligentes e eficientes.',
    traits: [
      { label: 'Treinamento Funcional', desc: 'Aulas variadas e progressivas.' },
      { label: 'Aulas Personalizadas', desc: 'Para qualquer público e perfil.' },
      { label: 'Treinos Seguros e Eficientes', desc: 'Acompanhamento individual de perto.' },
    ],
    schedule: 'Segunda a Sexta — 05:00 às 09:00 / 16:00 às 19:00',
    yearsAtElite: '1 ano e 6 meses',
    profileCard: img('team-profiles/thiago'),
  },
  {
    id: 'michel',
    slug: 'michel',
    name: 'Michel',
    fullName: 'Michel Mathias da Silva',
    role: 'Personal & Coach',
    cref: 'CREF: 051776-G/MG',
    specialties: ['Personal Training', 'Musculação'],
    bio: 'Com 6 meses na equipe Elite, Michel traz o foco em evolução com consistência e ajuste fino de execução. Busca sempre a melhor versão de cada aluno com comprometimento, dedicação e evolução diária.',
    traits: [
      { label: 'Evolução com Consistência', desc: 'Ajuste fino de execução em cada detalhe.' },
      { label: 'Potencial de Crescimento', desc: 'Busca sempre a melhor versão do aluno.' },
      { label: 'Comprometimento Total', desc: 'Dedicação e evolução diária na equipe.' },
    ],
    schedule: 'Segunda a Sexta — 18:00 às 21:30',
    yearsAtElite: '6 meses',
    profileCard: img('team-profiles/michel'),
  },
  {
    id: 'miller',
    slug: 'miller',
    name: 'Miller',
    fullName: 'Myler Diego',
    role: 'Instrutor',
    specialties: ['Musculação', 'Personal Training'],
    bio: 'Sócio e fundador da Academia Elite. Myler acredita que treino com propósito — não aleatório — é o caminho para resultados consistentes. Atende do iniciante ao avançado com suporte ideal e paixão genuína por transformar vidas.',
    traits: [
      { label: 'Treino com Propósito', desc: 'Cada treino planejado com intenção e estratégia.' },
      { label: 'Atendimento Multi-nível', desc: 'Do iniciante ao avançado com suporte ideal.' },
      { label: 'Paixão e Propósito', desc: 'Inspirando e transformando realidades.' },
    ],
    schedule: 'Segunda a Sexta — 13:00 às 16:00 / 18:00 às 20:30',
    yearsAtElite: 'Fundador',
    profileCard: img('team-profiles/miller'),
  },
  {
    id: 'rafaela',
    slug: 'rafaela',
    name: 'Rafaela',
    fullName: 'Rafaela Borges Caixeta',
    role: 'Instrutora',
    cref: 'CREF: 027727-G/MG',
    specialties: ['Spinning', 'Funcional'],
    bio: 'Sócia fundadora da Academia Elite. Rafaela combina conhecimento, competência e paixão pelo que faz com comprometimento e dedicação ímpares. Instrutora de spinning, funcional e treinamento personalizado.',
    traits: [
      { label: 'Conhecimento e Competência', desc: 'Formação sólida e atualizada.' },
      { label: 'Paixão pelo que Faz', desc: 'Amor genuíno pelo esporte e pelo aluno.' },
      { label: 'Comprometimento', desc: 'Dedicação total ao resultado do aluno.' },
    ],
    schedule: null,
    yearsAtElite: 'Fundadora',
    profileCard: img('team-profiles/rafaela'),
  },
  {
    id: 'sergio',
    slug: 'sergio',
    name: 'Sérgio',
    fullName: 'Sérgio Gimenes Junior',
    role: 'Treinador',
    specialties: ['Lutas', 'Karatê'],
    bio: '13º Khan Sib San (KRU), formado pela Federação FMMTT, com 4 anos na Academia Elite. Sérgio corrige sempre que necessário, explica com clareza, adapta o ensino ao nível do aluno e prioriza segurança e progressão.',
    traits: [
      { label: 'Correção Constante', desc: 'Faz correções sempre que necessário.' },
      { label: 'Didático e Claro', desc: 'Explica com clareza o que está ensinando.' },
      { label: 'Segurança em Primeiro', desc: 'Prioriza segurança e progressão em cada aula.' },
    ],
    schedule: 'Segunda, Quarta e Sexta — 08:00 às 09:00',
    yearsAtElite: '4 anos',
    profileCard: img('team-profiles/sergio'),
  },
  {
    id: 'marcus',
    slug: 'marcus',
    name: 'Marcus',
    fullName: 'Marcus Vinícius de Oliveira',
    role: 'Treinador',
    specialties: ['Karatê', 'Lutas'],
    bio: 'Professor de Karatê com 30 anos de treinamento. Certificado Shodan ISSKA (Japão) e KBI-World/MT/2026/Brazil/001/A. É o primeiro representante do estilo Budokan de Karatê no território nacional, com cursos e formações nacionais e internacionais.',
    traits: [
      { label: '30 Anos de Treinamento', desc: 'Experiência e autoridade comprovadas.' },
      { label: 'Cursos Nacionais e Internacionais', desc: 'Formação de excelência certificada.' },
      { label: 'Primeiro Representante Budokan', desc: 'Estilo único no território nacional.' },
    ],
    schedule: 'Terça e Quinta — 18:00',
    yearsAtElite: '3 anos',
    profileCard: img('team-profiles/marcus'),
  },
].map((member) => ({ ...member, image: img(`team/${member.id}`) }));

export const plans = [
  {
    id: 'elite-1',
    name: 'Plano Fit',
    badge: 'Essencial',
    benefit: 'Musculação livre todos os dias, avaliação física postural e acesso aos equipamentos de ponta.',
    image: img('plans/elite-1'),
    imageAlt: 'Aluno da Academia Elite comemorando treino concluído',
    modalities: [
      { label: 'Musculação', icon: img('plans/icon-musculacao') },
      { label: 'Cardio', icon: img('plans/icon-bike') },
      { label: 'Funcional', icon: img('plans/icon-funcional') },
    ],
  },
  {
    id: 'elite-2',
    name: 'Plano Elite Pro',
    badge: 'Mais Escolhido',
    benefit: 'Musculação total + RPM Spinning + Funcional dinâmico com suporte próximo de instrutores.',
    image: img('plans/elite-2'),
    imageAlt: 'Aluna da Academia Elite sorrindo com luvas de treino',
    modalities: [
      { label: 'Spinning', icon: img('plans/icon-bike') },
      { label: 'Funcional', icon: img('plans/icon-funcional') },
      { label: 'Musculação', icon: img('plans/icon-musculacao') },
    ],
  },
  {
    id: 'elite-3',
    name: 'Plano Black Total',
    badge: 'All Inclusive',
    benefit: 'Acesso VIP livre a todas as modalidades, lutas, spinning, bioimpedância periódica e acompanhamento integral.',
    image: img('plans/elite-3'),
    imageAlt: 'Atleta da Academia Elite em prova de superação',
    modalities: [
      { label: 'Spinning', icon: img('plans/icon-bike') },
      { label: 'Boxe', icon: img('plans/icon-boxe') },
      { label: 'Musculação', icon: img('plans/icon-musculacao') },
    ],
  },
];

export const events = [
  {
    id: 'corrida-elite',
    tag: 'Corrida de Rua',
    title: '5ª Corrida Elite',
    date: 'Etapa Oficial Anual',
    description: 'Superação, energia e comunidade. A maior prova de rua de Patrocínio reunindo alunos e atletas com premiação em medalhas, hidratação e troféus.',
    image: img('events/corrida-elite'),
    imageAlt: 'Atleta comemorando medalha na 5ª Corrida Elite',
    badge: 'Tradicional',
    cta: { label: 'Saber Mais', href: links.schedule },
  },
  {
    id: 'namorados-elite',
    tag: 'Campanha Especial',
    title: 'Casal Que Treina Junto Cresce Junto',
    date: 'Especial 12 de Junho',
    description: 'Aulão comemorativo em duplas, circuitos de alta intensidade, sorteios e descontos especiais de matrícula para você evoluir acompanhado.',
    image: img('events/namorados-elite'),
    imageAlt: 'Campanha Casal Que Treina Junto Cresce Junto da Academia Elite',
    badge: 'Especial',
    cta: { label: 'Participar', href: links.schedule },
  },
  {
    id: 'desafio-elite',
    tag: 'Performance & Desafio',
    title: 'Desafio 30 Dias de Transformação',
    date: 'Próxima Edição',
    description: 'Programa intensivo de 30 dias com pesagem e bioimpedância, cronograma focado de treinos e acompanhamento para quem quer resultados acelerados.',
    image: img('events/desafio-elite'),
    imageAlt: 'Alunos treinando no Desafio de 30 Dias da Academia Elite',
    badge: 'Intensivo',
    cta: { label: 'Garantir Vaga', href: links.schedule },
  },
];

export const testimonials = [
  {
    id: 'juliana-dias',
    name: 'Juliana Dias',
    role: 'Aluna há 2 anos',
    quote: 'Graças a ELITE eu consegui me ver de um jeito que nunca pensei. Recomendo demais!',
    highlight: 'ELITE',
    image: img('testimonials/juliana-dias'),
    imageAlt: 'Juliana Dias comemorando ao cruzar uma prova de corrida',
  },
  {
    id: 'marcos-vinicius',
    name: 'Marcos Vinícius',
    role: 'Aluno de Musculação & RPM',
    quote: 'A energia do RPM e o cuidado dos professores da ELITE transformaram minha rotina e minha disposição!',
    highlight: 'ELITE',
    image: img('plans/elite-1'),
    imageAlt: 'Marcos Vinícius, aluno da Academia Elite',
  },
  {
    id: 'camila-ramos',
    name: 'Camila Ramos',
    role: 'Aluna de Funcional & Lutas',
    quote: 'Estrutura impecável e metodologia sem enrolação. Treinar na ELITE virou a melhor parte do meu dia!',
    highlight: 'ELITE',
    image: img('plans/elite-2'),
    imageAlt: 'Camila Ramos, aluna da Academia Elite',
  },
];

export const gallery = [
  { id: '1', alt: 'Área de musculação com equipamentos modernos da Academia Elite' },
  { id: '2', alt: 'Turma animada em aula de lutas no tatame' },
  { id: '3', alt: 'Alunos treinando no salão de musculação com acompanhamento' },
  { id: '4', alt: 'Espaço funcional e esteiras da Academia Elite' },
  { id: '5', alt: 'Visão panorâmica dos aparelhos e salão de musculação' },
  { id: '6', alt: 'Alunos e comunidade Elite em momento de treino e integração' },
].map((photo) => ({ ...photo, image: img(`gallery/${photo.id}`) }));

export const location = {
  title: 'Onde estamos',
  address: ADDRESS,
  mapEmbedUrl: `https://maps.google.com/maps?q=${encodeURIComponent(ADDRESS)}&z=14&output=embed`,
};

export const ctaSection = {
  tag: 'Aula experimental gratuita',
  title: 'Sua evolução começa',
  highlight: 'no primeiro treino.',
  subtitle:
    'Agende uma aula experimental 100% gratuita, conheça a estrutura e treine com um professor da Elite — sem compromisso.',
  primaryCta: { label: 'Agendar minha aula grátis', href: links.schedule },
  secondaryCta: { label: 'Ver planos', href: '/#planos' },
  steps: [
    { title: 'Chame no WhatsApp', text: 'Fale com a nossa equipe em poucos segundos.' },
    { title: 'Escolha o horário', text: 'De 05:30 às 22:00, no dia que for melhor para você.' },
    { title: 'Treine com um professor', text: 'Avaliação e acompanhamento desde o primeiro treino.' },
  ],
  highlights: [
    'Sem compromisso de longo prazo',
    'Avaliação física e postural gratuita',
    'Instrutores com certificação reconhecida',
  ],
  stats: [
    { value: '500+', label: 'Alunos Ativos' },
    { value: '10+', label: 'Anos de Experiência' },
    { value: '8', label: 'Professores Especializados' },
    { value: '4', label: 'Modalidades' },
  ],
};

/* ---------- Helpers de rota ---------- */
export const getMemberBySlug = (slug) => team.find((m) => m.slug === slug);
export const getModalityBySlug = (slug) => modalities.find((m) => m.slug === slug);
export const getModalitiesForMember = (memberId) =>
  modalities.filter((m) => m.responsibleIds.includes(memberId));
export const getResponsibles = (modality) =>
  modality.responsibleIds.map((id) => team.find((m) => m.id === id)).filter(Boolean);

export const footerData = {
  about: 'A Academia Elite é o espaço feito para quem busca resultados reais com método, motivação e acompanhamento qualificado em Patrocínio - MG.',
  hours: [
    { days: 'Segunda a Sexta', time: '05:30 às 22:00' },
    { days: 'Sábados', time: '08:00 às 14:00' },
    { days: 'Domingos e Feriados', time: '09:00 às 12:00' },
  ],
  navLinks: [
    { label: 'Início', href: '/' },
    { label: 'Modalidades', href: '/#modalidades' },
    { label: 'Equipe', href: '/#equipe' },
    { label: 'Planos', href: '/#planos' },
    { label: 'Eventos', href: '/#eventos' },
    { label: 'Depoimentos', href: '/#depoimentos' },
    { label: 'Galeria', href: '/#galeria' },
    { label: 'Localização', href: '/#localizacao' },
  ],
  contact: {
    address: ADDRESS,
    whatsappUrl: links.whatsapp,
    whatsappLabel: '(34) 99999-9999',
    instagram: '@academiaelitepatrocinio',
    instagramUrl: 'https://instagram.com',
  },
};
