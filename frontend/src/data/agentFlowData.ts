export interface AgentFlowTab {
  id: string;
  label: string;
  image: string;
  caption: string;
}

export interface AgentFlowFeature {
  title: string;
  desc: string;
}

export interface AgentFlowComparisonRow {
  feature: string;
  generic: string;
  agentflow: string;
}

export interface AgentFlowStep {
  step: string;
  title: string;
  desc: string;
}

export interface AgentFlowFaq {
  q: string;
  a: string;
}

export const AGENTFLOW_TABS: AgentFlowTab[] = [
  {
    id: 'agentes',
    label: 'Frota de Agentes & Custos',
    image: '/agentflow_agentes.png',
    caption:
      'Gerencie múltiplos agentes de IA, monitore interações e custo estimado em tempo real, e centralize variáveis globais em um único painel.',
  },
  {
    id: 'editor',
    label: 'Editor de Prompt & Regras',
    image: '/agentflow_editor.png',
    caption:
      'Configure instruções com Prompt Cache, Funil de Qualificação, Habilidades (APIs), Funis por Dúvida com áudio, Segurança e Cache Semântico.',
  },
  {
    id: 'playground',
    label: 'Laboratório & Stress Test',
    image: '/agentflow_playground.png',
    caption:
      'Teste o agente antes de ir ao ar com Arena A/B Testing, barra de paciência do cliente e Stress Test automático com IA simulando leads difíceis.',
  },
  {
    id: 'rag',
    label: 'Bases de Conhecimento (RAG)',
    image: '/agentflow_rag.png',
    caption:
      'Suba PDF, DOCX, CSV, JSON ou transcrições de vídeo com variações de perguntas e use o Simulador RAG para garantir respostas precisas.',
  },
  {
    id: 'crm',
    label: 'CRM de Leads & Pipeline',
    image: '/agentflow_crm.png',
    caption:
      'Acompanhe o funil da IA em tempo real (Disparo Inicial, Re-tentativas, Em Conversa IA, Remarketing D+1 e Comprou), com temperatura Quente/Morno/Frio.',
  },
  {
    id: 'integracoes',
    label: 'ZapJords & Google Agenda',
    image: '/agentflow_integracoes.png',
    caption:
      'Conecte o WhatsApp via ZapJords (API Oficial) com webhooks ao vivo e integre o Google Agenda para o agente marcar reuniões direto no chat.',
  },
];

export const AGENTFLOW_FEATURES: AgentFlowFeature[] = [
  {
    title: 'Cost Router & Cache Semântico (R$ 0,00)',
    desc: 'Perguntas frequentes são respondidas pelo Cache Semântico em ~0,05s sem gastar tokens, enquanto o roteador envia dúvidas simples para modelos econômicos.',
  },
  {
    title: 'RAG Avançado com 6 Módulos de Precisão',
    desc: 'Busca multi-variável, re-rankeador semântico e auto-correção sobre suas bases de conhecimento (PDF, DOCX, JSON, CSV ou transcrições de vídeo).',
  },
  {
    title: 'Funis por Dúvida + Áudio Humanizado (PTT)',
    desc: 'Quando o lead faz uma pergunta estratégica pela primeira vez, o agente dispara sequências e áudios gravados em primeira pessoa naturalmente.',
  },
  {
    title: 'Segurança, PII & Auditoria Double-Check',
    desc: 'Bloqueio de concorrentes e descontos indevidos, ocultação de dados sensíveis, anti-loop e validação por uma 2ª IA antes da resposta sair.',
  },
  {
    title: 'Aprendizado Contínuo & Ranking de Dúvidas',
    desc: 'Perguntas sem resposta vão para o Inbox de Dúvidas para você responder 1 vez e ensinar a IA, além de ranking semântico das maiores objeções.',
  },
  {
    title: 'Lead Scoring, Cofre de Prompts & White-Label',
    desc: 'Pontue leads automaticamente, salve backups no Cofre de Prompts com histórico de versões e incorpore o widget de chat com a sua marca.',
  },
];

export const AGENTFLOW_COMPARISON: AgentFlowComparisonRow[] = [
  {
    feature: 'Custo por conversa e tokens',
    generic: 'Paga caro por cada resposta mesmo em perguntas repetidas',
    agentflow: 'Cache Semântico (R$ 0,00) + Cost Router economiza até 90%',
  },
  {
    feature: 'Testes antes de publicar',
    generic: 'Precisa testar direto no WhatsApp com cliente real',
    agentflow: 'Laboratório com Arena A/B e Stress Test (Tester AI)',
  },
  {
    feature: 'Aprendizado e correção de erros',
    generic: 'IA continua errando até alguém reescrever o prompt todo',
    agentflow: 'Inbox de Dúvidas + Ranking de Objeções + Versões de Prompt',
  },
  {
    feature: 'Áudios e qualificação no funil',
    generic: 'Apenas texto genérico sem controle comercial',
    agentflow: 'Funis por Dúvida com áudio PTT + Lead Scoring + CRM Pipeline',
  },
  {
    feature: 'Conexão com WhatsApp Oficial e Agenda',
    generic: 'Depende de várias gambiarras externas',
    agentflow: 'Integração nativa com ZapJords (API Oficial) e Google Agenda',
  },
];

export const AGENTFLOW_STEPS: AgentFlowStep[] = [
  {
    step: '01',
    title: 'Instalação 100% por nossa conta',
    desc: 'A equipe do Aryaraj instala o AgentFlow no seu servidor, configura domínio, SSL e deixa todo o painel pronto para você operar.',
  },
  {
    step: '02',
    title: 'Treinamento com sua base e regras',
    desc: 'Subimos suas informações (FAQ, produtos, PDFs), configuramos o prompt, guardrails de segurança, áudios estratégicos e cache semântico.',
  },
  {
    step: '03',
    title: 'Conexão ao WhatsApp e escala 24/7',
    desc: 'Conectamos ao ZapJords (API Oficial) e Google Agenda para o agente atender, qualificar leads e agendar reuniões automaticamente.',
  },
];

export const AGENTFLOW_FAQS: AgentFlowFaq[] = [
  {
    q: 'Qual a diferença do AgentFlow para um chatbot comum de fluxograma?',
    a: 'Chatbots comuns travam quando o lead sai do roteiro. O AgentFlow entende linguagem natural, consulta sua Base de Conhecimento (RAG), qualifica o lead, envia áudios estratégicos e sabe a hora certa de transferir para um humano.',
  },
  {
    q: 'Quem fica responsável por instalar e configurar o AgentFlow?',
    a: 'A equipe do Aryaraj cuida de toda a instalação no seu servidor, configuração técnica, integração com o ZapJords (API Oficial) e estrutura inicial do seu agente.',
  },
  {
    q: 'Como o AgentFlow evita gastar caro com tokens de IA?',
    a: 'Ele possui duas camadas de economia: o Cache Semântico (que responde perguntas repetidas já aprovadas com 0 tokens e custo R$ 0,00) e o Cost Router (que roteia perguntas simples para modelos mais econômicos).',
  },
  {
    q: 'E se o agente não souber responder alguma pergunta de um lead?',
    a: 'A pergunta é registrada automaticamente no Inbox de Dúvidas e, após o limite configurado (1 a 5 dúvidas), o sistema pode transferir a conversa para o atendimento humano e aprender com a sua resposta.',
  },
  {
    q: 'O agente consegue agendar reuniões automaticamente?',
    a: 'Sim. Conectando o Google Calendar nas Integrações Globais, o agente consulta horários livres e marca reuniões diretamente durante a conversa.',
  },
  {
    q: 'Consigo testar o comportamento da IA antes de liberar para os clientes?',
    a: 'Sim! O Playground conta com Arena A/B Testing, controle de paciência do cliente e Stress Test (Tester AI) para simular clientes difíceis e validar custos antes de ir para produção.',
  },
  {
    q: 'O agente consegue enviar áudios no WhatsApp como se fosse gravado na hora?',
    a: 'Sim. Nos Funis por Dúvida você pode configurar áudios estratégicos com envio em modo PTT (simulando gravação na hora), texto complementar e regra de quando o áudio deve ser disparado na conversa.',
  },
  {
    q: 'Como evito que a IA invente preços, prazos ou promessas que não existem?',
    a: 'O Editor possui Guardrails de Segurança, Pre-Router e Double-Check de Qualidade. Você define regras rígidas do que o agente não pode prometer e o sistema valida a resposta antes de enviar ao lead.',
  },
  {
    q: 'Posso treinar o agente com os materiais e regras do meu próprio negócio?',
    a: 'Sim. Nas Bases de Conhecimento (RAG) você organiza informações dos seus produtos, ofertas e perguntas frequentes para o agente consultar apenas os dados oficiais do seu negócio.',
  },
  {
    q: 'Consigo acompanhar leads quentes, dúvidas frequentes e custos no painel?',
    a: 'Sim. O sistema reúne CRM de Leads & Pipeline, Lead Scoring para identificar os contatos mais qualificados, Ranking de Dúvidas e módulo Financeiro com acompanhamento de consumo e economia.',
  },
  {
    q: 'Posso assumir o atendimento manualmente se precisar falar com um lead?',
    a: 'Sim. Quando um lead solicita atendimento humano ou atinge o limite de dúvidas configurado, a conversa pode ser encaminhada para a sua equipe assumir diretamente pelo fluxo de atendimento.',
  },
  {
    q: 'Se eu mudar o prompt e quiser voltar atrás, perco o que funcionava?',
    a: 'Não. O AgentFlow conta com controle de Versões no Editor e Cofre de Prompts para guardar instruções testadas e restaurar versões anteriores sempre que precisar.',
  },
];
