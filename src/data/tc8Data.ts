export type ServiceCategory = 'all' | 'paineis' | 'obras' | 'seguranca';

export interface ServiceItem {
  id: string;
  category: Exclude<ServiceCategory, 'all'>;
  title: string;
  description: string;
  tags: string[];
  waSubject: string;
}

export interface FieldCase {
  id: string;
  tag: string;
  title: string;
  sector: string;
  image: string;
  alt: string;
  shortDesc: string;
  summary: string;
  specs: string[];
  waMessage: string;
}

export interface FaqEntry {
  question: string;
  answer: string;
}

export interface LaudoItem {
  title: string;
  description: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export const WHATSAPP_NUMBER = '5519974042973';

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const COMPANY_INFO = {
  legalName: 'TC8 Energia Serviço e Soluções LTDA',
  cnpj: '29.728.271/0001-40',
  phoneDisplay: '(19) 97404-2973',
  phoneHref: 'tel:+5519974042973',
  email: 'tafanes@gmail.com',
  region: 'Todo o Estado de São Paulo',
  hours: 'Seg a Sex, 08h às 17h',
};

export const NAV_LINKS = [
  { href: '#sobre', label: 'Empresa' },
  { href: '#servicos', label: 'Serviços' },
  { href: '#paineis', label: 'Painéis' },
  { href: '#aplicacoes', label: 'Obras' },
  { href: '#laudos', label: 'Laudos' },
  { href: '#contato', label: 'Contato' },
];

export const HERO_HIGHLIGHTS = [
  'ART Oficial no CREA-SP',
  'Normas NR-10, NBR 5410 e NBR 5419',
  'Indústrias, Comércios e Condomínios',
  'Atendimento em todo o Estado de SP',
];

export const PANEL_CHECKLIST = [
  'QGBT e quadros de distribuição',
  'Centros de Controle de Motores (CCM)',
  'Inversores e soft-starters',
  'Automação industrial com CLP',
  'Banco automático de capacitores',
  'Retrofit e adequação à NR-10',
];

export const SERVICE_FILTERS: { id: ServiceCategory; label: string }[] = [
  { id: 'all', label: 'Todos os serviços (10)' },
  { id: 'paineis', label: 'Painéis & Automação' },
  { id: 'obras', label: 'Instalações & Manutenção' },
  { id: 'seguranca', label: 'Alarme, SPDA & Laudos' },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'instalacoes',
    category: 'obras',
    title: 'Instalações Elétricas',
    description:
      'Execução completa para indústrias, comércios, condomínios e reformas elétricas, com passagem de cabos, retrofit de quadros e alimentação de máquinas.',
    tags: ['Industrial e predial', 'Retrofit de quadros', 'Alimentação de máquinas'],
    waSubject: 'Instalações Elétricas',
  },
  {
    id: 'manutencao',
    category: 'obras',
    title: 'Manutenção Preventiva e Corretiva',
    description:
      'Diagnóstico de falhas, curtos-circuitos e pontos de aquecimento, com revisão de disjuntores, DR, DPS, contatores, relés e reaperto de conexões.',
    tags: ['Reaperto e revisão', 'DR, DPS e contatores', 'Contratos com SLA'],
    waSubject: 'Manutenção Elétrica Preventiva e Corretiva',
  },
  {
    id: 'paineis',
    category: 'paineis',
    title: 'Montagem de Painéis Elétricos',
    description:
      'Desenvolvimento e montagem de QGBTs, CCMs e painéis de comando com partida direta, estrela-triângulo, inversor, soft-starter e identificação total.',
    tags: ['QGBT e CCM', 'Inversores e soft-starters', 'Anilhamento completo'],
    waSubject: 'Montagem de Painéis Elétricos',
  },
  {
    id: 'alarme',
    category: 'seguranca',
    title: 'Sistemas de Alarme de Incêndio',
    description:
      'Instalação, manutenção e adequação de centrais convencionais e endereçáveis, detectores de fumaça, acionadores manuais e sirenes audiovisuais.',
    tags: ['Endereçável e convencional', 'Detectores de fumaça', 'Sirenes e acionadores'],
    waSubject: 'Sistemas de Alarme de Incêndio',
  },
  {
    id: 'automacao',
    category: 'paineis',
    title: 'Automação Elétrica e Industrial',
    description:
      'Controle e monitoramento automatizado de equipamentos, programação de CLP, acionamento de bombas e gestão de nível em reservatórios.',
    tags: ['Programação de CLP', 'Controle de nível', 'Acionamento automático'],
    waSubject: 'Automação Elétrica e Industrial',
  },
  {
    id: 'bombas',
    category: 'paineis',
    title: 'Bombas, Motores e Comandos',
    description:
      'Quadros dedicados para bombas de recalque, incêndio e poço artesiano, com sensores de nível e proteção contra falta de fase e sobrecarga.',
    tags: ['Recalque, poço e incêndio', 'Sensores e boias', 'Proteção de motores'],
    waSubject: 'Bombas, Motores e Comandos',
  },
  {
    id: 'spda',
    category: 'seguranca',
    title: 'SPDA e Aterramento',
    description:
      'Instalação e adequação de captores, descidas e malhas de aterramento, medição de resistência ôhmica e relatório técnico conforme ABNT NBR 5419.',
    tags: ['Captores e descidas', 'Medição ôhmica', 'Relatório NBR 5419'],
    waSubject: 'SPDA e Aterramento',
  },
  {
    id: 'laudos',
    category: 'seguranca',
    title: 'Laudos, Relatórios e Pareceres',
    description:
      'Inspeções técnicas completas com levantamento de não conformidades, registro fotográfico detalhado e emissão de ART para auditorias e AVCB.',
    tags: ['Parecer técnico', 'Inspeção NR-10 / NBR 5410', 'Registro fotográfico'],
    waSubject: 'Laudos, Relatórios e Pareceres Técnicos',
  },
  {
    id: 'capacitores',
    category: 'paineis',
    title: 'Banco de Capacitores e Fator de Potência',
    description:
      'Análise de energia e montagem ou manutenção de bancos automáticos com reatores dessintonizados para eliminar multas por energia reativa.',
    tags: ['Correção de FP', 'Reator dessintonizado', 'Economia na fatura'],
    waSubject: 'Banco de Capacitores e Fator de Potência',
  },
  {
    id: 'infra',
    category: 'obras',
    title: 'Infraestrutura Elétrica Aparente',
    description:
      'Montagem de eletrodutos galvanizados, eletrocalhas, perfilados, leitos de cabos, caixas e conduletes para distribuição industrial, alarme e automação.',
    tags: ['Eletrodutos galvanizados', 'Eletrocalhas e leitos', 'Perfilados e conduletes'],
    waSubject: 'Infraestrutura Elétrica',
  },
];

export const FIELD_CASES: FieldCase[] = [
  {
    id: 'paineis',
    tag: 'Painéis Elétricos · NR-10',
    title: 'QGBT, CCM e Retrofit de Quadros Industriais',
    sector: 'Indústrias e Galpões',
    image: '/images/qgbt-cabinets.jpg',
    alt: 'Painéis modulares QGBT e CCM instalados em sala elétrica industrial',
    shortDesc:
      'Substituição de quadros obsoletos e montagem de novos painéis com barramentos em cobre, proteções coordenadas e diagrama atualizado.',
    summary:
      'Montagem sob medida de QGBTs, CCMs e painéis de comando industrial ou adequação completa de quadros antigos com aquecimento, emendas irregulares ou falta de identificação.',
    specs: [
      'Dimensionamento de barramentos em cobre, disjuntores gerais e dispositivos DR/DPS',
      'Cabeamento setorizado em canaletas com anilhamento completo de todos os circuitos',
      'Integração de inversores de frequência, soft-starters, relés de falta de fase e CLP',
      'Testes de isolação, continuidade e acionamento em bancada antes da entrega',
      'Entrega com diagrama atualizado e ART registrada no CREA-SP',
    ],
    waMessage: 'Olá! Gostaria de um orçamento para montagem ou retrofit de painel elétrico.',
  },
  {
    id: 'bombas',
    tag: 'Bombas & Automação',
    title: 'Automação de Casa de Bombas e Motores',
    sector: 'Condomínios e Indústrias',
    image: '/images/pump-automation.jpg',
    alt: 'Casa de bombas industrial com motores elétricos e painel de automação',
    shortDesc:
      'Quadros dedicados para bombas de recalque, poço e combate a incêndio com alternância automática, inversores e proteção contra falta de fase.',
    summary:
      'Quadros de comando dedicados para sistemas de recalque, reservatórios, poços e bombas de combate a incêndio, reduzindo desgaste mecânico e falhas de abastecimento.',
    specs: [
      'Alternância automática entre bombas principal e reserva para equalizar horas de uso',
      'Integração com sensores de nível, boias industriais e pressostatos',
      'Partida suave por inversor de frequência ou soft-starter conforme a potência do motor',
      'Proteção contra falta de fase, sobrecarga térmica, curto-circuito e trabalho a seco',
      'Sinalização visual de operação e falha direto na porta do painel',
    ],
    waMessage: 'Olá! Preciso de um orçamento para automação ou painel de casa de bombas.',
  },
  {
    id: 'infra',
    tag: 'Infraestrutura · NBR 5410',
    title: 'Distribuição Aparente e Alarme de Incêndio',
    sector: 'Galpões e Comércios',
    image: '/images/factory-infra.jpg',
    alt: 'Infraestrutura aparente em eletrocalhas e eletrodutos galvanizados',
    shortDesc:
      'Rotas em eletrocalhas, perfilados e eletrodutos galvanizados para alimentação de máquinas e centrais de alarme endereçáveis.',
    summary:
      'Montagem de rotas aparentes para galpões industriais, centros logísticos e comércios, separando adequadamente circuitos de força, automação e detecção de incêndio.',
    specs: [
      'Eletrocalhas perfuradas, perfilados, leitos de cabos e eletrodutos galvanizados a fogo',
      'Alimentação dedicada de máquinas, compressores, câmaras frias e linhas produtivas',
      'Instalação de centrais de alarme de incêndio convencionais e endereçáveis',
      'Detectores de fumaça, acionadores manuais tipo quebra-vidro e sirenes audiovisuais',
      'Execução alinhada para facilitar expansão futura e inspeções de segurança',
    ],
    waMessage:
      'Olá! Gostaria de cotar infraestrutura elétrica aparente ou sistema de alarme de incêndio.',
  },
  {
    id: 'spda',
    tag: 'SPDA & Aterramento · NBR 5419',
    title: 'Proteção Atmosférica, Aterramento e Laudo',
    sector: 'Predial e Industrial',
    image: '/images/spda-rooftop.jpg',
    alt: 'Sistema SPDA com captor inox e cabo de cobre nu em cobertura',
    shortDesc:
      'Adequação de captores, descidas e malhas com medição ôhmica em campo, relatório fotográfico e emissão de ART para AVCB.',
    summary:
      'Implantação, manutenção corretiva e inspeção de sistemas de proteção contra descargas atmosféricas para proteção patrimonial e exigências de AVCB e seguradoras.',
    specs: [
      'Instalação ou revisão de subsistema de captação, descidas e anéis de equipotencialização',
      'Medição de resistência de aterramento e continuidade das armaduras com terrômetro calibrado',
      'Levantamento fotográfico de pontos corroídos, conexões soltas ou fora da NBR 5419',
      'Plano de adequação corretiva com especificação dos materiais necessários',
      'Emissão de laudo técnico completo acompanhado de ART no CREA-SP',
    ],
    waMessage: 'Olá! Preciso de vistoria, adequação ou laudo técnico de SPDA e aterramento.',
  },
];

export const LAUDO_ITEMS: LaudoItem[] = [
  {
    title: 'Parecer técnico elétrico',
    description:
      'Diagnóstico objetivo das condições da instalação, capacidade instalada e riscos prioritários.',
  },
  {
    title: 'Relatório de inspeção (NR-10 / NBR 5410)',
    description:
      'Verificação de quadros, dispositivos de proteção, aterramento e sinalização de segurança.',
  },
  {
    title: 'Laudo de SPDA e medição de aterramento',
    description:
      'Inspeção visual, ensaios de continuidade e medição ôhmica com equipamento calibrado.',
  },
  {
    title: 'Relatório de manutenção e não conformidades',
    description:
      'Registro fotográfico de antes e depois com plano priorizado de correções e emissão de ART.',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Vistoria em campo',
    description:
      'Levantamento real de cargas, rotas, estado dos quadros e janelas operacionais da unidade.',
  },
  {
    number: '02',
    title: 'Projeto e proposta',
    description:
      'Dimensionamento técnico, especificação de materiais e orçamento discriminado sem surpresas.',
  },
  {
    number: '03',
    title: 'Execução NR-10',
    description:
      'Montagem e instalação com equipe qualificada, acabamento limpo e proteção dos circuitos.',
  },
  {
    number: '04',
    title: 'Testes e ART',
    description:
      'Comissionamento completo, medições finais e entrega da documentação assinada no CREA-SP.',
  },
];

export const FAQ_ENTRIES: FaqEntry[] = [
  {
    question: 'A TC8 emite ART e laudos aceitos por bombeiros e seguradoras?',
    answer:
      'Sim. Emitimos ART registrada no CREA-SP para projetos, obras, manutenções e laudos de instalações elétricas, aterramento e SPDA, dentro das normas NR-10, NBR 5410 e NBR 5419.',
  },
  {
    question: 'Quais regiões do estado vocês atendem?',
    answer:
      'Atendemos indústrias, comércios, galpões logísticos e condomínios em todo o Estado de São Paulo (interior, região de Campinas e capital), com agendamento conforme o porte e urgência da obra.',
  },
  {
    question: 'Vocês oferecem contrato de manutenção ou plantão emergencial?',
    answer:
      'Nosso atendimento comercial é de segunda a sexta, das 08h às 17h. Para operações contínuas, montamos contratos de manutenção preventiva e corretiva com SLA combinado e plantão sob consulta.',
  },
  {
    question: 'Dá para trocar ou adequar um painel sem parar a empresa na semana?',
    answer:
      'Sim. Montamos e testamos o novo quadro antes em bancada e programamos a substituição para finais de semana ou turnos reduzidos, reduzindo ao mínimo o tempo de desligamento.',
  },
];
