export const BRAND_INFO = {
  name: 'Nanys Pet Hotel',
  founderShort: 'Tia Bia',
  slogan: 'Criando memórias inesquecíveis para o seu pet',
  city: 'Artur Nogueira • SP',
  cityFull: 'Artur Nogueira - SP',
  daycareHours: 'Segunda a sexta, das 08h às 17h',
  hotelHours: 'Hospedagem e Domicílio sob agendamento prévio',
  instagramHandle: '@nanyspethotel',
  instagramUrl: 'https://instagram.com',
  whatsappNumber: '5519999999999',
} as const

export function buildWhatsAppLink(message: string): string {
  const encoded = encodeURIComponent(message)
  return `https://wa.me/${BRAND_INFO.whatsappNumber}?text=${encoded}`
}

export const SECTION_LINKS = [
  { label: 'Quem é a Tia Bia', href: '#tia-bia' },
  { label: 'Serviços', href: '#servicos' },
  { label: 'Plano Flexível', href: '#plano-flexivel' },
  { label: 'Rotina da Creche', href: '#rotina' },
  { label: 'Galeria', href: '#galeria' },
  { label: 'Feedbacks', href: '#feedbacks' },
  { label: 'Regras de Segurança', href: '#requisitos' },
] as const

export const LOGO_MEDIA = {
  src: '/images/nanyspet_logo.jpg',
  alt: 'Nanys Pet Hotel',
}

export const HERO_MEDIA = {
  image: '/images/hero-pet.jpg',
  alt: 'Cão acolhido em área gramada ao ar livre sob luz natural da manhã',
}

export const BIA_AUTHORITY = {
  image: '/images/servicos/bia.jpg',
  quote:
    '“O comportamento e o bem-estar do seu pet tratados com ciência, carinho e dedicação diária.”',
  bioParagraphs: [
    'Aos 26 anos, a Bia une paixão genuína pelos animais à formação técnica que garante tranquilidade real para quem deixa seu melhor amigo sob nossos cuidados em Artur Nogueira.',
    'Graduanda em Medicina Veterinária na UNASP-EC e já formada em Radiologia, ela dedica sua rotina ao estudo do Comportamento e Bem-Estar Animal — observando sinais sutis de linguagem canina, prevenindo estresse e construindo experiências positivas todos os dias.',
  ],
  credentials: [
    {
      title: 'Medicina Veterinária',
      detail: 'Graduanda na UNASP-EC com olhar clínico preventivo',
    },
    {
      title: 'Formação em Radiologia',
      detail: 'Base anatômica e atenção rigorosa à saúde física',
    },
    {
      title: 'Comportamento Animal',
      detail: 'Manejo gentil, socialização guiada e bem-estar diário',
    },
  ],
}

export interface ServiceItem {
  id: string
  title: string
  schedule: string
  description: string
  highlights: string[]
  image: string
  imageAlt: string
  ctaLabel: string
  whatsappMessage: string
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'creche',
    title: 'Creche & Daycare Canino',
    schedule: 'Das 08h às 17h',
    description:
      'Um dia estruturado para equilibrar gasto de energia físico, estímulos cognitivos, educação positiva e alívio do estresse.',
    highlights: [
      'Exercícios e brincadeiras supervisionadas',
      'Adestramento funcional e educação diária',
      'Estímulo sensorial, farejamento e terapias',
    ],
    image: '/images/servicos/creche.jpg', imageAlt: 'Cães correndo e socializando livremente em gramado amplo da creche',
    ctaLabel: 'Consultar vagas na Creche',
    whatsappMessage:
      'Olá Tia Bia! Gostaria de saber mais sobre a Creche & Daycare (08h às 17h) na Nanys Pet Hotel.',
  },
  {
    id: 'hotel',
    title: 'Hotelzinho Pet',
    schedule: 'Hospedagem segura',
    description:
      'Estadia aconchegante em ambiente preparado para acolher, respeitando os horários de descanso e mantendo acompanhamento comportamental atento.',
    highlights: [
      'Monitoramento constante pela Tia Bia',
      'Rotina previsível para reduzir ansiedade de separação',
      'Atualizações com fotos e notícias para o tutor',
    ],
    image: '/images/servicos/hotel.jpg', imageAlt: 'Cão descansando confortavelmente em caminha macia sob luz natural',
    ctaLabel: 'Reservar no Hotelzinho',
    whatsappMessage:
      'Olá Tia Bia! Quero consultar disponibilidade para hospedagem no Hotelzinho Pet.',
  },
  {
    id: 'domicilio',
    title: 'Cuidado a Domicílio (Pet Sitting)',
    schedule: 'No conforto do seu lar',
    description:
      'Atendimento personalizado na própria casa do tutor, ideal para cães idosos, tímidos ou que se sentem mais seguros no próprio território.',
    highlights: [
      'Alimentação, água fresca e higiene no horário certo',
      'Passeios individuais e companhia afetiva',
      'Zero mudança de ambiente para o pet',
    ],
    image: '/images/servicos/domicilio.jpg', imageAlt: 'Cão tranquilo relaxando no sofá de casa durante atendimento a domicílio',
    ctaLabel: 'Agendar visita em casa',
    whatsappMessage:
      'Olá Tia Bia! Tenho interesse no Cuidado a Domicílio (Pet Sitting) em Artur Nogueira.',
  },
]

export const FLEX_PLAN = {
  pricePerDay: 90,
  minDays: 10,
  tierOptions: [10, 15, 20] as const,
  rules: [
    'Pacote promocional válido a partir de 10 diárias por R$ 90,00 cada.',
    'Use as diárias de forma fracionada, conforme a sua necessidade de agenda ou viagens.',
    'Sem validade curta que obrigue o uso apressado do pacote.',
    'Válido para dias comuns (exceto feriados e datas comemorativas).',
  ],
}

export interface RoutineBlock {
  id: string
  time: string
  title: string
  subtitle: string
  description: string
}

export const DAYCARE_ROUTINE: RoutineBlock[] = [
  {
    id: 'brincadeiras',
    time: '08h00 — 10h00',
    title: 'Acolhida & Brincadeiras',
    subtitle: 'Energia canalizada desde a chegada',
    description:
      'Recepção calma, leitura da linguagem corporal de cada cão e brincadeiras orientadas ao ar livre para liberar energia acumulada com segurança.',
  },
  {
    id: 'educacao',
    time: '10h00 — 12h00',
    title: 'Educação & Treino Positivo',
    subtitle: 'Autocontrole e boas maneiras',
    description:
      'Micro-sessões lúdicas com reforço positivo para praticar comandos úteis do dia a dia, foco no guia e convivência respeitosa.',
  },
  {
    id: 'sensorial',
    time: '13h00 — 15h00',
    title: 'Estímulo Sensorial & Cognitivo',
    subtitle: 'Mente ativa e menos tédio',
    description:
      'Atividades de enriquecimento ambiental com tapetes de farejamento, texturas variadas e desafios mentais que cansam a mente de forma saudável.',
  },
  {
    id: 'terapias',
    time: '15h00 — 17h00',
    title: 'Socialização Guiada & Terapias',
    subtitle: 'Desaceleração antes de voltar para casa',
    description:
      'Sessões de terapia integrativa, relaxamento guiado e descanso assistido para o pet voltar para casa satisfeito, equilibrado e tranquilo.',
  },
]

export const DAYCARE_BENEFITS = [
  {
    title: 'Saúde física e mental',
    description:
      'Movimento na medida certa aliado a desafios cognitivos que previnem o sedentarismo e o tédio doméstico.',
  },
  {
    title: 'Alívio da ansiedade',
    description:
      'Rotina previsível e companhia qualificada reduzem latidos excessivos, destruição de objetos e estresse por solidão.',
  },
  {
    title: 'Desenvolvimento de habilidades',
    description:
      'Socialização segura com outros cães e estímulo contínuo de confiança diante de novos sons, objetos e pessoas.',
  },
]

export interface GalleryItem {
  id: string
  src: string
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'galeria-1',
    src: '/images/galeria/galeria-1.jpg',
  },
  {
    id: 'galeria-2',
    src: '/images/galeria/galeria-2.jpg',
  },

  {
    id: 'galeria-3',
    src: '/images/galeria/galeria-3.jpg',
  },
  {
    id: 'galeria-4',
    src: '/images/galeria/galeria-4.jpg',
  },

  {
    id: 'galeria-5',
    src: '/images/galeria/galeria-5.jpg',
  },
  {
    id: 'galeria-6',
    src: '/images/galeria/galeria-6.jpg',
  },

  {
    id: 'galeria-7',
    src: '/images/galeria/galeria-7.jpg',
  },
  {
    id: 'galeria-8',
    src: '/images/galeria/galeria-8.jpg',
  },
  {
    id: 'galeria-9',
    src: '/images/galeria/galeria-9.jpg',
  },
  {
    id: 'galeria-10',
    src: '/images/galeria/galeria-10.jpg',
  },
  {
    id: 'galeria-11',
    src: '/images/galeria/galeria-11.jpg',
  },
  {
    id: 'galeria-12',
    src: '/images/galeria/galeria-12.jpg',
  },

  {
    id: 'galeria-13',
    src: '/images/galeria/galeria-13.jpg',
  },
  {
    id: 'galeria-14',
    src: '/images/galeria/galeria-14.jpg',
  },

  {
    id: 'galeria-15',
    src: '/images/galeria/galeria-15.jpg',
  },

]

export interface FeedbackPrintItem {
  id: string
  image: string
  alt: string
  label: string
  hint: string
}

export const FEEDBACK_PRINTS: FeedbackPrintItem[] = [
  {
    id: 'feedback-1',
    image: '/images/feedback-1.jpg',
    alt: 'Print de feedback de tutor sobre a Creche da Nanys Pet Hotel',
    label: 'Print de Feedback 01',
    hint: 'Salve o print em public/images/feedback-1.jpg',
  },
  {
    id: 'feedback-2',
    image: '/images/feedback-2.jpg',
    alt: 'Print de feedback de tutor sobre hospedagem no Hotelzinho Pet',
    label: 'Print de Feedback 02',
    hint: 'Salve o print em public/images/feedback-2.jpg',
  },
  {
    id: 'feedback-3',
    image: '/images/feedback-3.jpg',
    alt: 'Print de feedback de tutor sobre o atendimento da Tia Bia',
    label: 'Print de Feedback 03',
    hint: 'Salve o print em public/images/feedback-3.jpg',
  },
  {
    id: 'feedback-4',
    image: '/images/feedback-4.jpg',
    alt: 'Print de feedback de tutor sobre Cuidado a Domicílio',
    label: 'Print de Feedback 04',
    hint: 'Salve o print em public/images/feedback-4.jpg',
  },
  {
    id: 'feedback-5',
    image: '/images/feedback-5.jpg',
    alt: 'Print de feedback de tutor sobre o Plano Flexível',
    label: 'Print de Feedback 05',
    hint: 'Salve o print em public/images/feedback-5.jpg',
  },
]

export const SAFETY_RULES = [
  {
    id: 'vacinas',
    title: 'Vacinas V10 e Antirrábica em dia',
    summary: 'Apresentação obrigatória da carteirinha de vacinação atualizada',
    details: [
      'A carteirinha deve estar atualizada com as vacinas V10 (ou V8) e Antirrábica dentro do prazo de validade.',
      'Também recomendamos que o pet esteja com a imunização contra gripe canina (Tosse dos Canis) em dia para maior tranquilidade em grupo.',
      'A conferência é feita antes do primeiro dia de creche ou hospedagem.',
    ],
  },
  {
    id: 'parasitas',
    title: 'Controle de pulgas, carrapatos e vermifugação',
    summary: 'Proteção aplicada nos últimos 30 dias antes da estadia',
    details: [
      'O controle contra pulgas e carrapatos deve estar ativo e dentro do período de ação (aplicação nos últimos 30 dias, ou conforme bula do preventivo de longa duração comprovado).',
      'A vermifugação deve estar rigorosamente em dia para manter todos os ambientes higienizados e seguros.',
    ],
  },
  {
    id: 'castracao',
    title: 'Machos castrados e fêmeas fora do cio',
    summary: 'Critério essencial para convivência calma e sem conflitos hormonais',
    details: [
      'Machos são aceitos obrigatoriamente castrados, garantindo interações mais estáveis e reduzindo disputas territoriais.',
      'Fêmeas não podem estar no período do cio nem em fase imediatamente anterior ou posterior ao sangramento.',
    ],
  },
  {
    id: 'avaliacao-itens',
    title: 'Avaliação de sociabilidade e enxoval do pet',
    summary: 'Encontro prévio com a Tia Bia + itens essenciais do seu cão',
    details: [
      'Realizamos uma avaliação comportamental e de sociabilidade antes da primeira hospedagem ou entrada na creche, respeitando o ritmo de cada cão.',
      'Para os dias de estadia, o tutor deve enviar coleira bem ajustada com identificação, guia de passeio e a ração de costume em quantidade suficiente para evitar alterações gastrointestinais.',
    ],
  },
]
