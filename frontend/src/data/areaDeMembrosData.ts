export interface ShowcaseTab {
  id: string;
  label: string;
  image: string;
  caption: string;
}

export interface FeatureItem {
  title: string;
  desc: string;
}

export interface FaqItem {
  q: string;
  a: string;
}

export interface ComparisonRow {
  feature: string;
  common: string;
  custom: string;
}

export interface ImplementationStep {
  step: string;
  title: string;
  desc: string;
}

export const STUDENT_TABS: ShowcaseTab[] = [
  {
    id: 'player',
    label: 'Player com IA & Capítulos',
    image: '/membros_player.png',
    caption:
      'Player próprio com marca d’água antipirataria dinâmica, capítulos clicáveis na barra, transcrição e resumo automático por IA, materiais complementares e anotações do aluno.',
  },
  {
    id: 'vitrine',
    label: 'Vitrine & Combos',
    image: '/membros_vitrine.png',
    caption:
      'Catálogo moderno que permite agrupar cursos e ferramentas/apps no mesmo pacote, além de exibir produtos fechados com selo de acesso restrito para gerar novas vendas orgânicas.',
  },
  {
    id: 'comunidade',
    label: 'Comunidade por Canais',
    image: '/membros_comunidade.png',
    caption:
      'Chat interno organizado por turmas e assuntos, com respostas em tópicos, menções (@), envio de áudio, gravação de vídeo pela câmera, arquivos e mensagens diretas (DMs).',
  },
  {
    id: 'ranking',
    label: 'Gamificação & Ranking',
    image: '/membros_ranking.png',
    caption:
      'Sistema de pontuação com 20 níveis/elos (do Bronze à Lenda Suprema), pódio Top 3, ranking mensal e histórico geral para incentivar a conclusão das aulas.',
  },
  {
    id: 'config',
    label: 'Temas & Personalização',
    image: '/membros_config.png',
    caption:
      'O aluno pode escolher o tema visual da área (Netflix Dark, Preto OLED, Grafite, Azul Meia-Noite ou Claro Clássico), configurar perfil e ativar reprodução automática.',
  },
];

export const ADMIN_TABS: ShowcaseTab[] = [
  {
    id: 'admin-cursos',
    label: 'Cursos, Combos & IA',
    image: '/membros_admin_cursos.png',
    caption:
      'Crie cursos e aplicativos, importe pastas inteiras de aulas em lote, gere títulos, descrições e Mapas Mentais interativos com IA, e configure anúncios de upsell por progresso.',
  },
  {
    id: 'admin-alunos',
    label: 'Alunos & Disparo em Massa',
    image: '/membros_admin_alunos.png',
    caption:
      'Acompanhe quem está online em tempo real, filtre alunos por engajamento, nível ou % concluída, aplique etiquetas e faça disparos em massa direto dentro da plataforma.',
  },
  {
    id: 'admin-funis',
    label: 'Funis de Mensagens (DM)',
    image: '/membros_admin_funis.png',
    caption:
      'Construtor visual de funis automáticos no chat privado (DM) organizados por pastas, para dar boas-vindas, recuperar alunos sumidos ou ofertar mentorias.',
  },
  {
    id: 'admin-webhooks',
    label: 'Webhooks por Progresso',
    image: '/membros_admin_webhooks.png',
    caption:
      'Dispare integrações automáticas quando um aluno atingir 25%, 50%, 75% ou 100% do curso — ideal para parabenizar no WhatsApp ou destravar bônus e ofertas.',
  },
  {
    id: 'admin-config',
    label: 'White-Label, API & Tutor IA',
    image: '/membros_admin_config.png',
    caption:
      'Configure logo, marca, App instalável (PWA) no celular, Tutor IA treinado nas próprias aulas (RAG), chaves de API e integração com n8n, Make ou agentes.',
  },
];

export const STUDENT_FEATURES: FeatureItem[] = [
  {
    title: 'Tutor IA Treinado nas Suas Aulas',
    desc: 'Base de conhecimento indexada direto no conteúdo do curso para tirar dúvidas do aluno na hora, com controle de cota e redirecionamento para novos produtos.',
  },
  {
    title: 'Player Completo + Mapas Mentais',
    desc: 'Capítulos na barra de tempo, resumo automático por IA, mapas mentais interativos, apostilas para download, anotações pessoais e avaliação por estrelas.',
  },
  {
    title: 'Comunidade por Canais, DMs e Vagas',
    desc: 'Canais de conversa por curso, fórum de dúvidas com respostas oficiais, mural de Apresente-se, Depoimentos e até mural de Vagas & Serviços para alunos.',
  },
  {
    title: 'Gamificação com 20 Níveis & Pódio',
    desc: 'Ranking mensal e histórico geral com elos, conquistas e pontuação por aulas concluídas e participação ativa na comunidade.',
  },
  {
    title: 'Eventos Ao Vivo & Gravações',
    desc: 'Agenda de mentorias e aulas ao vivo em Horário de Brasília com confirmação de presença, histórico de gravações e botão direto para o Google Agenda.',
  },
  {
    title: 'Antipirataria & Certificado com QR Code',
    desc: 'Marca d’água dinâmica com o e-mail do aluno exibida sobre o vídeo e emissão automática de certificado em PDF com QR Code ao atingir 100%.',
  },
];

export const ADMIN_FEATURES: FeatureItem[] = [
  {
    title: 'Gestão em Lote & Upsell por Progresso',
    desc: 'Importe pastas de aulas de uma vez, monte combos unindo cursos e aplicativos e exiba ofertas automáticas quando o aluno bater 35%, 50% ou 75% do curso.',
  },
  {
    title: 'Funis de DM & Disparo em Massa',
    desc: 'Crie fluxos automáticos de mensagens privadas e dispare comunicados ou ofertas segmentando por curso, etiqueta, nível ou engajamento.',
  },
  {
    title: 'Webhooks aos 25%, 50%, 75% e 100%',
    desc: 'Conecte o avanço do aluno ao seu WhatsApp ou CRM em tempo real para enviar parabéns, cobrar quem travou ou oferecer seu próximo produto na hora certa.',
  },
  {
    title: 'White-Label + App Instalável no Celular',
    desc: 'Totalmente com o seu domínio, logo, cores e ícone de aplicativo instalável (PWA) para o aluno acessar direto da tela inicial do celular.',
  },
  {
    title: 'Moderação, Convites e Controle Total',
    desc: 'Aprove depoimentos, resolva relatos de aulas com 1 clique, gere links de convite, importe alunos em massa e acompanhe quem está online agora.',
  },
  {
    title: 'Chaves de API & Servidor MCP para IA',
    desc: 'Integre facilmente com n8n, Make, ZapJords e agentes de inteligência artificial para automatizar liberações, relatórios e atendimento.',
  },
];

export const MEMBROS_FAQS: FaqItem[] = [
  {
    q: 'Isso substitui a área de membros da Hotmart ou Kiwify?',
    a: 'Sim. Você continua vendendo no seu checkout preferido (Hotmart, Kiwify, Cakto, checkout próprio) e libera o acesso automaticamente na sua própria área de membros, entregando aulas, bônus, comunidade e aplicativos no mesmo lugar.',
  },
  {
    q: 'Como os alunos acessam? Precisam baixar algum aplicativo na loja?',
    a: 'O aluno acessa pelo navegador (computador ou celular) e pode instalar o aplicativo direto na tela inicial (PWA) com o nome e ícone da sua marca, sem depender de aprovação na App Store ou Play Store.',
  },
  {
    q: 'A plataforma fica no meu domínio e com a minha marca?',
    a: 'Sim. A estrutura é instalada para a sua operação (White-Label completo): seu domínio, seu logotipo, banner personalizado na tela de login, cores e links oficiais.',
  },
  {
    q: 'Os alunos precisam pagar ou criar conta fora para usar a comunidade?',
    a: 'Não precisam criar conta em aplicativo externo nem pagar pela comunidade: basta o aluno criar a conta dele na própria área de membros (ou receber o acesso automático após a compra) para já usar os canais, mensagens diretas (DMs), fórum de dúvidas, ranking e mural de vagas no mesmo ambiente. O único recurso que pode ser cobrado à parte — caso você queira monetizar — é o Tutor IA.',
  },
  {
    q: 'Como funciona o Tutor IA para responder dúvidas dos alunos?',
    a: 'Você indexa as aulas e transcrições na Base de Conhecimento (RAG) com 1 clique. O Tutor IA passa a responder os alunos com base no conteúdo real do seu curso. No painel, você escolhe se libera uma cota gratuita para os alunos ou se cobra assinatura paga pelo Tutor IA através do seu link de checkout.',
  },
  {
    q: 'Como funciona a proteção contra pirataria e compartilhamento de conta?',
    a: 'O player exibe marca d’água dinâmica com o e-mail do aluno logado sobre o vídeo, o que inibe gravações e vazamentos, além de controle de acessos e permissões por produto.',
  },
  {
    q: 'O aluno recebe certificado ao terminar o curso?',
    a: 'Sim. Assim que o aluno atinge 100% de conclusão das aulas do curso, a plataforma libera automaticamente o Certificado Oficial em PDF com QR Code de verificação.',
  },
  {
    q: 'Posso vender outros cursos e mentorias lá dentro?',
    a: 'Sim! Produtos que o aluno ainda não comprou aparecem na vitrine com selo de acesso restrito e botão de informações, além de anúncios de upsell programados conforme o aluno avança nas aulas.',
  },
  {
    q: 'Quem fica responsável por instalar e configurar a plataforma?',
    a: 'Nossa equipe técnica (Aryaraj Tecnologia) cuida de 100% da instalação no servidor, configuração do seu domínio, certificado de segurança, personalização da sua marca e entrega pronta para você só subir suas aulas ou gerenciar os alunos.',
  },
];

export const COMPARISON_ROWS: ComparisonRow[] = [
  {
    feature: 'Marca, domínio e visual',
    common: 'Layout padrão igual ao de todo mundo',
    custom: '100% sua marca, seu domínio e tema Netflix/OLED',
  },
  {
    feature: 'App no celular do aluno',
    common: 'Acesso genérico sem sua identidade',
    custom: 'App instalável (PWA) com seu nome e ícone',
  },
  {
    feature: 'Tutor IA treinado nas aulas',
    common: 'Não possui (suporte manual)',
    custom: 'Tutor IA com Base RAG e opção de assinatura paga',
  },
  {
    feature: 'Comunidade e DMs',
    common: 'Depende de grupos externos bagunçados',
    custom: 'Canais organizados, DMs, ranking e mural de vagas',
  },
  {
    feature: 'Vendas internas e automação',
    common: 'Vitrine limitada ou inexistente',
    custom: 'Upsell por progresso + Funis de DM + Webhooks 25–100%',
  },
];

export const IMPLEMENTATION_STEPS: ImplementationStep[] = [
  {
    step: '01',
    title: 'Instalação 100% por nossa conta',
    desc: 'A equipe do Aryaraj instala toda a infraestrutura no seu servidor, configura seu domínio, SSL e ativa o app instalável (PWA) — você não precisa mexer com código.',
  },
  {
    step: '02',
    title: 'Sua marca e integração com checkout',
    desc: 'Aplicamos seu logo, cores, banner de login e conectamos seu checkout para liberar o acesso dos alunos automaticamente após a compra.',
  },
  {
    step: '03',
    title: 'IA, aulas e entrega pronta para escalar',
    desc: 'Organizamos seus cursos, ativamos o Tutor IA nas suas aulas, configuramos webhooks de progresso e te entregamos tudo pronto para usar.',
  },
];
