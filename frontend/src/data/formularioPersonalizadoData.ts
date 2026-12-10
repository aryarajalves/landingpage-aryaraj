export interface FormTab {
  id: string;
  label: string;
  image: string;
  caption: string;
}

export interface FormFeature {
  title: string;
  desc: string;
}

export interface FormComparisonRow {
  feature: string;
  generic: string;
  custom: string;
}

export interface FormStep {
  step: string;
  title: string;
  desc: string;
}

export interface FormFaq {
  q: string;
  a: string;
}

export const FORM_TABS: FormTab[] = [
  {
    id: 'editor',
    label: 'Construtor & Ramificações',
    image: '/form_editor.png',
    caption:
      'Crie fluxos conversacionais com 15 tipos de perguntas, múltiplas ramificações condicionais (se escolher A, vai para o fluxo B) e preview ao vivo em Desktop, Tablet e Celular.',
  },
  {
    id: 'design',
    label: 'Design & 6 Temas',
    image: '/form_design.png',
    caption:
      'Escolha entre 6 temas prontos ou personalize cada cor em hexadecimal (botões, fundo, textos) para combinar 100% com a identidade da sua marca.',
  },
  {
    id: 'integracoes',
    label: 'Webhooks & Google Agenda',
    image: '/form_integracoes.png',
    caption:
      'Envie respostas em tempo real via Webhook (POST JSON) para n8n, Make ou CRM, conecte o Google Agenda (OAuth) para agendamentos e dispare lembretes automáticos.',
  },
  {
    id: 'resultados',
    label: 'Leads & Respostas Parciais',
    image: '/form_resultados.png',
    caption:
      'Acompanhe taxa de conclusão, filtre respostas concluídas (100%) ou parciais (quem começou e parou no meio) e exporte seus leads em CSV.',
  },
  {
    id: 'compartilhar',
    label: 'Link Público Direto',
    image: '/form_compartilhar.png',
    caption:
      'Gere o link público do formulário em 1 clique para divulgar na bio do Instagram, WhatsApp, anúncios ou botões da sua página de vendas.',
  },
  {
    id: 'dashboard',
    label: 'Gestão & Exportação JSON',
    image: '/form_dashboard.png',
    caption:
      'Gerencie todos os seus formulários, acompanhe respostas e conclusão em tempo real, e exporte ou importe fluxos completos em JSON para clonar rápido.',
  },
];

export const FORM_FEATURES: FormFeature[] = [
  {
    title: 'Experiência Conversacional (1 Pergunta por Vez)',
    desc: 'Layout focado com barra de progresso, atalho Enter e visualização responsiva que aumenta muito a taxa de conclusão frente a formulários longos tradicionais.',
  },
  {
    title: 'Lógica Condicional & Desqualificação',
    desc: 'Direcione o lead para ramificações diferentes conforme a resposta, pule perguntas ou envie para uma tela de término/desqualificação ou URL externa.',
  },
  {
    title: 'Agendamento Nativo no Google Agenda',
    desc: 'Conecte sua conta Google, defina dias, turnos, duração (15m a 120m) e intervalo entre reuniões para o próprio lead já marcar o horário.',
  },
  {
    title: 'Lembretes Automáticos via Webhook',
    desc: 'O formulário envia o aviso via Webhook (no dia da reunião e de 15m a 2h antes) para uma ferramenta externa — como o nosso ZapJords, n8n ou Typebot — realizar o disparo da mensagem.',
  },
  {
    title: 'Captura de Respostas Parciais',
    desc: 'Mesmo se o lead abandonar no meio do preenchimento, você acompanha respostas parciais e exporta os leads em CSV para recuperação.',
  },
  {
    title: '15 Tipos de Campos + Clonar em JSON',
    desc: 'Múltipla escolha, escolha com imagem, upload de arquivo, avaliação, telefone, e-mail e mais — além de exportar e importar formulários inteiros em JSON.',
  },
];

export const FORM_COMPARISON: FormComparisonRow[] = [
  {
    feature: 'Limite de respostas e mensalidade',
    generic: 'Cobra caro em dólar quando você passa do limite mensal',
    custom: 'Instalado no seu servidor sem limite artificial de respostas',
  },
  {
    feature: 'Lógica condicional por ramificações',
    generic: 'Restrita aos planos pagos mais caros',
    custom: 'Fluxos e ramificações ilimitados já liberados',
  },
  {
    feature: 'Agendamento no Google Agenda',
    generic: 'Exige pagar outra ferramenta separada (ex.: Calendly)',
    custom: 'Agenda nativa integrada direto dentro do formulário',
  },
  {
    feature: 'Lembretes para reduzir no-show',
    generic: 'Limitado a e-mail ou precisa de gambiarras',
    custom: 'Envia webhooks (no dia e antes da call) para ferramentas externas como o ZapJords dispararem',
  },
  {
    feature: 'Personalização visual (White-Label)',
    generic: 'Exibe marca e rodapé da plataforma alugada',
    custom: '6 temas + cores personalizadas e domínio próprio',
  },
];

export const FORM_STEPS: FormStep[] = [
  {
    step: '01',
    title: 'Instalação 100% por nossa conta',
    desc: 'A equipe do Aryaraj instala o sistema no seu servidor, configura seu domínio, SSL e deixa tudo pronto para você acessar.',
  },
  {
    step: '02',
    title: 'Monte seu funil de perguntas e agenda',
    desc: 'Crie suas perguntas, configure ramificações condicionais, conecte sua Google Agenda e personalize o visual com as cores da sua marca.',
  },
  {
    step: '03',
    title: 'Divulgue o link e automatize o WhatsApp',
    desc: 'Coloque o link no Instagram, anúncios ou páginas e envie leads qualificados e lembretes direto para o seu CRM ou WhatsApp via Webhook.',
  },
];

export const FORM_FAQS: FormFaq[] = [
  {
    q: 'Isso substitui Typeform, Tally e ferramentas de agendamento?',
    a: 'Sim. Você une o formato conversacional (uma pergunta por vez com lógica condicional) e o agendamento integrado ao Google Agenda no mesmo sistema, rodando no seu domínio.',
  },
  {
    q: 'Quem fica responsável por instalar e configurar o sistema?',
    a: 'A equipe técnica do Aryaraj faz toda a instalação no seu servidor e configuração do domínio. Você recebe o acesso pronto para criar seus formulários.',
  },
  {
    q: 'Consigo enviar os dados do lead para o WhatsApp ou meu CRM?',
    a: 'Sim. Na aba Integrar você cadastra sua URL de Webhook (POST JSON) para enviar cada resposta em tempo real para n8n, Make, Zapier, ZapJords ou seu CRM, com histórico de disparos.',
  },
  {
    q: 'Como funciona o agendamento e os lembretes de reunião?',
    a: 'Você conecta sua conta do Google Agenda e define dias, turnos, duração e intervalo entre reuniões. O formulário não faz o disparo da mensagem diretamente: ele envia um webhook automático (no dia e minutos antes da reunião) para que uma ferramenta externa — como a nossa ferramenta ZapJords, n8n ou outro sistema de disparo — envie o lembrete para o lead.',
  },
  {
    q: 'Consigo filtrar curiosos antes de deixar a pessoa agendar?',
    a: 'Sim! Usando as ramificações condicionais, você pode enviar quem tem perfil ideal para a tela de Google Agenda e direcionar quem não se encaixa para uma tela de agradecimento ou página alternativa.',
  },
  {
    q: 'Posso clonar um formulário pronto para usar em outro projeto?',
    a: 'Sim. Você pode exportar qualquer formulário em JSON e importar novamente com 1 clique mantendo perguntas, lógica condicional e tema.',
  },
];
