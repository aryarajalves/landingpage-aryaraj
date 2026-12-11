export type ToolStatus = 'ready' | 'building' | 'internal';

export interface ToolItem {
  id: string;
  name: string;
  description: string;
  status: ToolStatus;
  salesPageUrl: string;
}

export const TOOL_STATUS_LABELS: Record<ToolStatus, string> = {
  ready: 'Pronto para implantar',
  building: 'Em construção',
  internal: 'Uso interno',
};

/**
 * Catálogo centralizado de ferramentas e suas páginas de vendas.
 * Para adicionar ou atualizar um link, basta editar `salesPageUrl` abaixo.
 */
export const TOOLS_CATALOG: ToolItem[] = [
  {
    id: 'zapjords',
    name: 'ZapJords',
    description: 'Disparos em massa na API Oficial da Meta com funis e recuperação via webhooks.',
    status: 'ready',
    salesPageUrl: '/zapjords',
  },
  {
    id: 'agentflow',
    name: 'AgentFlow',
    description: 'Agentes de IA no WhatsApp treinados para qualificação, suporte e vendas 24/7.',
    status: 'ready',
    salesPageUrl: '/agentflow',
  },
  {
    id: 'zapgroup',
    name: 'ZapGroup',
    description: 'Gestão automatizada de grupos de lançamento e comunidades no WhatsApp.',
    status: 'ready',
    salesPageUrl: '',
  },
  {
    id: 'smartvsl',
    name: 'SmartVSL',
    description: 'Player de VSL inteligente (parecido com o da Hotmart) com foco em retenção e conversão.',
    status: 'ready',
    salesPageUrl: '/smartvsl',
  },
  {
    id: 'area-de-membros',
    name: 'Área de Membros',
    description: 'Plataforma própria de aulas, comunidade e gamificação instalada para seu infoproduto.',
    status: 'ready',
    salesPageUrl: '/area-de-membros',
  },
  {
    id: 'formulario-personalizado',
    name: 'Formulário Personalizado',
    description: 'Formulários inteligentes de captação e qualificação instalados no servidor do cliente.',
    status: 'ready',
    salesPageUrl: '/formulario-personalizado',
  },
  {
    id: 'hotwebinar',
    name: 'HotWebinar',
    description: 'Estrutura de webinário automatizado para funis perpétuos e lançamentos.',
    status: 'building',
    salesPageUrl: '',
  },
  {
    id: 'checkout-personalizado',
    name: 'Checkout Personalizado',
    description: 'Checkout próprio otimizado para conversão, upsell e instalação no servidor do cliente.',
    status: 'building',
    salesPageUrl: '',
  },
];
