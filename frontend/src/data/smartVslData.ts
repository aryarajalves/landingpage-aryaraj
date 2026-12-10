export interface SmartVslTab {
  id: string;
  label: string;
  image: string;
  caption: string;
}

export interface SmartVslFeature {
  title: string;
  desc: string;
}

export interface SmartVslComparisonRow {
  feature: string;
  generic: string;
  smartvsl: string;
}

export interface SmartVslStep {
  step: string;
  title: string;
  desc: string;
}

export interface SmartVslFaq {
  q: string;
  a: string;
}

export const SMARTVSL_TABS: SmartVslTab[] = [
  {
    id: 'autoplay',
    label: 'Smart Autoplay™',
    image: '/smartvsl_autoplay.png',
    caption:
      'Inicia o vídeo automaticamente sem som com uma chamada animada personalizada ("CLIQUE PARA OUVIR") e opção de reiniciar do início quando o visitante desmuta.',
  },
  {
    id: 'turbo',
    label: 'Modo Turbo (0.5x a 2x)',
    image: '/smartvsl_turbo.png',
    caption:
      'Aceleração inteligente entre 0.5x e 2.0x preservando o tom vocal natural para prender espectadores com pressa até a hora da oferta.',
  },
  {
    id: 'metricas',
    label: 'Curva de Retenção & KPIs',
    image: '/smartvsl_metricas.png',
    caption:
      'Gráfico de retenção minuto a minuto com marcação exata da Oferta (Pitch), Plays Únicos, Play Rate, Tempo Médio, Horários de Pico (24h) e CTR.',
  },
  {
    id: 'estilizacao',
    label: 'Estilização 16:9 e 9:16',
    image: '/smartvsl_estilizacao.png',
    caption:
      'Personalize cantos arredondados, cor de destaque, formato e tamanho do botão central, capítulos e toggles individuais para cada controle do player.',
  },
  {
    id: 'embed',
    label: 'Embed & Dimensões',
    image: '/smartvsl_embed.png',
    caption:
      'Gere código Iframe Responsivo ou Widget Script em 1 clique. Sempre que alterar configurações do player ou do vídeo no painel, basta copiar e atualizar o código na sua página de vendas.',
  },
  {
    id: 'videos',
    label: 'Gestão de VSLs & Equipe',
    image: '/smartvsl_videos.png',
    caption:
      'Gerencie todos os seus vídeos (upload direto ou link externo CDN/HLS), convide membros com controle de função e acompanhe visualizações em um só painel.',
  },
];

export const SMARTVSL_FEATURES: SmartVslFeature[] = [
  {
    title: 'Smart Autoplay™ que Aumenta o Play Rate',
    desc: 'Evita o bloqueio de autoplay dos navegadores iniciando o vídeo em movimento com overlay animado totalmente personalizável para o primeiro toque.',
  },
  {
    title: 'Modo Turbo com Tom Vocal Natural',
    desc: 'Acelere a VSL (1.25x, 1.5x, até 2.0x) sem deixar a voz distorcida, retendo quem tem pressa até o momento do pitch.',
  },
  {
    title: 'Conteúdo Oculto (Pitch Delay)',
    desc: 'Libere automaticamente o botão de compra e blocos da página externa (classe delay-pitch) no segundo exato da sua oferta, com persistência para quem volta.',
  },
  {
    title: 'Player Flutuante (Picture-in-Picture)',
    desc: 'Quando o lead rola a página para ler os depoimentos, o vídeo continua acompanhando em um mini-player discreto no canto da tela.',
  },
  {
    title: 'Métricas Reais de Retenção e Horários',
    desc: 'Descubra exatamente onde as pessoas saem, quantas chegaram na oferta, quais os horários de pico (24h) e qual o Play Rate real da página.',
  },
  {
    title: 'Pixels & Proteção por Domínio',
    desc: 'Dispare eventos para Meta, Google e TikTok direto do player e bloqueie a exibição do seu vídeo em domínios não autorizados (Whitelist).',
  },
];

export const SMARTVSL_COMPARISON: SmartVslComparisonRow[] = [
  {
    feature: 'Mensalidade por visualizações',
    generic: 'Planos caros que sobem conforme seu tráfego escala',
    smartvsl: 'Estrutura própria instalada no seu servidor sem taxa por play',
  },
  {
    feature: 'Smart Autoplay™ + Modo Turbo',
    generic: 'Recursos bloqueados ou cobrados nos planos mais altos',
    smartvsl: 'Nativos e ilimitados em todos os seus vídeos',
  },
  {
    feature: 'Pitch Delay (Botão oculto)',
    generic: 'Depende de scripts externos ou gambiarras na página',
    smartvsl: 'Sincronizado direto pelo painel com persistência',
  },
  {
    feature: 'Proteção contra cópia do vídeo',
    generic: 'Link fácil de incorporar em sites de terceiros',
    smartvsl: 'Whitelist de domínios autorizados no painel',
  },
  {
    feature: 'Atualização do player no site',
    generic: 'Exige atualizar o código ou configurações na plataforma',
    smartvsl: 'Gera novo código Iframe/Widget pronto para copiar e atualizar em segundos',
  },
];

export const SMARTVSL_STEPS: SmartVslStep[] = [
  {
    step: '01',
    title: 'Instalação 100% por nossa conta',
    desc: 'A equipe do Aryaraj instala o SmartVSL no seu servidor, configura domínio e SSL e entrega o painel pronto para uso.',
  },
  {
    step: '02',
    title: 'Suba sua VSL e personalize o player',
    desc: 'Faça upload do vídeo ou conecte sua CDN/HLS, ajuste cores, Smart Autoplay™, Modo Turbo e o segundo exato do seu Pitch Delay.',
  },
  {
    step: '03',
    title: 'Cole o embed e acompanhe a retenção',
    desc: 'Insira o Iframe ou Widget na sua página de vendas e acompanhe em tempo real quantos leads chegam na sua oferta.',
  },
];

export const SMARTVSL_FAQS: SmartVslFaq[] = [
  {
    q: 'O SmartVSL é parecido com o VTurb / player da Hotmart?',
    a: 'Sim. Ele reúne os principais recursos focados em conversão (Smart Autoplay™, Modo Turbo, Pitch Delay, Player Flutuante, Capítulos e Curva de Retenção), com a vantagem de rodar em uma estrutura própria instalada para a sua operação.',
  },
  {
    q: 'Quem fica responsável por instalar o SmartVSL?',
    a: 'A equipe do Aryaraj cuida de toda a instalação técnica no seu servidor e configuração do domínio. Você só precisa acessar o painel e gerenciar seus vídeos.',
  },
  {
    q: 'Posso usar em quantas páginas de vendas e vídeos eu quiser?',
    a: 'Sim. Como o sistema fica instalado para a sua empresa, você pode cadastrar seus vídeos, personalizar estilos por funil e incorporar nas suas páginas.',
  },
  {
    q: 'Funciona em qualquer construtor de páginas (WordPress, Elementor, Atomicat, HTML)?',
    a: 'Sim. O painel gera o código em Iframe Responsivo ou Widget Script pronto para colar em qualquer construtor de páginas.',
  },
  {
    q: 'Se eu mudar a cor ou o tempo do Pitch Delay, preciso atualizar o código no site?',
    a: 'Sim. Sempre que você alterar configurações do player ou do vídeo no painel do SmartVSL, basta copiar o novo código de embed gerado e atualizar na sua página de vendas.',
  },
  {
    q: 'Consigo impedir que concorrentes incorporem minha VSL em outros sites?',
    a: 'Sim. Na aba Segurança & Domínios você ativa a Whitelist para liberar a reprodução apenas nos seus domínios oficiais.',
  },
];
