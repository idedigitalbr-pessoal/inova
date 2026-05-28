'use client';

export interface Candidate {
  id: string;
  cpf: string;
  rg?: string;
  cnh?: string;
  name: string;
  age: number;
  maritalStatus?: string;
  gender: string;
  deficiency?: string;
  email: string;
  phone: string;
  whatsapp?: string;
  birthDate: string;
  cep: string;
  address: string;
  number: string;
  complement?: string;
  neighborhood: string;
  city: string;
  state: string;
  type: 'aprendiz' | 'estagio' | 'ambos';
  objective: string;
  professionalProfile?: string;
  currentInstitution?: string;
  currentEducationLevels?: string[];
  fundamentalStatus?: string;
  medioStatus?: string;
  education: Array<{
    institution: string;
    institutionId?: string;
    level: string;
    status: string;
    period?: string;
    conclusion?: string;
    // New detailed fields
    name?: string;
    startDate?: string;
    endDate?: string;
    currentSemester?: string;
    totalSemesters?: string;
    state?: string;
    modality?: string;
    shift?: string;
  }>;
  languages: string[];
  informatics?: string[];
  courses: string[];
  qualifications?: Array<{
    name: string;
    institution: string;
    startDate?: string;
    endDate?: string;
    workload?: string;
  }>;
  experiences: Array<{
    company: string;
    role: string;
    current: boolean;
    duration?: string;
    startDate?: string;
    endDate?: string;
    description?: string;
    area?: string;
  }>;
  status: 'Disponível' | 'Em Processo' | 'Contratado' | 'Incompleto';
  rating: number;
  internalNote?: string;
  evaluator?: string;
  evaluationDate?: string;
}

export interface Vacancy {
  id: string;
  title: string;
  code: string;
  companyId: string;
  companyName: string;
  city: string;
  state: string;
  bairro: string;
  type: 'aprendiz' | 'estagio';
  description: string;
  requirements: string[];
  salary?: string;
  workload?: string;
  status: 'Pendente' | 'Aberta' | 'Em Triagem' | 'Processo Final' | 'Concluída' | 'Cancelada';
  createdDaysAgo: number;
  urgency: boolean;
}

export interface Application {
  candidateCpf: string;
  vacancyId: string;
  status: 'Inscrito' | 'Em Triagem' | 'Pré-selecionado' | 'Encaminhado' | 'Vinculado' | 'Contratado';
  date: string;
  internalStatus?: string;
}

export interface Company {
  id: string;
  name: string;
  cnpj: string;
  city: string;
  state: string;
  bairro: string;
  email: string;
  phone: string;
  representative: string;
  supervisor: string;
  status: 'Ativo' | 'Pendente' | 'Inativo';
  logoUrl?: string;
}

export interface Institution {
  id: string;
  name: string;
  cnpj: string;
  city: string;
  state: string;
  representative: string;
  courses: string[];
  status: 'Ativo' | 'Pendente';
}

export interface AuditLog {
  id: string;
  type: string;
  description: string;
  date: string;
  operator: string;
}

export interface ExportReport {
  id: string;
  name: string;
  type: string;
  format: 'CSV' | 'XLSX';
  date: string;
  filters: string;
  recordsCount: number;
}

export interface Announcement {
  id: string;
  title: string;
  summary: string;
  content: string;
  targetRole: string; // 'candidato', 'empresa', 'instituicao', 'all'
  date: string;
}

// Initial Mock Seed Data
const INITIAL_CANDIDATES: Candidate[] = [
  {
    id: "1",
    cpf: "456.123.789-10",
    name: "Ana Luisa Ferreira",
    age: 21,
    gender: "Feminino",
    email: "ana.luisa.f@email.com",
    phone: "(11) 98765-1234",
    birthDate: "2005-02-14",
    cep: "04018-000",
    address: "Rua Vergueiro",
    number: "1200",
    neighborhood: "Vila Mariana",
    city: "São Paulo",
    state: "SP",
    type: "estagio",
    objective: "Estudante do 3º semestre de Administração, buscando oportunidade de estágio para colocar em prática os conhecimentos adquiridos em sala de aula. Tenho facilidade de comunicação, organização, inglês intermediário e pacote office avançado.",
    education: [
      {
        institution: "Universidade Fictícia de São Paulo (UNISP)",
        institutionId: "inst-1",
        level: "Ensino Superior Cursando",
        status: "Cursando",
        period: "3º Semestre - Noite",
        conclusion: "2025-12"
      }
    ],
    languages: ["Inglês - Intermediário", "Espanhol - Básico"],
    courses: ["Pacote Office Avançado", "Comunicação Empresarial", "Fundamentos de Marketing"],
    experiences: [],
    status: "Disponível",
    rating: 4,
    internalNote: "Candidata com excelente perfil comunicativo. Boa apresentação e conhecimento em ferramentas de escritório. Forte potencial para vagas administrativas em geral.",
    evaluator: "Carlos (Triagem)",
    evaluationDate: "2026-05-10"
  },
  {
    id: "2",
    cpf: "123.456.789-45",
    name: "Carlos Eduardo Mendes",
    age: 17,
    gender: "Masculino",
    email: "carlos.mendes@email.com",
    phone: "(11) 97765-4321",
    birthDate: "2009-08-20",
    cep: "07010-000",
    address: "Rua Dom Pedro II",
    number: "450",
    neighborhood: "Centro",
    city: "Guarulhos",
    state: "SP",
    type: "aprendiz",
    objective: "Buscando primeira oportunidade como Jovem Aprendiz para apoiar rotinas administrativas e de logística. Pontual, dedicado e com habilidade em informática básica.",
    education: [
      {
        institution: "Escola Estadual Professor Cruz",
        level: "Ensino Médio Cursando",
        status: "Cursando",
        period: "3º Ano - Noite",
        conclusion: "2026-12"
      }
    ],
    languages: [],
    courses: ["Informática Básica", "Introdução à Logística"],
    experiences: [],
    status: "Em Processo",
    rating: 3,
    internalNote: "Jovem compenetrado e com notas consistentes na escola secundária. Demonstrou interesse focado na área de estoque e expedição.",
    evaluator: "Carlos (Triagem)",
    evaluationDate: "2026-05-15"
  },
  {
    id: "3",
    cpf: "987.654.321-22",
    name: "Juliana Costa Silva",
    age: 19,
    gender: "Feminino",
    email: "juliana.costa@email.com",
    phone: "(11) 98888-2222",
    birthDate: "2007-03-22",
    cep: "06020-010",
    address: "Rua Jaguaribe",
    number: "88",
    neighborhood: "Jaguaribe",
    city: "Osasco",
    state: "SP",
    type: "ambos",
    objective: "Estudante técnica em busca de oportunidade para aplicar conhecimentos de Logística Intermediária e faturamento.",
    education: [
      {
        institution: "Etec de Osasco",
        level: "Ensino Técnico Cursando",
        status: "Concluído",
        period: "Técnico em Logística",
        conclusion: "2026-06"
      }
    ],
    languages: ["Inglês - Básico"],
    courses: ["Controles de Estoque", "Excel Avançado"],
    experiences: [
      {
        company: "Padaria Central de Osasco",
        role: "Auxiliar de Atendimento",
        current: false,
        duration: "6 meses"
      }
    ],
    status: "Contratado",
    rating: 5,
    internalNote: "Contratada com sucesso na empresa Logística Express.",
    evaluator: "Carlos (Triagem)",
    evaluationDate: "2026-04-12"
  },
  {
    id: "4",
    cpf: "234.567.890-11",
    name: "Marcos de Oliveira Santos",
    age: 19,
    gender: "Masculino",
    email: "marcos.osantos@email.com",
    phone: "(11) 98765-4321",
    birthDate: "2007-05-14",
    cep: "05423-010",
    address: "Avenida Rebouças",
    number: "4320",
    neighborhood: "Pinheiros",
    city: "São Paulo",
    state: "SP",
    type: "ambos",
    objective: "Estudante motivado em busca da primeira oportunidade profissional como Jovem Aprendiz na área administrativa. Tenho facilidade com tecnologia, pacote Office intermediário e muita vontade de aprender. Sou comunicativo e organizado.",
    education: [
      {
        institution: "Escola Estadual Professor João Cruz",
        level: "Ensino Médio Cursando",
        status: "Cursando",
        period: "3º Ano - Manhã",
        conclusion: "2026-11"
      }
    ],
    languages: ["Inglês - Básico"],
    courses: ["Pacote Office Intermediário"],
    experiences: [],
    status: "Disponível",
    rating: 4,
    internalNote: "Candidato cadastrado pelo portal candidato. Ativo e pronto para triagem interna.",
    evaluator: "Auto",
    evaluationDate: "2026-05-24"
  }
];

const INITIAL_VACANCIES: Vacancy[] = [
  {
    id: "850",
    title: "Auxiliar Administrativo Jovem Aprendiz",
    code: "VA-850",
    companyId: "comp-2",
    companyName: "Logística Express S.A.",
    city: "São Paulo",
    state: "SP",
    bairro: "Vila Leopoldina",
    type: "aprendiz",
    description: "Vaga destinada a jovens aprendizes para atuar no controle de entrada e saída de notas, digitalização de arquivos e controle de ponto de motoristas. Primeiro emprego.",
    requirements: [
      "Estar cursando ou ter concluído o Ensino Médio",
      "Disponibilidade para atuar na parte da manhã",
      "Gostar de rotinas de escritório"
    ],
    salary: "R$ 750,00 + Vale Transporte e Alimentação Local",
    workload: "4h diárias",
    status: "Pendente",
    createdDaysAgo: 0,
    urgency: true
  },
  {
    id: "842",
    title: "Estágio Comercial e ADM",
    code: "VA-842",
    companyId: "comp-1",
    companyName: "Tech Solutions BR",
    city: "São Paulo",
    state: "SP",
    bairro: "Pinheiros",
    type: "estagio",
    description: "Buscamos jovens talentos para integrar nossa equipe comercial e administrativa. O estagiário terá a oportunidade de vivenciar a rotina de uma tech em expansão, auxiliar em propostas, realizar preenchimento de CRM e contatos internos.",
    requirements: [
      "Ensino Superior Cursando em Administração, Marketing, Gestão ou correlatos",
      "Conhecimento básico de planilhas (Word e Excel)",
      "Boa redação e comunicação interpessoal"
    ],
    salary: "R$ 1.200,00 + VT",
    workload: "6h diárias (Manhã ou Tarde)",
    status: "Aberta",
    createdDaysAgo: 2,
    urgency: true
  },
  {
    id: "839",
    title: "Jovem Aprendiz Logística",
    code: "VA-839",
    companyId: "comp-2",
    companyName: "Logística Express S.A.",
    city: "Guarulhos",
    state: "SP",
    bairro: "Cumbica",
    type: "aprendiz",
    description: "Excelente oportunidade para ingressar no mercado de trabalho em uma das maiores operadoras de logística do país. O jovem realizará digitalização, cadastro em sistemas de estoque, controle de canhotas e arquivamento de guias.",
    requirements: [
      "Idade entre 14 e 24 anos",
      "Ensino Médio cursando ou completo",
      "Disponibilidade para atuar 4h ou 6h diárias",
      "Proatividade e vontade de crescer profissionalmente"
    ],
    salary: "R$ 850,00 + VT + Seguro Vida",
    workload: "6h diárias - Tarde",
    status: "Aberta",
    createdDaysAgo: 5,
    urgency: false
  },
  {
    id: "810",
    title: "Estágio Engenharia de Produção",
    code: "VA-810",
    companyId: "comp-3",
    companyName: "Indústrias XYZ",
    city: "Osasco",
    state: "SP",
    bairro: "Centro",
    type: "estagio",
    description: "Auxílio na análise de tempos e métodos produtivos na fábrica principal, mapeamento de processos e apoio na coleta de indicadores industriais.",
    requirements: [
      "Superior cursando a partir do 4º semestre de Engenharia de Produção, Mecânica ou Química",
      "Inglês básico",
      "Excel Avançado"
    ],
    salary: "R$ 1.600,00",
    workload: "6h diárias",
    status: "Concluída",
    createdDaysAgo: 15,
    urgency: false
  },
  {
    id: "855",
    title: "Estágio Marketing Digital",
    code: "VA-855",
    companyId: "comp-1",
    companyName: "Tech Solutions BR",
    city: "São Paulo",
    state: "SP",
    bairro: "Vila Madalena",
    type: "estagio",
    description: "Apoie o time de growth na criação de campanhas de e-mail marketing, acompanhamento de métricas de redes sociais e produção de material gráfico simples.",
    requirements: [
      "Cursando Marketing, Publicidade ou áreas afins",
      "Noções de ferramentas de design (Canva, Figma)",
      "Boa escrita"
    ],
    salary: "R$ 1.500,00 + VR + VT",
    workload: "6h diárias",
    status: "Em Triagem",
    createdDaysAgo: 4,
    urgency: false
  },
  {
    id: "856",
    title: "Jovem Aprendiz Administrativo",
    code: "VA-856",
    companyId: "comp-3",
    companyName: "Indústrias XYZ",
    city: "Osasco",
    state: "SP",
    bairro: "Jardim Mutinga",
    type: "aprendiz",
    description: "Aprenda rotinas de escritório, controle de planilhas de acesso à fábrica, e atendimento telefônico.",
    requirements: [
      "Ensino Médio em curso (Noturno)",
      "Vontade de aprender",
      "Conhecimentos básicos de informática"
    ],
    salary: "R$ 700,00",
    workload: "4h diárias (Manhã)",
    status: "Processo Final",
    createdDaysAgo: 10,
    urgency: false
  },
  {
    id: "857",
    title: "Estágio Financeiro",
    code: "VA-857",
    companyId: "comp-1",
    companyName: "Tech Solutions BR",
    city: "São Paulo",
    state: "SP",
    bairro: "Pinheiros",
    type: "estagio",
    description: "Atuar junto ao departamento financeiro, auxiliando no contas a pagar, receber, conciliação bancária e faturamento.",
    requirements: [
      "Cursando Ciências Contábeis, Administração ou Economia",
      "Excel Intermediário",
      "Organização e foco"
    ],
    salary: "R$ 1.300,00 + Benefícios",
    workload: "6h diárias",
    status: "Aberta",
    createdDaysAgo: 1,
    urgency: true
  },
  {
    id: "858",
    title: "Jovem Aprendiz Operações",
    code: "VA-858",
    companyId: "comp-2",
    companyName: "Logística Express S.A.",
    city: "Guarulhos",
    state: "SP",
    bairro: "Bonsucesso",
    type: "aprendiz",
    description: "Auxílio na separação e identificação de pequenos volumes, organização do layout de estoque e acompanhamento de inventário rotativo.",
    requirements: [
      "Ter entre 18 e 22 anos",
      "Fácil acesso a Guarulhos",
      "Disponibilidade tarde"
    ],
    salary: "R$ 900,00 + VT",
    workload: "6h diárias",
    status: "Pendente",
    createdDaysAgo: 0,
    urgency: false
  },
  {
    id: "859",
    title: "Estágio Suporte N1",
    code: "VA-859",
    companyId: "comp-1",
    companyName: "Tech Solutions BR",
    city: "São Paulo",
    state: "SP",
    bairro: "Pinheiros",
    type: "estagio",
    description: "Apoio ao time de suporte técnico, atendimento de chamados de usuários internos referentes a hardware, software e redes.",
    requirements: [
      "Cursando Redes, Ciência da Computação ou SI",
      "Noções de manutenção de computadores",
      "Pacote Office"
    ],
    salary: "R$ 1.100,00 + VT",
    workload: "6h diárias",
    status: "Em Triagem",
    createdDaysAgo: 5,
    urgency: true
  },
  {
    id: "860",
    title: "Estágio Desenvolvimento",
    code: "VA-860",
    companyId: "comp-1",
    companyName: "Tech Solutions BR",
    city: "Remoto",
    state: "SP",
    bairro: "Home Office",
    type: "estagio",
    description: "Atuar no desenvolvimento de novas features usando React e Node.js para os produtos internos da empresa.",
    requirements: [
      "Cursando área de tecnologia",
      "Noções de JavaScript e Git",
      "Conhecimento em React é um diferencial"
    ],
    salary: "R$ 1.800,00",
    workload: "6h diárias",
    status: "Cancelada",
    createdDaysAgo: 20,
    urgency: false
  },
  {
    id: "861",
    title: "Estágio Relacionamento INOVA",
    code: "VA-861",
    companyId: "comp-inova",
    companyName: "INOVA Intermediações",
    city: "São Paulo",
    state: "SP",
    bairro: "Paulista",
    type: "estagio",
    description: "Atendimento as empresas clientes e acompanhamento de contratos de integração de estágio e jovem aprendiz criados pelo INOVA.",
    requirements: [
      "Cursando Administração, Gestão de RH ou Relações Públicas",
      "Comunicação excelente",
      "Empatia e proatividade"
    ],
    salary: "R$ 1.400,00 + Benefícios Inova",
    workload: "6h diárias (Manhã)",
    status: "Aberta",
    createdDaysAgo: 1,
    urgency: false
  },
  {
    id: "862",
    title: "Jovem Aprendiz INOVA Tech",
    code: "VA-862",
    companyId: "comp-inova",
    companyName: "INOVA Intermediações",
    city: "São Paulo",
    state: "SP",
    bairro: "Paulista",
    type: "aprendiz",
    description: "Apoio ao time de desenvolvimento interno da plataforma de intermediação INOVA.",
    requirements: [
      "Ensino Médio e curso técnico em informática",
      "Interesse em programação"
    ],
    salary: "R$ 800,00 + Benefícios Inova",
    workload: "4h diárias",
    status: "Aberta",
    createdDaysAgo: 2,
    urgency: false
  }
];

const INITIAL_APPLICATIONS: Application[] = [
  {
    candidateCpf: "456.123.789-10", // Ana Luisa
    vacancyId: "842", // Estágio Comercial
    status: "Em Triagem",
    date: "2026-05-24",
    internalStatus: "Aprovado Triagem INOVA"
  },
  {
    candidateCpf: "123.456.789-45", // Carlos Eduardo
    vacancyId: "839", // Jovem Aprendiz Logistica
    status: "Pré-selecionado",
    date: "2026-05-25",
    internalStatus: "Aguardando Contato"
  },
  {
    candidateCpf: "987.654.321-22", // Juliana
    vacancyId: "839", // Logística
    status: "Contratado",
    date: "2026-05-12",
    internalStatus: "Vínculo Concluído"
  }
];

const INITIAL_COMPANIES: Company[] = [
  {
    id: "comp-1",
    name: "Tech Solutions BR",
    cnpj: "12.345.678/0001-90",
    city: "São Paulo",
    state: "SP",
    bairro: "Pinheiros",
    email: "rh@techsolutions.com.br",
    phone: "(11) 3214-5566",
    representative: "Mariana Alencar",
    supervisor: "Thiago Barbosa",
    status: "Ativo",
    logoUrl: "https://ui-avatars.com/api/?name=Tech+Solutions&background=2563eb&color=fff&size=128"
  },
  {
    id: "comp-2",
    name: "Logística Express S.A.",
    cnpj: "98.765.432/0001-11",
    city: "Guarulhos",
    state: "SP",
    bairro: "Cumbica",
    email: "carreiras@logexpress.com",
    phone: "(11) 2455-9000",
    representative: "Roberto Antunes",
    supervisor: "Clara Fonseca",
    status: "Ativo",
    logoUrl: "https://ui-avatars.com/api/?name=Logistica+Express&background=059669&color=fff&size=128"
  },
  {
    id: "comp-3",
    name: "Indústrias XYZ",
    cnpj: "33.444.555/0001-22",
    city: "Osasco",
    state: "SP",
    bairro: "Centro",
    email: "vagas@industriasxyz.com.br",
    phone: "(11) 3688-1234",
    representative: "Arthur Ramos",
    supervisor: "Marcos Lima",
    status: "Ativo",
    logoUrl: "https://ui-avatars.com/api/?name=XYZ&background=dc2626&color=fff&size=128"
  },
  {
    id: "comp-4",
    name: "Comercial Silva Ltda",
    cnpj: "98.765.432/0001-10",
    city: "Guarulhos",
    state: "SP",
    bairro: "Centro",
    email: "contato@comercialsilva.com.br",
    phone: "(11) 98765-4321",
    representative: "Roberto Silva",
    supervisor: "Ana Silva",
    status: "Pendente",
    logoUrl: "https://ui-avatars.com/api/?name=Silva&background=fbbf24&color=fff&size=128"
  },
  {
    id: "comp-inova",
    name: "INOVA Intermediações",
    cnpj: "00.111.222/0001-33",
    city: "São Paulo",
    state: "SP",
    bairro: "Paulista",
    email: "contato@inovatalentos.com.br",
    phone: "(11) 4002-8922",
    representative: "Diretoria",
    supervisor: "Coordenação",
    status: "Ativo",
    logoUrl: "https://ui-avatars.com/api/?name=INOVA&background=020617&color=fff&size=128"
  },
  {
    id: "comp-5",
    name: "Alpha Cursos e Treinamentos",
    cnpj: "44.555.666/0001-77",
    city: "Campinas",
    state: "SP",
    bairro: "Cambuí",
    email: "vagas@alphacursos.com",
    phone: "(19) 3232-4455",
    representative: "Juliana Mendes",
    supervisor: "Carlos Eduardo",
    status: "Ativo",
    logoUrl: "https://ui-avatars.com/api/?name=Alpha&background=8b5cf6&color=fff&size=128"
  },
  {
    id: "comp-6",
    name: "Construtora Horizonte",
    cnpj: "55.666.777/0001-88",
    city: "Santo André",
    state: "SP",
    bairro: "Campestre",
    email: "rh@horizonte.eng.br",
    phone: "(11) 4433-2211",
    representative: "Marcos Lima",
    supervisor: "Beatriz Nogueira",
    status: "Ativo",
    logoUrl: "https://ui-avatars.com/api/?name=Horizonte&background=ea580c&color=fff&size=128"
  },
  {
    id: "comp-7",
    name: "Global Saúde PMEs",
    cnpj: "88.999.000/0001-44",
    city: "São Bernardo do Campo",
    state: "SP",
    bairro: "Rudge Ramos",
    email: "parcerias@globalsaude.com.br",
    phone: "(11) 4888-5555",
    representative: "Fernanda Costa",
    supervisor: "Ricardo Alves",
    status: "Ativo",
    logoUrl: "https://ui-avatars.com/api/?name=Global+Saude&background=0284c7&color=fff&size=128"
  },
  {
    id: "comp-8",
    name: "Mercado Dois Irmãos",
    cnpj: "12.222.333/0001-11",
    city: "Guarulhos",
    state: "SP",
    bairro: "Vila Galvão",
    email: "gerencia@mdoisirmaos.com.br",
    phone: "(11) 2444-1111",
    representative: "João Silva",
    supervisor: "Maria Silva",
    status: "Pendente",
    logoUrl: "https://ui-avatars.com/api/?name=Mercado&background=d97706&color=fff&size=128"
  },
  {
    id: "comp-9",
    name: "Agência Digital Next",
    cnpj: "55.444.333/0001-22",
    city: "São Paulo",
    state: "SP",
    bairro: "Vila Madalena",
    email: "talentos@agencianext.com",
    phone: "(11) 3222-9988",
    representative: "Lucas Fernandes",
    supervisor: "Amanda Souza",
    status: "Ativo",
    logoUrl: "https://ui-avatars.com/api/?name=Next&background=7c3aed&color=fff&size=128"
  },
  {
    id: "comp-10",
    name: "Rede Farmácia Vital",
    cnpj: "22.333.444/0001-55",
    city: "Osasco",
    state: "SP",
    bairro: "Bussocaba",
    email: "rh@vitalfarma.com.br",
    phone: "(11) 3689-0000",
    representative: "Camila Rocha",
    supervisor: "Pedro Henrique",
    status: "Ativo",
    logoUrl: "https://ui-avatars.com/api/?name=Vital&background=10b981&color=fff&size=128"
  },
  {
    id: "comp-11",
    name: "Editora Moderna SP",
    cnpj: "66.777.888/0001-99",
    city: "São Paulo",
    state: "SP",
    bairro: "Lapa",
    email: "vagas@editoramoderna.com.br",
    phone: "(11) 3666-4444",
    representative: "Patrícia Lemos",
    supervisor: "José Carlos",
    status: "Pendente",
    logoUrl: "https://ui-avatars.com/api/?name=Moderna&background=e11d48&color=fff&size=128"
  }
];

const INITIAL_INSTITUTIONS: Institution[] = [
  {
    id: "inst-1",
    name: "Universidade Fictícia de São Paulo (UNISP)",
    cnpj: "55.666.777/0001-88",
    city: "São Paulo",
    state: "SP",
    representative: "Prof. Helena Martins",
    status: "Ativo",
    courses: ["Administração de Empresas", "Marketing", "Sistemas de Informação"]
  },
  {
    id: "inst-2",
    name: "Escola Estadual Professor João Cruz",
    cnpj: "10.200.300/0001-44",
    city: "São Paulo",
    state: "SP",
    representative: "Diretora Sandra Regina",
    status: "Ativo",
    courses: ["Ensino Médio Regular"]
  },
  {
    id: "inst-3",
    name: "Etec de Osasco",
    cnpj: "22.333.444/0001-55",
    city: "Osasco",
    state: "SP",
    representative: "Coordenador Lucas Melo",
    status: "Ativo",
    courses: ["Técnico em Logística", "Técnico em Administração", "Técnico em Informática"]
  },
  {
    id: "inst-4",
    name: "Instituto Federal de Educação, Ciência e Tecnologia",
    cnpj: "22.333.444/0001-66",
    city: "Campinas",
    state: "SP",
    representative: "Prof. Dr. Roberto Almeida",
    status: "Ativo",
    courses: ["Engenharia de Software", "Gestão de Recursos Humanos", "Logística"]
  },
  {
    id: "inst-5",
    name: "Centro Universitário das Américas",
    cnpj: "33.444.555/0001-77",
    city: "São Paulo",
    state: "SP",
    representative: "Reitor Carlos Eduardo Ferreira",
    status: "Ativo",
    courses: ["Direito", "Psicologia", "Ciências Contábeis", "Pedagogia"]
  },
  {
    id: "inst-6",
    name: "Escola Técnica Estadual (ETEC) Cidade Tiradentes",
    cnpj: "44.555.666/0001-88",
    city: "São Paulo",
    state: "SP",
    representative: "Diretor Fernando Costa",
    status: "Ativo",
    courses: ["Técnico em Administração", "Técnico em Logística"]
  },
  {
    id: "inst-7",
    name: "Colégio São Bento",
    cnpj: "66.777.888/0001-00",
    city: "São Caetano do Sul",
    state: "SP",
    representative: "Irmã Tereza de Jesus",
    status: "Pendente",
    courses: ["Ensino Médio Regular"]
  },
  {
    id: "inst-8",
    name: "Universidade Nova Geração",
    cnpj: "77.888.999/0001-11",
    city: "Santo André",
    state: "SP",
    representative: "Dr. Leandro Monteiro",
    status: "Ativo",
    courses: ["Arquitetura e Urbanismo", "Design Gráfico", "Engenharia Civil"]
  },
  {
    id: "inst-9",
    name: "Instituto Educar Mais",
    cnpj: "88.999.000/0001-22",
    city: "São Paulo",
    state: "SP",
    representative: "Profa. Luciana Castro",
    status: "Pendente",
    courses: ["Pedagogia", "Letras", "História", "Geografia"]
  },
  {
    id: "inst-10",
    name: "Centro de Formação Profissional do Comércio",
    cnpj: "99.000.111/0001-33",
    city: "Guarulhos",
    state: "SP",
    representative: "Ricardo Tavares",
    status: "Ativo",
    courses: ["Gestão de Vendas", "Atendimento ao Cliente", "Marketing Digital"]
  },
  {
    id: "inst-11",
    name: "Escola de Enfermagem Saúde Plena",
    cnpj: "10.111.222/0001-44",
    city: "Diadema",
    state: "SP",
    representative: "Enfermeira Mariana Lopes",
    status: "Ativo",
    courses: ["Técnico em Enfermagem", "Especialização em Instrumentação Cirúrgica"]
  },
  {
    id: "inst-12",
    name: "Faculdade Tech Brasil",
    cnpj: "42.111.333/0001-90",
    city: "São Paulo",
    state: "SP",
    representative: "Felipe Rodrigues",
    status: "Ativo",
    courses: ["Ciência da Computação", "Engenharia de Dados", "Inteligência Artificial"]
  }
];

const INITIAL_AUDIT_LOGS: AuditLog[] = [
  {
    id: "log-1",
    type: "Vínculo de Vaga",
    description: "Candidato Ana Luisa Ferreira vinculada à Vaga #842 (Estágio Comercial) para triagem.",
    date: "2026-05-24 09:12:44",
    operator: "Carlos Eduardo (Equipe INOVA)"
  },
  {
    id: "log-2",
    type: "Contratação",
    description: "Vínculo #1092 formalizado para Marcos de Oliveira Santos na empresa Tech Solutions.",
    date: "2026-05-22 14:35:10",
    operator: "Regina Ramos (Diretora)"
  },
  {
    id: "log-3",
    type: "Cadastro Vaga",
    description: "Vaga #VA-842 (Estágio Comercial e ADM) criada por Tech Solutions BR.",
    date: "2026-05-24 08:30:15",
    operator: "Mariana Alencar (RH - Tech Solutions)"
  },
  {
    id: "log-4",
    type: "Atualização Currículo",
    description: "Marcos de Oliveira Santos atualizou seu objetivo e dados de endereço.",
    date: "2026-05-26 10:45:00",
    operator: "Marcos (Candidato)"
  }
];

const INITIAL_REPORTS: ExportReport[] = [
  {
    id: "rep-1",
    name: "Banco_Curriculos_Vila_Mariana",
    type: "Currículos Filtrados",
    format: "CSV",
    date: "26/05/2026",
    filters: "Bairro: Vila Mariana, Idade: 18-24",
    recordsCount: 45
  },
  {
    id: "rep-2",
    name: "Interessados_Vaga_Comercial_842",
    type: "Candidatos por Vaga",
    format: "XLSX",
    date: "25/05/2026",
    filters: "Vaga ID: #842",
    recordsCount: 15
  },
  {
    id: "rep-3",
    name: "Vagas_Ativas_Estagio",
    type: "Vagas Ativas",
    format: "CSV",
    date: "24/05/2026",
    filters: "Tipo: Estágio, Status: Aberta",
    recordsCount: 32
  }
];

const INITIAL_ANNOUNCEMENTS: Announcement[] = [
  {
    id: "anc-1",
    title: "Abertura de Novas Vagas para o 2º Semestre",
    summary: "Se prepare para um boom de oportunidades em administração, teleatendimento e logística.",
    content: "O INOVA está firmando novas parcerias com as principais indústrias e empresas de serviços da capital. Recomendamos a todos os candidatos manterem seus dados acadêmicos e e-mails sempre atualizados. Lembre-se, o comprovante escolar é obrigatório para estagiários e aprendizes.",
    targetRole: "all",
    date: "25/05/2026"
  },
  {
    id: "anc-2",
    title: "Prazo Uniforme para Termos de Compromissos",
    summary: "Atenção Empresas: Os prazos para entrega de TCE sofreram alterações estaduais importantes.",
    content: "Para evitar o cancelamento ou atraso no início de novos estagiários ou aprendizes, o envio de contratos assinados (Empresa + Estudante + Instituição) deve respeitar o prazo antecedente de 10 dias úteis da data de admissão real.",
    targetRole: "empresa",
    date: "24/05/2026"
  },
  {
    id: "anc-3",
    title: "Validação Escolar de Frequência Mandatória",
    summary: "Atenção Alunos: Declaração escolar atualizada deve ser anexada neste mês.",
    content: "Como jovem aprendiz ou estagiário do programa INOVA, sua frequência e matrícula ativa são regulamentares. Entre nas configurações da conta e anexe seu atestado de matrícula do trimestre vigente sob a pena de suspensão de encaminhamentos.",
    targetRole: "candidato",
    date: "26/05/2026"
  }
];

export interface InovaDb {
  candidates: Candidate[];
  vacancies: Vacancy[];
  applications: Application[];
  companies: Company[];
  institutions: Institution[];
  auditLogs: AuditLog[];
  reports: ExportReport[];
  announcements: Announcement[];
  contracts?: Contract[];
  tceTemplate?: string;
}

export interface Contract {
  id: string; // e.g. "TCE-1092"
  type: 'TCE' | 'TCR' | 'Convenio';
  candidateCpf: string;
  candidateName: string;
  companyId: string;
  companyName: string;
  institutionId?: string;
  institutionName: string;
  vacancyId?: string;
  vacancyTitle?: string;
  startDate: string;
  endDate: string;
  durationMonths: number;
  stipend?: string; // Bolsa Auxílio
  transportation?: string; // Auxílio Transporte
  insuranceCompany?: string; // Seguradora
  insurancePolicy?: string; // Apólice de Seguro
  status: 'Aguardando Assinaturas' | 'Ativo' | 'Em Renovação' | 'Encerrado';
  signedByCandidate: boolean;
  signedByCompany: boolean;
  signedByInstitution: boolean;
  dateCreated: string;
}

const INITIAL_CONTRACTS: Contract[] = [
  {
    id: "TCE-1092",
    type: 'TCE',
    candidateCpf: "456.123.789-10",
    candidateName: "Ana Luisa Ferreira",
    companyId: "comp-1",
    companyName: "Tech Solutions BR",
    institutionId: "inst-1",
    institutionName: "Universidade Fictícia de São Paulo (UNISP)",
    vacancyId: "842",
    vacancyTitle: "Estágio Comercial e ADM",
    startDate: "20/10/2023",
    endDate: "20/04/2024",
    durationMonths: 6,
    stipend: "R$ 1.200,00 / mês",
    transportation: "R$ 200,00 / mês",
    insuranceCompany: "Previsul Seguros",
    insurancePolicy: "A-987623-B",
    status: 'Aguardando Assinaturas',
    signedByCandidate: true,
    signedByCompany: false,
    signedByInstitution: false,
    dateCreated: "2023-10-18"
  },
  {
    id: "TCE-2026",
    type: 'TCE',
    candidateCpf: "123.456.789-00",
    candidateName: "Guilherme Augusto Silva",
    companyId: "comp-1",
    companyName: "Tech Solutions BR",
    institutionId: "inst-1",
    institutionName: "Universidade Fictícia de São Paulo (UNISP)",
    vacancyId: "842",
    vacancyTitle: "Estágio de Desenvolvimento Web",
    startDate: "15/06/2024",
    endDate: "15/06/2026",
    durationMonths: 24,
    stipend: "R$ 1.500,00 / mês",
    transportation: "R$ 220,00 / mês",
    insuranceCompany: "Mapfre Seguros",
    insurancePolicy: "M-481943-Y",
    status: 'Ativo',
    signedByCandidate: true,
    signedByCompany: true,
    signedByInstitution: true,
    dateCreated: "2024-06-01"
  },
  {
    id: "TCE-9041",
    type: 'TCE',
    candidateCpf: "987.654.321-11",
    candidateName: "Juliana Mendes Ribeiro",
    companyId: "comp-2",
    companyName: "Indústria XYZ",
    institutionId: "inst-2",
    institutionName: "Escola Estadual Professor João Cruz",
    vacancyId: "839",
    vacancyTitle: "Estágio de Design Digital",
    startDate: "20/05/2026",
    endDate: "20/11/2026",
    durationMonths: 6,
    stipend: "R$ 1.100,00 / mês",
    transportation: "R$ 180,00 / mês",
    insuranceCompany: "Suhai Seguradora",
    insurancePolicy: "S-504938-X",
    status: 'Aguardando Assinaturas',
    signedByCandidate: true,
    signedByCompany: false,
    signedByInstitution: false,
    dateCreated: "2026-05-15"
  },
  {
    id: "TCR-842",
    type: 'TCR',
    candidateCpf: "234.567.890-11", // Marcos de Oliveira Santos
    candidateName: "Marcos de Oliveira Santos",
    companyId: "comp-2",
    companyName: "Indústria XYZ",
    institutionId: "inst-2",
    institutionName: "Escola Estadual Professor João Cruz",
    vacancyId: "839",
    vacancyTitle: "Jovem Aprendiz Logística",
    startDate: "01/08/2023",
    endDate: "01/08/2024",
    durationMonths: 12,
    stipend: "R$ 950,00 / mês",
    transportation: "R$ 150,00 / mês",
    insuranceCompany: "Porto Seguro",
    insurancePolicy: "987.218.00-11",
    status: 'Ativo',
    signedByCandidate: true,
    signedByCompany: true,
    signedByInstitution: true,
    dateCreated: "2023-07-28"
  }
];

const DEFAULT_TCE_TEMPLATE = `TERMO DE COMPROMISSO DE ESTÁGIO (TCE) - PORTAL INOVA

Este instrumento regula as condições de estágio com base na Lei Federal (Brasil) nº 11.788, de 25 de Setembro de 2008:

CLÁUSULA PRIMEIRA - Das Atividades e Plano de Trabalho:
As atividades práticas de estágio acordadas entre a CONCEDENTE e o ESTUDANTE deverão obrigatoriamente ser correlatas com a grade curricular do curso ministrado pela INSTITUIÇÃO DE ENSINO, com aval pedagógico explícito.

CLÁUSULA SEGUNDA - Do Horário e Jornada:
A jornada de atividades práticas concordada não poderá ultrapassar o teto de 6 (seis) horas diárias e 30 (trinta) horas semanais, devendo haver compatibilidade integral com o horário escolar do aluno.

CLÁUSULA TERCEIRA - Da Bolsa-Auxílio e Transporte:
Fica pactuado o pagamento regular de uma parcela de bolsa-auxílio pecuniária mensal, bem como o fornecimento antecipado de auxílio-transporte para os deslocamentos necessários.

CLÁUSULA QUARTA - Do Seguro contra Acidentes Pessoais:
A CONCEDENTE manterá apólice vigente de seguro de acidentes pessoais em favor do estagiário, cujas referências constam do registro cadastral deste contrato intermediado.

CLÁUSULA QUINTA - Do Recesso e Férias:
Fica assegurado o recesso anual remunerado proporcional de 30 dias para cada 12 meses de estágio, usufruído preferencialmente no recesso de aulas escolares.`;

// Database state accessor functions
export function getDbData(): InovaDb {
  if (typeof window === 'undefined') {
    return {
      candidates: INITIAL_CANDIDATES,
      vacancies: INITIAL_VACANCIES,
      applications: INITIAL_APPLICATIONS,
      companies: INITIAL_COMPANIES,
      institutions: INITIAL_INSTITUTIONS,
      auditLogs: INITIAL_AUDIT_LOGS,
      reports: INITIAL_REPORTS,
      announcements: INITIAL_ANNOUNCEMENTS,
      contracts: INITIAL_CONTRACTS,
      tceTemplate: DEFAULT_TCE_TEMPLATE
    };
  }

  const stored = localStorage.getItem('inova_db_v3');
  if (!stored) {
    const defaultDb: InovaDb = {
      candidates: INITIAL_CANDIDATES,
      vacancies: INITIAL_VACANCIES,
      applications: INITIAL_APPLICATIONS,
      companies: INITIAL_COMPANIES,
      institutions: INITIAL_INSTITUTIONS,
      auditLogs: INITIAL_AUDIT_LOGS,
      reports: INITIAL_REPORTS,
      announcements: INITIAL_ANNOUNCEMENTS,
      contracts: INITIAL_CONTRACTS,
      tceTemplate: DEFAULT_TCE_TEMPLATE
    };
    localStorage.setItem('inova_db_v3', JSON.stringify(defaultDb));
    return defaultDb;
  }

  try {
    const parsedData = JSON.parse(stored) as InovaDb;
    let hasChanges = false;
    if (!parsedData.contracts) {
      parsedData.contracts = INITIAL_CONTRACTS;
      hasChanges = true;
    }
    if (!parsedData.tceTemplate) {
      parsedData.tceTemplate = DEFAULT_TCE_TEMPLATE;
      hasChanges = true;
    }
    if (hasChanges) {
      localStorage.setItem('inova_db_v3', JSON.stringify(parsedData));
    }
    return parsedData;
  } catch (e) {
    console.error("Erro ao ler banco do localStorage", e);
    return {
      candidates: INITIAL_CANDIDATES,
      vacancies: INITIAL_VACANCIES,
      applications: INITIAL_APPLICATIONS,
      companies: INITIAL_COMPANIES,
      institutions: INITIAL_INSTITUTIONS,
      auditLogs: INITIAL_AUDIT_LOGS,
      reports: INITIAL_REPORTS,
      announcements: INITIAL_ANNOUNCEMENTS,
      contracts: INITIAL_CONTRACTS,
      tceTemplate: DEFAULT_TCE_TEMPLATE
    };
  }
}

export function saveDbData(data: ReturnType<typeof getDbData>) {
  if (typeof window === 'undefined') return;
  localStorage.setItem('inova_db_v3', JSON.stringify(data));
  
  // Trigger general storage event for reactivity
  window.dispatchEvent(new Event('inova_db_updated'));
}

export function getTceTemplate(): string {
  return getDbData().tceTemplate || DEFAULT_TCE_TEMPLATE;
}

export function saveTceTemplate(text: string) {
  const db = getDbData();
  db.tceTemplate = text;
  saveDbData(db);
}

export function resetDatabase() {
  if (typeof window === 'undefined') return;
  localStorage.removeItem('inova_db_v3');
  window.dispatchEvent(new Event('inova_db_updated'));
}

// Higher level API functions
export function getCandidates(): Candidate[] {
  return getDbData().candidates;
}

export function getCandidateByCpf(cpf: string): Candidate | undefined {
  return getDbData().candidates.find(c => c.cpf === cpf || c.id === cpf);
}

export function updateCandidateResume(candidateData: Partial<Candidate> & { cpf: string }) {
  const db = getDbData();
  const index = db.candidates.findIndex(c => c.cpf === candidateData.cpf);
  
  if (index !== -1) {
    db.candidates[index] = {
      ...db.candidates[index],
      ...candidateData,
      status: db.candidates[index].status === 'Incompleto' ? 'Disponível' : db.candidates[index].status
    } as Candidate;
  } else {
    // Register new candidate
    const newCandidate: Candidate = {
      id: String(db.candidates.length + 1),
      cpf: candidateData.cpf,
      name: candidateData.name || "Candidato Sem Nome",
      age: candidateData.age || 18,
      gender: candidateData.gender || "Não especificado",
      email: candidateData.email || "",
      phone: candidateData.phone || "",
      birthDate: candidateData.birthDate || "",
      cep: candidateData.cep || "",
      address: candidateData.address || "",
      number: candidateData.number || "",
      neighborhood: candidateData.neighborhood || "",
      city: candidateData.city || "",
      state: candidateData.state || "",
      type: candidateData.type || "ambos",
      objective: candidateData.objective || "",
      education: candidateData.education || [],
      languages: candidateData.languages || [],
      courses: candidateData.courses || [],
      experiences: candidateData.experiences || [],
      status: "Disponível",
      rating: 0
    };
    db.candidates.push(newCandidate);
  }

  // Register in audit
  db.auditLogs.unshift({
    id: `log-${Date.now()}`,
    type: "Atualização Currículo",
    description: `Currículo de ${candidateData.name || 'Marcos de Oliveira Santos'} atualizado via portal.`,
    date: new Date().toISOString().replace('T', ' ').substring(0, 19),
    operator: candidateData.name || "Marcos (Candidato)"
  });

  saveDbData(db);
}

export function getVacancies(): Vacancy[] {
  return getDbData().vacancies;
}

export function getVacancyById(id: string): Vacancy | undefined {
  return getDbData().vacancies.find(v => v.id === id);
}

export function updateVacancyStatus(id: string, newStatus: Vacancy['status']) {
  const db = getDbData();
  const vIndex = db.vacancies.findIndex(v => v.id === id);
  if (vIndex !== -1) {
    db.vacancies[vIndex].status = newStatus;
    saveDbData(db);
  }
}

export function updateVacancy(id: string, updates: Partial<Vacancy>) {
  const db = getDbData();
  const vIndex = db.vacancies.findIndex(v => v.id === id);
  if (vIndex !== -1) {
    db.vacancies[vIndex] = { ...db.vacancies[vIndex], ...updates };
    saveDbData(db);
  }
}

export function addVacancy(vacancy: Omit<Vacancy, 'id' | 'code' | 'createdDaysAgo'>) {
  const db = getDbData();
  const newId = String(Number(db.vacancies[db.vacancies.length - 1]?.id || '800') + 3);
  const newVacancy: Vacancy = {
    ...vacancy,
    id: newId,
    code: `VA-${newId}`,
    createdDaysAgo: 0
  };
  
  db.vacancies.unshift(newVacancy);

  db.auditLogs.unshift({
    id: `log-${Date.now()}`,
    type: "Nova Vaga",
    description: `Nova vaga #${newId} (${vacancy.title}) criada para a empresa ${vacancy.companyName}.`,
    date: new Date().toISOString().replace('T', ' ').substring(0, 19),
    operator: vacancy.companyName
  });

  saveDbData(db);
  return newVacancy;
}

export function getApplications(): Application[] {
  return getDbData().applications;
}

export function applyToVacancy(cpf: string, vacancyId: string) {
  const db = getDbData();
  const alreadyApplied = db.applications.find(app => app.candidateCpf === cpf && app.vacancyId === vacancyId);
  
  if (alreadyApplied) return;

  const candidate = db.candidates.find(c => c.cpf === cpf);
  const vacancy = db.vacancies.find(v => v.id === vacancyId);

  db.applications.unshift({
    candidateCpf: cpf,
    vacancyId,
    status: 'Inscrito',
    date: new Date().toISOString().split('T')[0],
    internalStatus: 'Aguardando Contato'
  });

  db.auditLogs.unshift({
    id: `log-${Date.now()}`,
    type: "Candidatura",
    description: `${candidate?.name || 'Candidato'} manifestou interesse na vaga #${vacancyId} (${vacancy?.title || 'Vaga'}).`,
    date: new Date().toISOString().replace('T', ' ').substring(0, 19),
    operator: candidate?.name || "Candidato"
  });

  saveDbData(db);
}

export function linkCandidateToVacancy(cpf: string, vacancyId: string, customStatus?: Application['status']) {
  const db = getDbData();
  const candidate = db.candidates.find(c => c.cpf === cpf);
  const vacancy = db.vacancies.find(v => v.id === vacancyId);

  const appIndex = db.applications.findIndex(app => app.candidateCpf === cpf && app.vacancyId === vacancyId);
  const statusToSet = customStatus || 'Em Triagem';

  if (appIndex !== -1) {
    db.applications[appIndex].status = statusToSet;
    db.applications[appIndex].internalStatus = statusToSet === 'Vinculado' ? 'TCE Emitido / Aguardando Assinatura' : 'Selecionado na Triagem INOVA';
  } else {
    db.applications.unshift({
      candidateCpf: cpf,
      vacancyId,
      status: statusToSet,
      date: new Date().toISOString().split('T')[0],
      internalStatus: statusToSet === 'Vinculado' ? 'TCE Emitido / Aguardando Assinatura' : 'Selecionado na Triagem INOVA'
    });
  }

  db.auditLogs.unshift({
    id: `log-${Date.now()}`,
    type: "Vínculo de Vaga",
    description: `Operador INOVA vinculou ${candidate?.name || 'Candidato'} à vaga de ${vacancy?.title || 'Vaga'} (#${vacancyId}) como ${statusToSet}.`,
    date: new Date().toISOString().replace('T', ' ').substring(0, 19),
    operator: "Carlos (Backoffice)"
  });

  saveDbData(db);
}

export function updateApplicationStage(cpf: string, vacancyId: string, status: Application['status'], internalStatus?: string) {
  const db = getDbData();
  const appIndex = db.applications.findIndex(app => app.candidateCpf === cpf && app.vacancyId === vacancyId);

  if (appIndex !== -1) {
    db.applications[appIndex].status = status;
    if (internalStatus) {
      db.applications[appIndex].internalStatus = internalStatus;
    } else {
      if (status === 'Contratado') {
        db.applications[appIndex].internalStatus = 'Vínculo Concluído';
        
        // Also update candidate status
        const candIndex = db.candidates.findIndex(c => c.cpf === cpf);
        if (candIndex !== -1) {
          db.candidates[candIndex].status = 'Contratado';
        }
      } else if (status === 'Vinculado') {
        db.applications[appIndex].internalStatus = 'TCE Emitido / Aguardando Assinatura';
        
        if (!db.contracts) db.contracts = INITIAL_CONTRACTS;
        const contractExists = db.contracts.some(c => c.candidateCpf === cpf && c.vacancyId === vacancyId);
        if (!contractExists) {
          const candidate = db.candidates.find(c => c.cpf === cpf);
          const vacancy = db.vacancies.find(v => v.id === vacancyId);
          if (candidate) {
            const educationWithId = candidate.education.find(e => e.institutionId);
            const institutionId = educationWithId?.institutionId || "inst-1";
            const institution = db.institutions.find(i => i.id === institutionId) || db.institutions[0];
            const companyId = vacancy?.companyId || "comp-1";
            const company = db.companies.find(c => c.id === companyId) || db.companies[0];
            const prefix = vacancy?.type === 'aprendiz' ? 'TCA' : 'TCE';
            const docId = `${prefix}-${Math.floor(100 + Math.random() * 900)}`;

            db.contracts.unshift({
              id: docId,
              type: vacancy?.type === 'aprendiz' ? 'TCR' : 'TCE',
              candidateCpf: candidate.cpf,
              candidateName: candidate.name,
              companyId: company.id,
              companyName: company.name,
              institutionId: institution?.id || "inst-1",
              institutionName: institution?.name || "Universidade Fictícia de São Paulo (UNISP)",
              vacancyId: vacancyId,
              vacancyTitle: vacancy?.title || "Estágio Profissional",
              startDate: new Date().toLocaleDateString('pt-BR'),
              endDate: new Date(Date.now() + 6 * 30 * 24 * 60 * 60 * 1000).toLocaleDateString('pt-BR'),
              durationMonths: vacancy?.type === 'aprendiz' ? 12 : 6,
              stipend: vacancy?.salary || "R$ 1.200,00 / mês",
              transportation: "R$ 150,00 / mês",
              insuranceCompany: "Sura Seguradora",
              insurancePolicy: `AP-${Math.floor(100000 + Math.random() * 900000)}`,
              status: 'Aguardando Assinaturas',
              signedByCandidate: false,
              signedByCompany: false,
              signedByInstitution: false,
              dateCreated: new Date().toISOString().split('T')[0]
            });
          }
        }
      }
    }

    const candidate = db.candidates.find(c => c.cpf === cpf);
    const vacancy = db.vacancies.find(v => v.id === vacancyId);

    db.auditLogs.unshift({
      id: `log-${Date.now()}`,
      type: "Alteração de Estágio",
      description: `Funil da Vaga #${vacancyId}: status de ${candidate?.name || 'Candidato'} alterado para "${status}".`,
      date: new Date().toISOString().replace('T', ' ').substring(0, 19),
      operator: "Carlos (Backoffice)"
    });

    saveDbData(db);
  }
}

export function removeApplication(cpf: string, vacancyId: string) {
  const db = getDbData();
  db.applications = db.applications.filter(app => !(app.candidateCpf === cpf && app.vacancyId === vacancyId));
  
  db.auditLogs.unshift({
    id: `log-${Date.now()}`,
    type: "Desvincular",
    description: `Candidato CPF ${cpf} foi desvinculado da vaga #${vacancyId}.`,
    date: new Date().toISOString().replace('T', ' ').substring(0, 19),
    operator: "Carlos (Backoffice)"
  });

  saveDbData(db);
}

export function evaluateCandidateResume(cpf: string, rating: number, note: string) {
  const db = getDbData();
  const candIndex = db.candidates.findIndex(c => c.cpf === cpf);

  if (candIndex !== -1) {
    db.candidates[candIndex].rating = rating;
    db.candidates[candIndex].internalNote = note;
    db.candidates[candIndex].evaluator = "Carlos (Triagem)";
    db.candidates[candIndex].evaluationDate = new Date().toISOString().split('T')[0];

    db.auditLogs.unshift({
      id: `log-${Date.now()}`,
      type: "Avaliação Currículo",
      description: `Currículo de ${db.candidates[candIndex].name} avaliado com ${rating} estrelas por Carlos.`,
      date: new Date().toISOString().replace('T', ' ').substring(0, 19),
      operator: "Carlos (Triagem)"
    });

    saveDbData(db);
  }
}

export function getCompanies(): Company[] {
  return getDbData().companies;
}

export function addCompany(company: Omit<Company, 'id'>) {
  const db = getDbData();
  const id = `comp-${Date.now()}`;
  db.companies.push({ ...company, id });
  db.auditLogs.unshift({
    id: `log-${Date.now()}`,
    type: "Cadastro de Empresa",
    description: `Nova empresa "${company.name}" foi cadastrada com status "${company.status}".`,
    date: new Date().toISOString().replace('T', ' ').substring(0, 19),
    operator: "Admin (Backoffice)"
  });
  saveDbData(db);
}

export function updateCompanyStatus(companyId: string, status: Company['status']) {
  const db = getDbData();
  const compIndex = db.companies.findIndex(c => c.id === companyId);
  if (compIndex !== -1) {
    db.companies[compIndex].status = status;
    db.auditLogs.unshift({
      id: `log-${Date.now()}`,
      type: "Aprovação Empresa",
      description: `Status da empresa ${db.companies[compIndex].name} alterado para "${status}".`,
      date: new Date().toISOString().replace('T', ' ').substring(0, 19),
      operator: "Admin (Backoffice)"
    });
    saveDbData(db);
  }
}

export function getInstitutions(): Institution[] {
  return getDbData().institutions;
}

export function getInstitutionById(id: string): Institution | undefined {
  return getDbData().institutions.find(i => i.id === id);
}

export function addInstitution(institution: Omit<Institution, 'id'>) {
  const db = getDbData();
  const newId = `inst-${db.institutions.length + 1}`;
  
  db.institutions.unshift({
    ...institution,
    id: newId
  });

  db.auditLogs.unshift({
    id: `log-${Date.now()}`,
    type: "Cadastro de Instituição",
    description: `Nova instituição "${institution.name}" foi cadastrada com status "${institution.status}".`,
    date: new Date().toISOString().replace('T', ' ').substring(0, 19),
    operator: "Admin (Backoffice)"
  });
  saveDbData(db);
}

export function updateInstitutionStatus(institutionId: string, status: Institution['status']) {
  const db = getDbData();
  const instIndex = db.institutions.findIndex(i => i.id === institutionId);
  if (instIndex !== -1) {
    db.institutions[instIndex].status = status;
    
    db.auditLogs.unshift({
      id: `log-${Date.now()}`,
      type: "Aprovação Instituição",
      description: `Status da instituição ${db.institutions[instIndex].name} alterado para "${status}".`,
      date: new Date().toISOString().replace('T', ' ').substring(0, 19),
      operator: "Admin (Backoffice)"
    });
    saveDbData(db);
  }
}

export function getAuditLogs(): AuditLog[] {
  return getDbData().auditLogs;
}

export function getExports(): ExportReport[] {
  return getDbData().reports;
}

export function generateExportReport(name: string, type: string, format: 'CSV' | 'XLSX', filters: string, count: number) {
  const db = getDbData();
  const newReport: ExportReport = {
    id: `rep-${Date.now()}`,
    name: name.trim().replace(/\s+/g, '_'),
    type,
    format,
    date: new Date().toLocaleDateString('pt-BR'),
    filters,
    recordsCount: count
  };

  db.reports.unshift(newReport);
  db.auditLogs.unshift({
    id: `log-${Date.now()}`,
    type: "Exportação Dados",
    description: `Relatório "${name}" exportado em formato ${format} com ${count} registros.`,
    date: new Date().toISOString().replace('T', ' ').substring(0, 19),
    operator: "Carlos (Backoffice)"
  });

  saveDbData(db);
  return newReport;
}

export function getAnnouncements(): Announcement[] {
  return getDbData().announcements;
}

export function getContracts(): Contract[] {
  return getDbData().contracts || [];
}

export function getContractById(id: string): Contract | undefined {
  return getContracts().find(c => c.id === id);
}

export function generateContractForCandidate(
  cpf: string, 
  vacancyId: string, 
  additionalData?: Partial<Contract>
): Contract {
  const db = getDbData();
  const candidate = db.candidates.find(c => c.cpf === cpf);
  const vacancy = db.vacancies.find(v => v.id === vacancyId);
  
  if (!candidate) {
    throw new Error(`Candidate with CPF ${cpf} not found`);
  }
  
  // Find institution from candidate's education
  const educationWithId = candidate.education.find(e => e.institutionId);
  const institutionId = educationWithId?.institutionId || "inst-1";
  const institution = db.institutions.find(i => i.id === institutionId) || db.institutions[0];
  
  // Find company
  const companyId = vacancy?.companyId || "comp-1";
  const company = db.companies.find(c => c.id === companyId) || db.companies[0];

  const prefix = vacancy?.type === 'aprendiz' ? 'TCA' : 'TCE';
  const docId = `${prefix}-${Math.floor(100 + Math.random() * 900)}`;

  const newContract: Contract = {
    id: docId,
    type: vacancy?.type === 'aprendiz' ? 'TCR' : 'TCE',
    candidateCpf: candidate.cpf,
    candidateName: candidate.name,
    companyId: company.id,
    companyName: company.name,
    institutionId: institution?.id || "inst-1",
    institutionName: institution?.name || "Universidade Fictícia de São Paulo (UNISP)",
    vacancyId: vacancyId,
    vacancyTitle: vacancy?.title || "Estágio Profissional",
    startDate: new Date().toLocaleDateString('pt-BR'),
    endDate: new Date(Date.now() + 6 * 30 * 24 * 60 * 60 * 1000).toLocaleDateString('pt-BR'), // 6 months standard
    durationMonths: vacancy?.type === 'aprendiz' ? 12 : 6,
    stipend: vacancy?.salary || "R$ 1.200,00 / mês",
    transportation: "R$ 150,00 / mês",
    insuranceCompany: "Sura Seguradora",
    insurancePolicy: `AP-${Math.floor(100000 + Math.random() * 900000)}`,
    status: 'Aguardando Assinaturas',
    signedByCandidate: false,
    signedByCompany: false,
    signedByInstitution: false,
    dateCreated: new Date().toISOString().split('T')[0],
    ...additionalData
  };

  if (!db.contracts) {
    db.contracts = INITIAL_CONTRACTS;
  }
  db.contracts.unshift(newContract);
  
  // Log this creation
  db.auditLogs.unshift({
    id: `log-${Date.now()}`,
    type: "Documentação",
    description: `Contrato ${docId} gerado para ${candidate.name} na empresa ${company.name}`,
    date: new Date().toISOString().replace('T', ' ').substring(0, 19),
    operator: "Carlos (Backoffice)"
  });

  saveDbData(db);
  return newContract;
}

export function signContract(
  contractId: string, 
  role: 'candidate' | 'company' | 'institution'
): Contract | undefined {
  const db = getDbData();
  if (!db.contracts) {
    db.contracts = INITIAL_CONTRACTS;
  }
  const index = db.contracts.findIndex(c => c.id === contractId);
  
  if (index !== -1) {
    const contract = db.contracts[index];
    if (role === 'candidate') contract.signedByCandidate = true;
    if (role === 'company') contract.signedByCompany = true;
    if (role === 'institution') contract.signedByInstitution = true;

    // If fully signed, transition status to active!
    if (contract.signedByCandidate && contract.signedByCompany && contract.signedByInstitution) {
      contract.status = 'Ativo';
      
      // Update application stage of this candidate to 'Contratado'
      const appIndex = db.applications.findIndex(a => a.candidateCpf === contract.candidateCpf && a.vacancyId === contract.vacancyId);
      if (appIndex !== -1) {
        db.applications[appIndex].status = 'Contratado';
        db.applications[appIndex].internalStatus = 'Contratado e Assinado';
      }
      
      // Update candidate status to 'Contratado'
      const candIndex = db.candidates.findIndex(c => c.cpf === contract.candidateCpf);
      if (candIndex !== -1) {
        db.candidates[candIndex].status = 'Contratado';
      }
    }

    db.contracts[index] = contract;
    
    // Log signature
    db.auditLogs.unshift({
      id: `log-${Date.now()}`,
      type: "Assinatura Digital",
      description: `Contrato ${contractId} assinado pelo ${role === 'candidate' ? 'Candidato' : role === 'company' ? 'Empresa' : 'Instituição de Ensino'}.`,
      date: new Date().toISOString().replace('T', ' ').substring(0, 19),
      operator: role === 'candidate' ? contract.candidateName : "Carlos (Backoffice)"
    });

    db.auditLogs.unshift({
      id: `log-notif-${Date.now()}`,
      type: "Notificação",
      description: `Contrato ${contractId} atualizado no sistema de triagem.`,
      date: new Date().toISOString().replace('T', ' ').substring(0, 19),
      operator: "Mecanismo de Alertas"
    });

    saveDbData(db);
    return contract;
  }
  return undefined;
}

export interface BackofficeAlert {
  id: string;
  contractId: string;
  type: 'expiry' | 'pending_signature';
  title: string;
  message: string;
  severity: 'high' | 'medium' | 'info';
  candidateName: string;
  companyName: string;
  daysDiff: number; // days remaining for expiry, or days pending for signature
  dateCreatedOn?: string;
  expiringOn?: string;
}

export function getBackofficeNotifications(): BackofficeAlert[] {
  const contracts = getContracts();
  const alerts: BackofficeAlert[] = [];
  
  // Set today using standard time OR simulated 2026
  let today = new Date();
  const minDate = new Date("2026-05-28T00:00:00Z");
  if (today < minDate) {
    today = minDate;
  }

  const parseDDMMYYYY = (dateStr: string): Date => {
    const parts = dateStr.trim().split('/');
    if (parts.length === 3) {
      const day = parseInt(parts[0], 10);
      const month = parseInt(parts[1], 10) - 1;
      const year = parseInt(parts[2], 10);
      return new Date(Date.UTC(year, month, day));
    }
    return new Date();
  };

  const parseYYYYMMDD = (dateStr: string): Date => {
    const parts = dateStr.trim().split('-');
    if (parts.length === 3) {
      const year = parseInt(parts[0], 10);
      const month = parseInt(parts[1], 10) - 1;
      const day = parseInt(parts[2], 10);
      return new Date(Date.UTC(year, month, day));
    }
    return new Date();
  };

  contracts.forEach(c => {
    // 1. Signature check (pending more than 5 days since dateCreated)
    if (c.status === 'Aguardando Assinaturas') {
      const createdDate = parseYYYYMMDD(c.dateCreated || "");
      const diffTime = today.getTime() - createdDate.getTime();
      const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

      if (diffDays > 5) {
        const pendingParties: string[] = [];
        if (!c.signedByCandidate) pendingParties.push('Estudante');
        if (!c.signedByCompany) pendingParties.push('Empresa');
        if (!c.signedByInstitution) pendingParties.push('Instituição');

        alerts.push({
          id: `alert-sig-${c.id}`,
          contractId: c.id,
          type: 'pending_signature',
          title: 'Assinatura Pendente Bloqueada',
          message: `O termo ${c.id} aguarda assinaturas de: ${pendingParties.join(', ')} há ${diffDays} dias.`,
          severity: diffDays > 10 ? 'high' : 'medium',
          candidateName: c.candidateName,
          companyName: c.companyName,
          daysDiff: diffDays,
          dateCreatedOn: c.dateCreated
        });
      }
    }

    // 2. Expiry check (active/running and expiring soon or already expired but still marked Active)
    if (c.status === 'Ativo' || c.status === 'Em Renovação') {
      const endDateVal = parseDDMMYYYY(c.endDate);
      const diffTime = endDateVal.getTime() - today.getTime();
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

      // Expiring within 30 days (or negative, meaning overdue)
      if (diffDays <= 30) {
        let title = 'TCE Próximo do Vencimento';
        let message = `O contrato de estágio (${c.id}) de ${c.candidateName} vence em ${diffDays} dias (${c.endDate}).`;
        let severity: 'high' | 'medium' | 'info' = 'medium';

        if (diffDays < 0) {
          title = 'TCE Expirado Constar Ativo';
          message = `O contrato (${c.id}) de ${c.candidateName} expirou há ${Math.abs(diffDays)} dias (${c.endDate}) mas permanece 'Ativo'.`;
          severity = 'high';
        } else if (diffDays <= 7) {
          severity = 'high';
        } else if (diffDays <= 15) {
          severity = 'medium';
        } else {
          severity = 'info';
        }

        alerts.push({
          id: `alert-exp-${c.id}`,
          contractId: c.id,
          type: 'expiry',
          title,
          message,
          severity,
          candidateName: c.candidateName,
          companyName: c.companyName,
          daysDiff: diffDays,
          expiringOn: c.endDate
        });
      }
    }
  });

  return alerts;
}

export function logAuditActivity(type: string, description: string, operator: string = "Carlos (Backoffice)") {
  const db = getDbData();
  db.auditLogs.unshift({
    id: `log-${Date.now()}`,
    type,
    description,
    date: new Date().toISOString().replace('T', ' ').substring(0, 19),
    operator
  });
  saveDbData(db);
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new Event('inova_db_updated'));
  }
}
