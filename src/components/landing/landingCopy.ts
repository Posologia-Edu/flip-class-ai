export type SemanticTone = "teal" | "amber" | "sky" | "violet" | "emerald";

export interface StoryAct {
  id: string;
  step: string;
  tag: string;
  title: string;
  subtitle: string;
  description: string;
  tone: SemanticTone;
  metrics: Array<{ label: string; value: string }>;
  highlights: string[];
}

export interface DomainPillar {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  tone: SemanticTone;
  capabilities: string[];
}

export interface GraphPreset {
  id: string;
  label: string;
  discipline: string;
  roomCode: string;
  avgMastery: number;
  nodes: Array<{
    id: string;
    label: string;
    kind: "material" | "topic" | "concept" | "question";
    mastery: number | null;
    x: number;
    y: number;
    summary: string;
    gapNote: string;
    microLesson: string;
  }>;
  edges: Array<{ from: string; to: string }>;
}

export interface TwinProfile {
  id: string;
  name: string;
  email: string;
  riskScore: number;
  riskLevel: "high" | "medium" | "low";
  riskLabel: string;
  cognitiveStyle: "Visual" | "Prático" | "Leitor" | "Misto";
  styleConfidence: number;
  riskFactors: string[];
  memoryDecay: Array<{ topic: string; strength: number; reviewDue: string }>;
  recommendations: Array<{ action: string; duration: string; priority: "Alta" | "Média" | "Manutenção" }>;
}

export interface OsceStep {
  atSec: number;
  role: "patient" | "student" | "examiner";
  speaker: string;
  text: string;
  criterionUnlocked?: string;
}

export interface EssayGradingScenario {
  id: string;
  label: string;
  question: string;
  studentAnswer: string;
  suggestedScore: number;
  maxScore: number;
  strengths: string[];
  improvements: string[];
  copilotPrompt: string;
  copilotResponse: string;
}

export interface BentoItem {
  id: "osce-socratic" | "knowledge-graph" | "student-twin" | "copilot-highlights";
  eyebrow: string;
  title: string;
  description: string;
  tone: SemanticTone;
  wide?: boolean;
  badge: string;
}

export interface WorkflowNode {
  id: string;
  stage: "input" | "engine" | "validation" | "output";
  stageLabel: string;
  title: string;
  shortDesc: string;
  detail: string;
  tone: SemanticTone;
  x: number;
  y: number;
  routeHint: string;
}

export interface AuthorityChapter {
  id: string;
  time: string;
  title: string;
  summary: string;
  durationSec: number;
}

export interface ShowreelChapter {
  id: string;
  time: string;
  title: string;
  caption: string;
  metricLabel: string;
  metricValue: string;
  tone: SemanticTone;
  bullets: string[];
}

export const LANDING_COPY = {
  brand: {
    name: "FlipClass",
    author: "Sérgio Araújo",
    studio: "Posologia Produções",
  },
  hero: {
    eyebrow: "Sala de Aula Invertida · IA Pedagógica Auditável",
    headlineStart: "Inverta a sala.",
    headlineAccent: "Enxergue o raciocínio",
    headlineEnd: "antes da aula começar.",
    subheadline:
      "Transforme PDFs, slides e vídeos do YouTube em quizzes interativos, estações OSCE com paciente virtual, debates socráticos, grafos de conhecimento e gêmeos digitais de cada aluno — com entrada por PIN sem cadastro.",
    primaryCta: "Criar conta grátis",
    secondaryCta: "Assistir demonstração",
    tertiaryCta: "Ver planos",
    trustStrip: [
      { label: "Acesso do aluno", value: "PIN + email (zero cadastro)" },
      { label: "Avaliação ativa", value: "OSCE · Socrático · Rubricas IA" },
      { label: "Telemetria cognitiva", value: "Grafo de Conhecimento + Gêmeo Digital" },
    ],
    quickRoutes: [
      {
        id: "teacher",
        badge: "Docentes",
        title: "Crie sua sala em 2 min",
        desc: "Envie materiais, agende desbloqueio e gere atividades com IA.",
        to: "/auth",
        tone: "teal" as SemanticTone,
      },
      {
        id: "student",
        badge: "Estudantes",
        title: "Entre com PIN da turma",
        desc: "Modo individual ou em grupo sem precisar criar conta.",
        to: "#enter-room",
        tone: "amber" as SemanticTone,
      },
      {
        id: "institution",
        badge: "Instituições",
        title: "Painel White-Label",
        desc: "Múltiplos professores, analytics cruzados e relatórios PDF/CSV.",
        to: "/planos",
        tone: "violet" as SemanticTone,
      },
    ],
    pinCard: {
      eyebrow: "Acesso Instantâneo do Aluno",
      titlePin: "Entrar na Sala",
      titleInfo: "Identificação na Sala",
      subtitlePin: "Digite o PIN de 6 a 8 caracteres compartilhado pelo professor.",
      subtitleInfo: "Informe seu nome e email para vincular suas respostas e progresso.",
      placeholderPin: "ABCD1234",
      ctaPin: "Validar PIN",
      ctaInfo: "Iniciar atividade",
      groupLabel: "Participar em modo Grupo",
      groupHint: "Sala com grupos habilitados pelo docente",
      backLabel: "← Alterar PIN",
      helperNote: "Sessão segura sem senha · compatível com celular e desktop",
    },
  },

  story: {
    eyebrow: "Como o FlipClass funciona",
    title: "Três atos entre o material bruto e a aula inesquecível",
    subtitle:
      "Em vez de descobrir as dúvidas só na prova final, o FlipClass cria um ciclo contínuo de preparo pré-aula, prática ativa com IA e diagnóstico em tempo real.",
    acts: [
      {
        id: "act-1",
        step: "01",
        tag: "Pré-aula · Ingestão Multimodal",
        title: "Suba o conteúdo. A sala nasce pronta com PIN e cronograma.",
        subtitle: "PDF, DOCX, PPTX, links e transcrição automática de YouTube.",
        description:
          "Você organiza os materiais por sala e disciplina, define o desbloqueio agendado e a IA gera questões multinível (objetivas, dissertativas, arrastar e soltar, associação e ordenação) além de Highlights em modo apresentação.",
        tone: "teal",
        metrics: [
          { label: "Formatos aceitos", value: "PDF · PPTX · DOCX · YouTube" },
          { label: "Entrada do aluno", value: "PIN de 8 dígitos" },
        ],
        highlights: [
          "Transcrição automática de aulas em vídeo do YouTube",
          "Banco de atividades reutilizável entre turmas e semestres",
          "Highlights em tela cheia para debate presencial na lousa",
        ],
      },
      {
        id: "act-2",
        step: "02",
        tag: "Prática Ativa · Raio-X Cognitivo",
        title: "O aluno pratica de verdade: OSCE, Debate Socrático e Peer Review.",
        subtitle: "Muito além do quiz estático de múltipla escolha.",
        description:
          "Antes de pisar na sala, o estudante atende um Paciente Virtual cronometrado em estações OSCE, defende sua tese diante de um Examinador Socrático, navega simulações longitudinais ramificadas e avalia colegas em Peer Review mediado por IA.",
        tone: "amber",
        metrics: [
          { label: "Estações OSCE", value: "Chat + Rubrica em tempo real" },
          { label: "Assistente de Estudo", value: "Contextualizado nos seus PDFs" },
        ],
        highlights: [
          "Paciente virtual responde de forma clínica e realista por turno",
          "Examinador socrático aprofunda contradições conceituais",
          "Correção dissertativa com nota sugerida e controle final do professor",
        ],
      },
      {
        id: "act-3",
        step: "03",
        tag: "Aula Presencial · Decisão Auditável",
        title: "Chegue à aula sabendo exatamente o que a turma não dominou.",
        subtitle: "Grafo de Conhecimento, Gêmeos Digitais e Copilot Pedagógico.",
        description:
          "O Grafo de Conhecimento colore cada conceito por taxa de domínio (<40% alerta, 40–69% atenção, ≥70% consolidado). Os Gêmeos Digitais estimam risco individual e decaimento de memória, enquanto o Copilot responde perguntas sobre a turma e propõe intervenções.",
        tone: "sky",
        metrics: [
          { label: "Mapa de domínio", value: "Conceito a conceito" },
          { label: "Exportação", value: "Relatórios CSV & PDF" },
        ],
        highlights: [
          "Micro-aulas sob demanda geradas diretamente nos nós com lacunas",
          "Curva de esquecimento e estilo cognitivo por estudante",
          "Painel institucional com analytics cruzados entre salas",
        ],
      },
    ] as StoryAct[],
  },

  pillars: {
    eyebrow: "Arquitetura Pedagógica Completa",
    title: "Quatro pilares construídos para o ensino superior e técnico real",
    subtitle:
      "Cada módulo conversa com o mesmo banco de evidências da sala — sem planilhas soltas e sem caixas-pretas pedagógicas.",
    items: [
      {
        id: "flipped-room",
        eyebrow: "Pilar 01",
        title: "Sala Invertida sem Fricção",
        description:
          "Acesso imediato por PIN, modo individual ou em grupo, desbloqueio agendado, fórum com destaque docente e cronômetro persistente no servidor.",
        tone: "teal",
        capabilities: ["PIN 6–8 chars", "Modo Grupo", "Desbloqueio agendado", "Fórum integrado"],
      },
      {
        id: "active-eval",
        eyebrow: "Pilar 02",
        title: "Avaliação Ativa & Simulações",
        description:
          "Estações OSCE com paciente virtual, Debate Socrático, simulações longitudinais por capítulos, questões interativas e Peer Review mediado.",
        tone: "amber",
        capabilities: ["OSCE Virtual", "Debate Socrático", "Simulação ramificada", "Peer Review IA"],
      },
      {
        id: "cognitive-map",
        eyebrow: "Pilar 03",
        title: "Grafo & Gêmeo Digital",
        description:
          "Mapeamento automático de materiais → tópicos → conceitos com cálculo de domínio, risco de evasão, estilo cognitivo e decaimento de memória.",
        tone: "sky",
        capabilities: ["Grafo interativo", "Micro-aulas IA", "Score de risco", "Curva de memória"],
      },
      {
        id: "copilot-inst",
        eyebrow: "Pilar 04",
        title: "Copilot & Escala Institucional",
        description:
          "Copilot contextualizado nos dados reais da sala, projetos colaborativos, relatórios exportáveis e painel white-label para coordenações.",
        tone: "violet",
        capabilities: ["Copilot da sala", "Cross-room Analytics", "Relatórios PDF/CSV", "White-Label"],
      },
    ] as DomainPillar[],
    graphSpotlight: {
      eyebrow: "Destaque Interativo · Módulo Real do Sistema",
      title: "Explore um Grafo de Conhecimento vivo",
      subtitle:
        "Alterne entre disciplinas e clique em qualquer nó para inspecionar o percentual de domínio da turma e a micro-aula corretiva gerada pela IA.",
      presets: [
        {
          id: "pharma",
          label: "Farmacologia Clínica",
          discipline: "Farmacocinética & Antibióticos",
          roomCode: "FARM4021",
          avgMastery: 68,
          nodes: [
            {
              id: "mat-1",
              label: "PDF · Diretriz Sepse",
              kind: "material",
              mastery: null,
              x: 110,
              y: 145,
              summary: "Material-base enviado pelo docente (24 páginas + transcrição de vídeo).",
              gapNote: "Fonte primária vinculada a 4 conceitos e 12 questões da sala.",
              microLesson:
                "Resumo estruturado: cobertura empírica na 1ª hora, ajuste por clearance de creatinina e descalonamento guiado por cultura.",
            },
            {
              id: "top-1",
              label: "Meia-vida & Clearence",
              kind: "topic",
              mastery: 0.84,
              x: 290,
              y: 72,
              summary: "84% de domínio consolidado nas questões objetivas e de ordenação.",
              gapNote: "Apenas 3 alunos erraram a relação entre volume de distribuição e dose de ataque.",
              microLesson:
                "Micro-revisão: Dose de ataque depende do Volume de Distribuição (Vd); dose de manutenção depende do Clearance (Cl).",
            },
            {
              id: "top-2",
              label: "Ajuste Renal (CrCl)",
              kind: "topic",
              mastery: 0.34,
              x: 315,
              y: 222,
              summary: "Alerta crítico: 34% de domínio médio — principal gargalo pré-aula.",
              gapNote: "66% da turma aplicou redução fixa sem considerar vancomicina em DRC estágio 4.",
              microLesson:
                "Micro-aula corretiva: Em CrCl < 30 mL/min, estender o intervalo posológico mantendo a dose de ataque inicial para atingir AUC/MIC terapêutica.",
            },
            {
              id: "con-1",
              label: "Interação Nefrotóxica",
              kind: "concept",
              mastery: 0.56,
              x: 495,
              y: 120,
              summary: "56% de domínio — zona de atenção identificada no Debate Socrático.",
              gapNote: "Alunos citam AINEs, mas esquecem associação piperacilina-tazobactam + vancomicina.",
              microLesson:
                "Ponto-chave presencial: Comparar risco de injúria renal aguda na combinação vancomicina + pip-tazo vs. cefepime.",
            },
            {
              id: "q-1",
              label: "Estação OSCE #02",
              kind: "question",
              mastery: 0.72,
              x: 505,
              y: 235,
              summary: "72% na rubrica de anamnese e conduta com paciente virtual.",
              gapNote: "Critério mais perdido: checar alergia prévia a beta-lactâmicos antes da prescrição.",
              microLesson:
                "Checklist de reforço: 1) Alergias; 2) Função renal basal; 3) Hemoculturas antes da 1ª dose.",
            },
          ],
          edges: [
            { from: "mat-1", to: "top-1" },
            { from: "mat-1", to: "top-2" },
            { from: "top-1", to: "con-1" },
            { from: "top-2", to: "con-1" },
            { from: "top-2", to: "q-1" },
            { from: "con-1", to: "q-1" },
          ],
        },
        {
          id: "law",
          label: "Direito Constitucional",
          discipline: "Controle de Constitucionalidade",
          roomCode: "DIRC2088",
          avgMastery: 74,
          nodes: [
            {
              id: "mat-l1",
              label: "Acórdão STF + Slides",
              kind: "material",
              mastery: null,
              x: 110,
              y: 145,
              summary: "Ementa comentada + aula gravada (transcrição indexada).",
              gapNote: "Conectado a 3 tópicos avaliados em quiz dissertativo e debate socrático.",
              microLesson:
                "Síntese: Distinção entre controle difuso (caso concreto) e concentrado (ADI, ADC, ADPF) e efeitos erga omnes.",
            },
            {
              id: "top-l1",
              label: "Controle Difuso",
              kind: "topic",
              mastery: 0.88,
              x: 295,
              y: 75,
              summary: "88% de acerto — conceito bem consolidado pela turma.",
              gapNote: "Turma domina reserva de plenário (Art. 97 CF).",
              microLesson:
                "Aprofundamento opcional: Súmula Vinculante 10 e abstrativização do controle difuso.",
            },
            {
              id: "top-l2",
              label: "Modulação de Efeitos",
              kind: "topic",
              mastery: 0.38,
              x: 315,
              y: 222,
              summary: "38% de domínio — confusão frequente entre ex tunc e ex nunc.",
              gapNote: "Maioria omitiu o quórum qualificado de 2/3 exigido pela Lei 9.868/99.",
              microLesson:
                "Micro-aula corretiva: Regra geral = nulidade ex tunc; modulação exige maioria de 2/3 por segurança jurídica ou excepcional interesse social.",
            },
            {
              id: "con-l1",
              label: "Legitimados Art. 103",
              kind: "concept",
              mastery: 0.61,
              x: 495,
              y: 120,
              summary: "61% de domínio — atenção à exigência de pertinência temática.",
              gapNote: "Erro recorrente: atribuir pertinência temática ao PGR ou Conselho Federal da OAB.",
              microLesson:
                "Tabela mnemônica: Universais (Presidente, Mesas, PGR, OAB, Partidos) vs. Especiais (Governadores, Confederações).",
            },
            {
              id: "q-l1",
              label: "Debate Socrático",
              kind: "question",
              mastery: 0.79,
              x: 505,
              y: 235,
              summary: "79% na rubrica de fundamentação constitucional.",
              gapNote: "Excelente uso de precedentes; oportunidade de melhorar concisão argumentativa.",
              microLesson:
                "Estrutura recomendada: Premissa constitucional → Norma impugnada → Parâmetro de controle → Efeito pretendido.",
            },
          ],
          edges: [
            { from: "mat-l1", to: "top-l1" },
            { from: "mat-l1", to: "top-l2" },
            { from: "top-l1", to: "con-l1" },
            { from: "top-l2", to: "con-l1" },
            { from: "top-l2", to: "q-l1" },
            { from: "con-l1", to: "q-l1" },
          ],
        },
        {
          id: "eng",
          label: "Engenharia de Software",
          discipline: "Arquitetura Distribuída",
          roomCode: "SOFT9041",
          avgMastery: 71,
          nodes: [
            {
              id: "mat-e1",
              label: "Artigo + Vídeo YouTube",
              kind: "material",
              mastery: null,
              x: 110,
              y: 145,
              summary: "Paper sobre consistência eventual + palestra transcrita automaticamente.",
              gapNote: "Base para simulação de incidente em produção e questões de associação.",
              microLesson:
                "Mapa rápido: Trade-offs entre consistência forte, disponibilidade e tolerância a partições (Teorema CAP).",
            },
            {
              id: "top-e1",
              label: "Idempotência & Filas",
              kind: "topic",
              mastery: 0.82,
              x: 295,
              y: 75,
              summary: "82% de domínio — turma aplicou chaves de idempotência corretamente.",
              gapNote: "Poucos erros em retry com backoff exponencial.",
              microLesson:
                "Reforço: Combine chave de idempotência no payload com deduplicação transacional (Outbox Pattern).",
            },
            {
              id: "top-e2",
              label: "Saga & Compensação",
              kind: "topic",
              mastery: 0.36,
              x: 315,
              y: 222,
              summary: "36% de domínio — dificuldade em modelar transações compensatórias.",
              gapNote: "Alunos tentaram usar rollback 2PC em microserviços assíncronos.",
              microLesson:
                "Micro-aula corretiva: Em Sagas coreografadas/orquestradas, cada etapa concluída precisa de uma ação compensatória semanticamente reversa.",
            },
            {
              id: "con-e1",
              label: "Circuit Breaker",
              kind: "concept",
              mastery: 0.58,
              x: 495,
              y: 120,
              summary: "58% de domínio — confusão entre estados Half-Open e Open.",
              gapNote: "12 alunos não definiram limiar de falha antes da abertura do circuito.",
              microLesson:
                "Ciclo de estados: Closed (normal) → Open (fail-fast) → Half-Open (amostra controlada de recuperação).",
            },
            {
              id: "q-e1",
              label: "Simulação de Incidente",
              kind: "question",
              mastery: 0.76,
              x: 505,
              y: 235,
              summary: "76% na decisão ramificada de mitigação sob carga de pico.",
              gapNote: "Decisão de rate limiting acertada em 81% das execuções.",
              microLesson:
                "Pós-mortem sugerido: Priorizar degradação graciosa e filas DLQ antes de escalar banco primário.",
            },
          ],
          edges: [
            { from: "mat-e1", to: "top-e1" },
            { from: "mat-e1", to: "top-e2" },
            { from: "top-e1", to: "con-e1" },
            { from: "top-e2", to: "con-e1" },
            { from: "top-e2", to: "q-e1" },
            { from: "con-e1", to: "q-e1" },
          ],
        },
      ] as GraphPreset[],
    },
  },

  demo: {
    eyebrow: "Playground Interativo",
    title: "Teste os motores reais do FlipClass sem criar conta",
    subtitle:
      "Simulações interativas baseadas diretamente nos módulos de produção: Gêmeo Digital, Estação OSCE / Debate Socrático e Correção IA + Copilot Docente.",
    twins: [
      {
        id: "marina",
        name: "Marina Costa",
        email: "marina.costa@univ.edu.br",
        riskScore: 76,
        riskLevel: "high",
        riskLabel: "Alto risco",
        cognitiveStyle: "Visual",
        styleConfidence: 87,
        riskFactors: [
          "Domínio de 31% em Ajuste Renal (abaixo do limiar da turma)",
          "Quiz concluído em 2m10s (padrão de leitura superficial)",
          "Não interagiu com o Assistente de Estudo nos últimos 6 dias",
        ],
        memoryDecay: [
          { topic: "Ajuste Renal (CrCl)", strength: 31, reviewDue: "Revisão imediata" },
          { topic: "Interação Nefrotóxica", strength: 44, reviewDue: "Em 24h" },
          { topic: "Meia-vida & Clearence", strength: 68, reviewDue: "Em 4 dias" },
        ],
        recommendations: [
          { action: "Enviar micro-aula visual de 4 min sobre CrCl + 2 casos curtos", duration: "6 min", priority: "Alta" },
          { action: "Agendar estação OSCE guiada em dupla no modo Grupo", duration: "10 min", priority: "Alta" },
        ],
      },
      {
        id: "rafael",
        name: "Rafael Mendes",
        email: "rafael.mendes@univ.edu.br",
        riskScore: 44,
        riskLevel: "medium",
        riskLabel: "Atenção",
        cognitiveStyle: "Prático",
        styleConfidence: 81,
        riskFactors: [
          "Bom desempenho em objetivas (82%), mas lacuna em justificativa dissertativa",
          "Esqueceu critério de segurança em 1 das 3 estações OSCE",
        ],
        memoryDecay: [
          { topic: "Interação Nefrotóxica", strength: 52, reviewDue: "Em 48h" },
          { topic: "Ajuste Renal (CrCl)", strength: 59, reviewDue: "Em 3 dias" },
          { topic: "Meia-vida & Clearence", strength: 85, reviewDue: "Em 9 dias" },
        ],
        recommendations: [
          { action: "Propor rodada de Debate Socrático com foco em defesa clínica", duration: "8 min", priority: "Média" },
          { action: "Ativar Peer Review em 1 resposta dissertativa de colega", duration: "5 min", priority: "Média" },
        ],
      },
      {
        id: "beatriz",
        name: "Beatriz Lima",
        email: "beatriz.lima@univ.edu.br",
        riskScore: 14,
        riskLevel: "low",
        riskLabel: "Estável",
        cognitiveStyle: "Leitor",
        styleConfidence: 92,
        riskFactors: [
          "Nenhum fator crítico detectado — consistência acima de 88% em todos os módulos",
        ],
        memoryDecay: [
          { topic: "Meia-vida & Clearence", strength: 94, reviewDue: "Em 14 dias" },
          { topic: "Ajuste Renal (CrCl)", strength: 86, reviewDue: "Em 10 dias" },
          { topic: "Interação Nefrotóxica", strength: 89, reviewDue: "Em 12 dias" },
        ],
        recommendations: [
          { action: "Liberar caso longitudinal avançado (choque séptico refratário)", duration: "12 min", priority: "Manutenção" },
          { action: "Convidar como monitora no Fórum de Discussão da sala", duration: "Livre", priority: "Manutenção" },
        ],
      },
    ] as TwinProfile[],

    osceSimulation: {
      stationTitle: "Estação OSCE #02 · Paciente Virtual — Sepse Urinária em Idoso com DRC",
      durationTotalSec: 300,
      criteria: [
        { id: "c1", label: "Acolhimento e checagem de sinais de alarme", weight: "2,5 pts" },
        { id: "c2", label: "Investigação de alergias e função renal basal", weight: "2,5 pts" },
        { id: "c3", label: "Conduta empírica segura com ajuste de intervalo", weight: "3,0 pts" },
        { id: "c4", label: "Justificativa socrática baseada em evidência", weight: "2,0 pts" },
      ],
      steps: [
        {
          atSec: 288,
          role: "patient",
          speaker: "Paciente Virtual (Sr. Antônio, 74a)",
          text: "Doutor(a), comecei com calafrios fortes ontem à noite e hoje estou muito confuso e com ardência para urinar. Tenho problema nos rins há 5 anos.",
        },
        {
          atSec: 264,
          role: "student",
          speaker: "Estudante",
          text: "Sr. Antônio, vou avaliar seus sinais vitais agora. Antes de iniciar qualquer medicação, o senhor tem alergia a algum antibiótico e sabe qual foi sua última creatinina?",
          criterionUnlocked: "c1",
        },
        {
          atSec: 242,
          role: "patient",
          speaker: "Paciente Virtual",
          text: "Não tenho alergia, não. No exame do mês passado a creatinina estava em 2,4 mg/dL e minha pressão hoje caiu para 88 por 54.",
          criterionUnlocked: "c2",
        },
        {
          atSec: 215,
          role: "student",
          speaker: "Estudante",
          text: "Com hipotensão e suspeita de sepse urinária em DRC, solicito hemoculturas + urocultura imediatas, ressuscitação volêmica cautelosa e cefepime com dose de ataque plena e manutenção ajustada ao CrCl.",
          criterionUnlocked: "c3",
        },
        {
          atSec: 192,
          role: "examiner",
          speaker: "Examinador Socrático IA",
          text: "Excelente decisão. Por que você manteve a dose de ataque plena mesmo com creatinina de 2,4 mg/dL, em vez de reduzir logo a primeira dose?",
        },
        {
          atSec: 168,
          role: "student",
          speaker: "Estudante",
          text: "Porque a dose de ataque depende do volume de distribuição, não do clearance renal — reduzir a primeira dose atrasaria o alcance da concentração terapêutica na 1ª hora crítica da sepse.",
          criterionUnlocked: "c4",
        },
      ] as OsceStep[],
    },

    essayScenarios: [
      {
        id: "pharma-essay",
        label: "Dissertativa · Farmacologia",
        question: "Explique a diferença prática entre dose de ataque e dose de manutenção em pacientes com insuficiência renal crônica.",
        studentAnswer:
          "A dose de ataque serve para atingir rapidamente a concentração plasmática alvo e depende principalmente do volume de distribuição (Vd). Já a dose de manutenção repõe o fármaco eliminado e depende do clearance renal, devendo ter seu intervalo ampliado ou dose reduzida na DRC.",
        suggestedScore: 9.2,
        maxScore: 10,
        strengths: [
          "Diferenciou com precisão o determinante farmacocinético de cada fase (Vd vs. Cl).",
          "Conectou a teoria diretamente à conduta de ajuste na DRC.",
        ],
        improvements: [
          "Poderia citar a necessidade de monitorização sérica em fármacos de janela terapêutica estreita.",
        ],
        copilotPrompt: "Quem está em risco nesta sala e o que revisar nos primeiros 15 min de aula?",
        copilotResponse:
          "3 alunos estão com risco ≥ 60 (destaque: Marina Costa, 76). O conceito com menor domínio no Grafo é Ajuste Renal (34%). Sugestão: inicie a aula projetando o Highlight #02 em modo apresentação e resolva 1 caso de CrCl < 30 mL/min em 8 minutos.",
      },
      {
        id: "law-essay",
        label: "Dissertativa · Direito",
        question: "Quando o STF pode modular os efeitos temporais de uma decisão em ADI e qual o quórum constitucional exigido?",
        studentAnswer:
          "A regra é efeito ex tunc, anulando a lei desde a origem. Porém, por razões de segurança jurídica ou excepcional interesse social, o STF pode modular os efeitos para ex nunc ou pro futuro mediante maioria absoluta dos ministros.",
        suggestedScore: 7.5,
        maxScore: 10,
        strengths: [
          "Identificou corretamente a regra geral (ex tunc) e os fundamentos legais da modulação.",
        ],
        improvements: [
          "Atenção ao quórum: o Art. 27 da Lei 9.868/99 exige maioria qualificada de 2/3 dos membros (8 ministros), e não maioria absoluta.",
        ],
        copilotPrompt: "Quais conceitos os alunos mais erram antes da aula de amanhã?",
        copilotResponse:
          "62% da turma confundiu maioria absoluta com quórum de 2/3 na modulação de efeitos. Posso gerar agora 3 questões rápidas de reforço ou redigir um recado no Fórum da sala destacando o Art. 27 da Lei 9.868/99.",
      },
    ] as EssayGradingScenario[],
  },

  bento: {
    eyebrow: "Vitrine de Fluxos em Movimento",
    title: "Desenhado para profundidade pedagógica — não para slides genéricos",
    subtitle:
      "Cada cartão representa um módulo nativo rodando hoje no FlipClass, pronto para vídeo demonstrativo ou prévia animada instantânea.",
    items: [
      {
        id: "osce-socratic",
        eyebrow: "Avaliação Ativa",
        title: "Estações OSCE com Paciente Virtual & Debate Socrático",
        description:
          "Simule atendimentos cronometrados com resposta clínica em tempo real, rubrica critério a critério e arguição socrática que testa raciocínio genuíno.",
        tone: "amber",
        wide: true,
        badge: "Tempo real · Rubrica auditável",
      },
      {
        id: "knowledge-graph",
        eyebrow: "Cartografia Cognitiva",
        title: "Grafo de Conhecimento + Micro-aulas",
        description:
          "Mapeamento force-directed de materiais, tópicos e questões com semáforo de domínio e micro-conteúdos sob demanda.",
        tone: "sky",
        badge: "Domínio por conceito",
      },
      {
        id: "student-twin",
        eyebrow: "Inteligência Preditiva",
        title: "Gêmeo Digital do Estudante",
        description:
          "Score de risco individual, estilo cognitivo, curva de decaimento de memória e intervenções priorizadas para cada aluno.",
        tone: "violet",
        badge: "Prevenção de evasão",
      },
      {
        id: "copilot-highlights",
        eyebrow: "Em Sala de Aula",
        title: "Modo Apresentação de Highlights & Copilot Docente",
        description:
          "Projete perguntas-chave em tela cheia com atalhos de teclado e consulte o Copilot com contexto completo de notas, materiais e engajamento da sala.",
        tone: "teal",
        wide: true,
        badge: "Pronto para projetor & lousa",
      },
    ] as BentoItem[],
  },

  workflow: {
    eyebrow: "Ecossistema Conectado",
    title: "Do material enviado à evidência institucional sem perder o controle docente",
    subtitle:
      "Passe o mouse ou clique em qualquer nó do pipeline para inspecionar como os módulos do FlipClass trocam contexto em tempo real.",
    nodes: [
      {
        id: "in-materials",
        stage: "input",
        stageLabel: "Entrada",
        title: "PDF, PPTX & YouTube",
        shortDesc: "Upload + transcrição automática",
        detail:
          "O professor envia apostilas, slides, documentos ou links do YouTube. O FlipClass extrai texto e transcrições para alimentar todo o ecossistema da sala.",
        tone: "teal",
        x: 92,
        y: 86,
        routeHint: "Materiais da Sala",
      },
      {
        id: "in-pin",
        stage: "input",
        stageLabel: "Entrada",
        title: "PIN + Modo Grupo",
        shortDesc: "Acesso sem cadastro",
        detail:
          "Alunos acessam instantaneamente com PIN de 6–8 caracteres + nome + email, podendo atuar individualmente ou em grupos definidos pelo professor.",
        tone: "teal",
        x: 92,
        y: 234,
        routeHint: "Fluxo do Aluno",
      },
      {
        id: "eng-eval",
        stage: "engine",
        stageLabel: "Motor IA",
        title: "Quiz, OSCE & Socrático",
        shortDesc: "Prática ativa contextual",
        detail:
          "Gera questões objetivas/interativas, estações OSCE com paciente virtual, simulações longitudinais e debates socráticos ancorados exclusivamente no material da sala.",
        tone: "amber",
        x: 325,
        y: 78,
        routeHint: "Avaliação Ativa",
      },
      {
        id: "eng-cog",
        stage: "engine",
        stageLabel: "Motor IA",
        title: "Grafo & Gêmeo Digital",
        shortDesc: "Mapeamento cognitivo",
        detail:
          "Constrói o grafo de conceitos da disciplina e atualiza continuamente o Gêmeo Digital de cada aluno com risco, estilo cognitivo e decaimento de memória.",
        tone: "sky",
        x: 325,
        y: 242,
        routeHint: "Diagnóstico Cognitivo",
      },
      {
        id: "val-teacher",
        stage: "validation",
        stageLabel: "Validação",
        title: "Curadoria & Copilot",
        shortDesc: "Autoridade humana sempre",
        detail:
          "A IA sugere notas, rubricas, feedback qualitativo e mediação de Peer Review, mas o professor edita, aprova e conduz as intervenções via Copilot Pedagógico.",
        tone: "violet",
        x: 565,
        y: 160,
        routeHint: "Controle Docente",
      },
      {
        id: "out-analytics",
        stage: "output",
        stageLabel: "Resultado",
        title: "Analytics & White-Label",
        shortDesc: "Relatórios CSV/PDF & Gestão",
        detail:
          "Exportação de relatórios individuais e por turma, analytics cruzados entre disciplinas, ranking institucional e identidade visual personalizada.",
        tone: "emerald",
        x: 780,
        y: 160,
        routeHint: "Painel Institucional",
      },
    ] as WorkflowNode[],
    edges: [
      { from: "in-materials", to: "eng-eval" },
      { from: "in-materials", to: "eng-cog" },
      { from: "in-pin", to: "eng-eval" },
      { from: "in-pin", to: "eng-cog" },
      { from: "eng-eval", to: "val-teacher" },
      { from: "eng-cog", to: "val-teacher" },
      { from: "val-teacher", to: "out-analytics" },
    ],
  },

  authority: {
    eyebrow: "Autoridade Acadêmica & Confiança",
    title: "Criado por quem vive a sala de aula — não por uma IA genérica",
    subtitle:
      "Ferramentas genéricas entregam respostas prontas e esvaziam o aprendizado. O FlipClass foi arquitetado para fortalecer o pensamento crítico e manter o docente no comando.",
    pillars: [
      {
        title: "IA sugere, professor decide",
        desc: "Toda nota dissertativa, rubrica OSCE ou avaliação por pares é transparente, editável e auditável pelo docente responsável.",
        tone: "teal" as SemanticTone,
      },
      {
        title: "Zero fricção e conformidade LGPD",
        desc: "Estudantes entram com PIN e email sem criar contas extras, com controle granular de cookies e políticas transparentes.",
        tone: "sky" as SemanticTone,
      },
      {
        title: "Evidência cognitiva real",
        desc: "Tempo de resposta persistido no servidor, domínio por conceito no Grafo e curva de memória no Gêmeo Digital.",
        tone: "amber" as SemanticTone,
      },
      {
        title: "Pronto para instituições",
        desc: "Gestão de múltiplos professores, analytics cruzados entre turmas e personalização white-label em um só painel.",
        tone: "violet" as SemanticTone,
      },
    ],
    videoTitle: "Por dentro da pedagogia do FlipClass",
    videoMeta: "Sérgio Araújo · Posologia Produções · 1 min 10 s",
    chapters: [
      {
        id: "ch-1",
        time: "00:00",
        title: "O gargalo da sala invertida tradicional",
        summary:
          "Por que enviar PDFs antes da aula falha quando o professor chega sem visibilidade real de quem leu e o que ficou confuso.",
        durationSec: 15,
      },
      {
        id: "ch-2",
        time: "00:15",
        title: "Do material bruto ao OSCE e Debate Socrático",
        summary:
          "Como um único PDF ou vídeo do YouTube vira questões interativas, paciente virtual cronometrado e rubricas auditáveis.",
        durationSec: 20,
      },
      {
        id: "ch-3",
        time: "00:35",
        title: "Grafo de Conhecimento + Gêmeo Digital",
        summary:
          "Enxergando lacunas abaixo de 40% e alunos em risco antes da aula presencial começar — com micro-aulas instantâneas.",
        durationSec: 20,
      },
      {
        id: "ch-4",
        time: "00:55",
        title: "Teste hoje com sua próxima turma",
        summary:
          "Crie uma conta gratuita, gere um PIN em 2 minutos e experimente a diferença já na próxima aula.",
        durationSec: 15,
      },
    ] as AuthorityChapter[],
  },

  pricingPreview: {
    eyebrow: "Planos Transparentes",
    title: "Comece grátis. Escale quando sua turma ou instituição crescer.",
    subtitle:
      "Sem cartão de crédito no plano Gratuito. Upgrade flexível para docentes individuais ou coordenações acadêmicas.",
    plans: [
      {
        key: "free",
        name: "Gratuito",
        price: "R$ 0",
        period: "/mês",
        desc: "Ideal para testar a sala invertida com IA na sua primeira disciplina.",
        highlights: [
          "1 sala ativa · até 30 alunos por sala",
          "3 gerações de quiz IA + 5 correções IA/mês",
          "Acesso instantâneo por PIN + Fórum integrado",
        ],
        cta: "Começar grátis",
        to: "/auth",
        featured: false,
      },
      {
        key: "professor",
        name: "Professor",
        price: "R$ 29,90",
        period: "/mês",
        desc: "Para docentes que aplicam metodologias ativas em várias turmas.",
        highlights: [
          "5 salas ativas · até 60 alunos por sala",
          "30 gerações + 100 correções IA/mês + Upload de arquivos",
          "Analytics avançado, Peer Review e Banco de Atividades",
        ],
        cta: "Escolher Professor",
        to: "/planos",
        featured: true,
      },
      {
        key: "institutional",
        name: "Institucional",
        price: "R$ 149,90",
        period: "/mês",
        desc: "Para faculdades, cursos de saúde, pós-graduação e escolas.",
        highlights: [
          "Salas, alunos e IA ilimitados · até 10 professores",
          "Painel Institucional com analytics cruzados",
          "Identidade visual personalizada (White-Label)",
        ],
        cta: "Ver plano Institucional",
        to: "/planos",
        featured: false,
      },
    ],
  },

  showreel: {
    title: "Tour Interativo · FlipClass em 45 segundos",
    subtitle: "Veja o fluxo completo da sala de aula invertida com IA auditável.",
    chapters: [
      {
        id: "sr-1",
        time: "00:00 – 00:11",
        title: "1. Crie a sala e compartilhe o PIN",
        caption: "Envie PDF, PPTX ou link do YouTube. O FlipClass transcreve, gera quizzes multinível e libera acesso sem cadastro via PIN.",
        metricLabel: "Setup inicial",
        metricValue: "< 2 minutos",
        tone: "teal",
        bullets: [
          "Entrada do aluno em 1 tela com PIN + email",
          "Suporte nativo a Modo Grupo e Desbloqueio Agendado",
          "Highlights automáticos prontos para projetor",
        ],
      },
      {
        id: "sr-2",
        time: "00:11 – 00:23",
        title: "2. Prática ativa: OSCE & Debate Socrático",
        caption: "Alunos conversam com pacientes virtuais cronometrados e defendem hipóteses contra um examinador socrático com rubrica transparente.",
        metricLabel: "Avaliação ativa",
        metricValue: "Rubrica critério a critério",
        tone: "amber",
        bullets: [
          "Estações OSCE com temporizador e checklist automático",
          "Simulações longitudinais com desdobramento por capítulo",
          "Peer Review mediado por IA com critérios do professor",
        ],
      },
      {
        id: "sr-3",
        time: "00:23 – 00:35",
        title: "3. Grafo de Conhecimento & Gêmeo Digital",
        caption: "Identifique conceitos abaixo de 40% de domínio e alunos em risco de evasão com curva de decaimento de memória individual.",
        metricLabel: "Visibilidade pré-aula",
        metricValue: "100% da turma mapeada",
        tone: "sky",
        bullets: [
          "Mapa interativo Material → Tópico → Conceito → Questão",
          "Micro-aulas corretivas sob demanda em 1 clique",
          "Estilo cognitivo e plano de revisão por estudante",
        ],
      },
      {
        id: "sr-4",
        time: "00:35 – 00:45",
        title: "4. Copilot Docente & Painel Institucional",
        caption: "Converse com o Copilot contextualizado na sala real, exporte relatórios CSV/PDF e escale para toda a instituição em white-label.",
        metricLabel: "Decisão docente",
        metricValue: "Auditável & exportável",
        tone: "violet",
        bullets: [
          "Copilot lê notas, materiais e lacunas da sala atual",
          "Relatórios prontos para coordenação e acreditação",
          "Comece gratuitamente hoje sem cartão de crédito",
        ],
      },
    ] as ShowreelChapter[],
  },
} as const;
