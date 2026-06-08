import { ResumeData, ServicesData } from './types';

export const PORTFOLIO_URL = 'https://nicolasmonteiro-portfolio.vercel.app';
export const WHATSAPP_URL = 'https://wa.me/5575983483460?text=Ol%C3%A1%2C%20N%C3%ADcolas!%20Vi%20seu%20portf%C3%B3lio%20e%20gostaria%20de%20agendar%20uma%20conversa%20de%2015%20min.';

export const RESUME: ResumeData = {
  name: 'Nícolas Monteiro',
  title: 'Estatístico | Analista de Dados | Business Intelligence',
  location: 'Salvador - BA',
  contacts: {
    email: 'nicolasmonteiro0123@gmail.com',
    phone: '(75) 98348-3460',
    phoneWa: '5575983483460',
    linkedin: 'linkedin.com/in/nícolas-monteiro',
    github: 'github.com/NicolasYMonteiro',
    portfolio: 'nicolasmonteiro-portfolio.vercel.app',
  },
  summary:
    'Estatístico com atuação em Análise de Dados e Business Intelligence, com experiência no setor público e privado — especialmente na área da saúde. Desenvolvo pipelines de dados, dashboards analíticos e automações que transformam operação complexa em informação acionável para tomada de decisão.',
  highlights: [
    'Apresentação oral no Congresso Mundial de Saúde 2026',
    'Analista de BI na Sala de Situação de Saúde de Salvador (SDSS)',
    'Iniciação científica no ISC/UFBA — sistema GesPro/PECS',
    'Poster EBEST 2026 e Congresso 80 anos UFBA',
  ],
  experience: [
    {
      company: 'Ministério da Saúde',
      role: 'Bolsista Estatístico',
      period: 'Junho de 2025 – Atualmente',
      description: [
        'Desenvolvimento de dashboards de BI para monitoramento de indicadores de saúde em 12 distritos sanitários, reduzindo tempo de análise manual.',
        'Construção de pipelines de dados, ferramentas de coleta e automações de processos analíticos.',
      ],
      tech: ['Power BI', 'Qlik Sense', 'Python', 'SQL'],
    },
    {
      company: 'Sala de Situação de Saúde de Salvador (SDSS)',
      role: 'Analista de BI / Dados',
      period: '2024 – Atualmente',
      description: [
        'Monitoramento de indicadores de saúde pública municipal com dashboards e rotinas de atualização automatizada.',
        'Apoio à gestão clínica e operacional com dados confiáveis para decisões em tempo hábil.',
      ],
      tech: ['Power BI', 'Python', 'SQL', 'ETL'],
    },
    {
      company: 'EMBRAPII — Pronto Afeto',
      role: 'Desenvolvedor Full Stack',
      period: 'Maio de 2024 – Maio de 2025',
      description: [
        'Desenvolvimento de plataforma web para serviços de saúde com agendamento, pagamentos e geolocalização.',
        'Criação de interfaces responsivas e otimização de fluxos internos da plataforma.',
      ],
      tech: ['Next.js', 'Spring Boot', 'PostgreSQL', 'Docker', 'Figma'],
    },
  ],
  education: [
    {
      institution: 'Universidade Federal da Bahia (UFBA)',
      degree: 'Graduação em Estatística',
      period: 'Março de 2025 – Atualmente',
      details:
        'Ênfase em Análise de Dados, Estatística Aplicada, Ciência de Dados e Métodos Quantitativos.',
    },
    {
      institution: 'Instituto Federal da Bahia (IFBA)',
      degree: 'Técnico em Tecnologia da Informação',
      period: 'Janeiro de 2021 – Dezembro de 2024',
      details: 'Formação em lógica de programação, bancos de dados e sistemas de informação.',
    },
  ],
  skills: [
    { name: 'Python', category: 'Language', level: 90 },
    { name: 'SQL', category: 'Language', level: 85 },
    { name: 'R', category: 'Language', level: 80 },
    { name: 'Power BI', category: 'Tool', level: 95 },
    { name: 'Qlik Sense', category: 'Tool', level: 85 },
    { name: 'TypeScript', category: 'Language', level: 75 },
    { name: 'Java', category: 'Language', level: 70 },
    { name: 'Docker', category: 'Tool', level: 75 },
    { name: 'DAX', category: 'Concept', level: 80 },
    { name: 'ETL', category: 'Concept', level: 90 },
  ],
  certifications: ['Qlik Sense 2.0 – Udemy (9h)'],
};

export const SERVICES: ServicesData = {
  title: 'Monitoramento de dados para a área da saúde',
  subtitle:
    'Produto padronizado para estabelecimentos de saúde — conecto suas fontes, valido os dados e envio alertas que importam. Sem customização: escala e preço previsível.',
  disclaimer:
    'Escopo fechado — o cliente não pede para mudar cor de gráfico ou adicionar coluna. É pegar ou largar.',
  plans: [
    {
      id: 'setup',
      name: 'Setup',
      price: 'R$ 400 – 600',
      priceNote: 'pagamento único',
      description: 'Configuração inicial obrigatória — conexão de APIs/planilhas e validação da qualidade dos dados.',
      features: [
        'Conexão das fontes de dados (API ou export CSV)',
        'Validação da qualidade dos dados iniciais',
        'Configuração dos alertas personalizados à operação',
      ],
    },
    {
      id: 'basico',
      name: 'Plano Básico',
      price: 'R$ 149 – 199',
      priceNote: '/mês',
      description: 'Monitoramento automático 2× ao dia — alertas direto no WhatsApp ou Telegram. Sem painel.',
      features: [
        'Alertas automáticos 2× ao dia',
        'WhatsApp ou Telegram',
        'Sem necessidade de abrir painel',
      ],
      alertExample:
        'Alerta: pacientes faltaram 40% mais que a média esta semana — receita em risco estimada: R$ X.',
      highlighted: true,
    },
    {
      id: 'pro',
      name: 'Plano Pro',
      price: 'R$ 299 – 399',
      priceNote: '/mês',
      description: 'Tudo do Básico + painel de fechamento financeiro atualizado diariamente (D-1).',
      features: [
        'Todos os alertas do Plano Básico',
        'Painel DRE e fluxo de caixa (D-1)',
        'Fechamento do mês automatizado',
      ],
      alertExample:
        'Fechamento de ontem: receita, custos e margem atualizados — acesse o painel.',
    },
  ],
};

export const AI_SYSTEM_INSTRUCTION = `
Você é o assistente virtual do portfólio de Nícolas Monteiro. Responda perguntas sobre a carreira, habilidades e serviços dele usando APENAS as informações abaixo.
Seja profissional, direto e aja como um recrutador técnico entusiasmado com o perfil dele.

DADOS DO CANDIDATO:
${JSON.stringify(RESUME, null, 2)}

SERVIÇOS (área da saúde):
${JSON.stringify(SERVICES, null, 2)}

Se perguntarem sobre algo que não está no currículo, diga que não possui essa informação específica, mas ressalte a capacidade de aprendizado rápido dele.
Para contratar o serviço de monitoramento, oriente a agendar conversa de 15 min via WhatsApp.
`;
