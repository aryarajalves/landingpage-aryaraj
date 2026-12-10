export interface ZapJordsTab {
  id: string;
  label: string;
  image: string;
  caption: string;
}

export interface ZapJordsFeature {
  title: string;
  desc: string;
}

export interface ZapJordsComparisonRow {
  feature: string;
  generic: string;
  zapjords: string;
}

export interface ZapJordsStep {
  step: string;
  title: string;
  desc: string;
}

export interface ZapJordsFaq {
  q: string;
  a: string;
}

export const ZAPJORDS_TABS: ZapJordsTab[] = [
  {
    id: 'atendimento',
    label: 'Atendimento & Copiloto IA',
    image: '/zapjords_page_atendimento.png',
    caption:
      'Central multi-atendentes em tempo real com contador da Janela 24h da Meta, atalhos rápidos (/), disparo de templates oficiais, integração com AgentFlow e Copiloto IA.',
  },
  {
    id: 'funis',
    label: 'Editor Visual de Funis',
    image: '/zapjords_page_funis.png',
    caption:
      'Monte fluxos visuais com mensagens Spintax, testes A/B, botões interativos, Smart Delay, envio de PDFs, horário comercial e ações automáticas de CRM.',
  },
  {
    id: 'kanban',
    label: 'Kanban de Vendas (CRM)',
    image: '/zapjords_page_kanban.png',
    caption:
      'Acompanhe o pipeline completo (Prospect, Lead, Oportunidade e Venda) integrado ao WhatsApp e à Hotmart, com total em negociação, vendas fechadas e taxa de conversão.',
  },
  {
    id: 'webhooks',
    label: 'Webhooks de Recuperação',
    image: '/zapjords_page_webhooks.png',
    caption:
      'Conecte Hotmart, Kiwify, Eduzz, ZapGroup, Formulários ou Landing Pages para disparar recuperações de carrinho, PIX gerado, boleto e boas-vindas automaticamente.',
  },
  {
    id: 'financeiro',
    label: 'Financeiro & Custos Meta',
    image: '/zapjords_page_financeiro.png',
    caption:
      'Monitore em tempo real a franquia gratuita de 1.000 mensagens de serviço/mês da Meta, custo por categoria (Marketing, Serviço e Utilidade) e faturamento de vendas.',
  },
  {
    id: 'historico',
    label: 'Histórico & Economia',
    image: '/zapjords_page_historico.png',
    caption:
      'Relatório completo por campanha com volume enviado, entregues, lidos, falhas, economia em disparos gratuitos dentro da janela 24h e conexão de funis aos botões.',
  },
];

export const ZAPJORDS_FEATURES: ZapJordsFeature[] = [
  {
    title: 'API Oficial da Meta (Anti-Ban)',
    desc: 'Rode seus disparos em massa, recorrentes e recuperações na infraestrutura oficial do WhatsApp sem depender de chip físico ou risco de queda em massa.',
  },
  {
    title: 'Funis Visuais + Spintax + Testes A/B',
    desc: 'Crie fluxos completos com variação automática de texto (Spintax), atrasos inteligentes (Smart Delay), envio de documentos PDF e restrição de horário comercial.',
  },
  {
    title: 'Atendimento Multi-Atendentes + Copiloto IA',
    desc: 'Equipe inteira atendendo no mesmo número oficial com fila de conversas, mensagens rápidas (/), histórico de acesso e botão para acionar agentes de IA (AgentFlow).',
  },
  {
    title: 'Kanban de Vendas & Leads Quentes',
    desc: 'Visualize oportunidades por etapa e produto, filtre quem está com janela de 24h aberta e acompanhe o desempenho individual de cada vendedor da equipe.',
  },
  {
    title: 'E-mail Marketing Integrado',
    desc: 'Além do WhatsApp, envie campanhas de e-mail em massa e funis automáticos via Brevo, Amazon SES, Resend ou SMTP direto no mesmo painel.',
  },
  {
    title: 'Financeiro Transparente & Sem Intermediários',
    desc: 'Acompanhe sua franquia gratuita de 1.000 conversas/mês e pague as tarifas diretamente para a Meta, sem ágio ou taxa por número de contatos cadastrados.',
  },
];

export const ZAPJORDS_COMPARISON: ZapJordsComparisonRow[] = [
  {
    feature: 'Cobrança por contatos na base',
    generic: 'Mensalidade dispara quanto mais leads você tem',
    zapjords: 'Instalado para sua empresa sem limite artificial de contatos',
  },
  {
    feature: 'Tarifa das mensagens na API Oficial',
    generic: 'Muitas cobram ágio em cima do valor da Meta',
    zapjords: 'Pagamento direto na sua conta Meta + painel de economia 24h',
  },
  {
    feature: 'CRM Kanban + Atendimento + Funis',
    generic: 'Exige contratar 2 ou 3 ferramentas separadas',
    zapjords: 'Tudo integrado no mesmo painel com Copiloto IA',
  },
  {
    feature: 'Webhooks de Checkout e Formulários',
    generic: 'Integrações limitadas ou pagas à parte',
    zapjords: 'Hotmart, Kiwify, Eduzz, ZapGroup e formulários nativos',
  },
  {
    feature: 'E-mail Marketing no mesmo lugar',
    generic: 'Precisa contratar plataforma de e-mail externa',
    zapjords: 'Disparos e funis de e-mail (SES/Brevo/Resend/SMTP) nativos',
  },
];

export const ZAPJORDS_STEPS: ZapJordsStep[] = [
  {
    step: '01',
    title: 'Instalação 100% por nossa conta',
    desc: 'A equipe do Aryaraj instala o ZapJords no seu servidor, configura domínio, SSL, filas RabbitMQ e homologa a conexão oficial com a Meta.',
  },
  {
    step: '02',
    title: 'Conexão de Webhooks e Templates',
    desc: 'Integramos seu checkout (Hotmart, Kiwify, Eduzz) e formulários, criamos seus templates oficiais e montamos seus funis de recuperação.',
  },
  {
    step: '03',
    title: 'Operação rodando com a sua equipe',
    desc: 'Seu time atende no mesmo número, acompanha o Kanban de Vendas e escala campanhas em massa com total visibilidade financeira.',
  },
];

export const ZAPJORDS_FAQS: ZapJordsFaq[] = [
  {
    q: 'O ZapJords usa a API Oficial do WhatsApp ou chip conectado por QR Code?',
    a: 'Usa a API Oficial da Meta (Cloud API), garantindo estabilidade para alto volume de disparos, multi-atendentes simultâneos e conformidade sem depender de celular ligado.',
  },
  {
    q: 'Quem fica responsável por instalar e configurar o ZapJords?',
    a: 'A equipe do Aryaraj cuida de toda a instalação no seu servidor, configuração da fila RabbitMQ, integração com a API Oficial da Meta e webhooks iniciais.',
  },
  {
    q: 'Consigo recuperar vendas de carrinho abandonado, PIX e boleto automaticamente?',
    a: 'Sim. Na aba Integrações Webhook você conecta Hotmart, Kiwify, Eduzz, ZapGroup ou seus formulários para disparar funis específicos para cada evento de venda.',
  },
  {
    q: 'Posso conectar o ZapJords ao meu agente de IA?',
    a: 'Sim! O painel possui botão direto para reenviar conversas ao AgentFlow, Copiloto IA no chat e suporte a chaves de API e MCP para conectar agentes externos.',
  },
  {
    q: 'Eu pago alguma taxa extra por mensagem para o ZapJords?',
    a: 'Não. Os custos de mensagens da API Oficial são pagos diretamente por você à Meta, e o painel Financeiro ainda mostra quanto você economiza usando a janela gratuita de 24h.',
  },
  {
    q: 'O ZapJords também faz disparos de e-mail marketing?',
    a: 'Sim. Além do WhatsApp na API Oficial, o sistema inclui módulo de E-mail Marketing com suporte a Amazon SES, Brevo, Resend ou SMTP próprio.',
  },
];
