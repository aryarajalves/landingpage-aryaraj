import React, { useState } from 'react';
import '../estilos/AppsShowcase.css';
import { 
  GraduationCap, 
  MessageSquare, 
  Trophy, 
  Zap, 
  ShoppingBag, 
  CheckCircle2, 
  Sparkles, 
  ArrowRight,
  ShieldCheck
} from 'lucide-react';
import { trackClick } from '../utils/tracking';
import { WHATSAPP_LINK } from '../config';

interface ShowcaseTab {
  id: string;
  label: string;
  badge: string;
  title: string;
  description: string;
  image: string;
  icon: React.ReactNode;
  highlights: string[];
}

export default function AppsShowcase() {
  const tabs: ShowcaseTab[] = [
    {
      id: 'aulas',
      label: 'Aulas & Módulos Ilustrados',
      badge: 'Experiência do Aluno',
      title: 'Trilha de Conteúdo com Módulos Ilustrados & IA',
      description: 'Área de membros cinematográfica com cards visuais exclusivos para cada módulo da jornada (Bússola Astrológica, Sol, Lua, Mercúrio...), player centralizado com play instantâneo e mapas mentais integrados via IA para reter o aluno.',
      image: '/case_astrowake_aulas.png',
      icon: <GraduationCap size={18} />,
      highlights: [
        'Cards visuais temáticos para cada módulo da jornada',
        'Player de vídeo de alta performance com barra de progresso',
        'Mapas mentais gerados com IA direto no conteúdo'
      ]
    },
    {
      id: 'comunidade',
      label: 'Comunidade em Tempo Real',
      badge: 'Fim do Grupo de WhatsApp',
      title: 'Comunidade Própria Estilo Discord / Slack',
      description: 'Chega de mandar seus alunos para grupos caóticos no WhatsApp ou Facebook. Uma comunidade própria dividida em canais por curso, com suporte a mensagens em tempo real, envio de áudios, mídias e lista de membros ativos.',
      image: '/case_astrowake_comunidade.png',
      icon: <MessageSquare size={18} />,
      highlights: [
        'Canais temáticos organizados por turmas, cursos e dúvidas',
        'Envio de áudios, imagens, threads e menções diretas',
        'Seus alunos e seus dados protegidos dentro do seu domínio'
      ]
    },
    {
      id: 'ranking',
      label: 'Gamificação & Ranking',
      badge: 'Retenção & LTV',
      title: 'Pódio de Alunos, Níveis e Insígnias de Conquista',
      description: 'Transforme o seu curso em uma jornada viciante. Sistema completo de pontuação por aulas concluídas e respostas na comunidade, com classificação mensal, níveis (Bronze, Prata, Ouro) e títulos personalizados.',
      image: '/case_astrowake_ranking.png',
      icon: <Trophy size={18} />,
      highlights: [
        'Pódio visual de 1º, 2º e 3º lugares atualizado em tempo real',
        'Níveis e insígnias como "Mestre da Comunidade"',
        'Redução comprovada da taxa de cancelamento e reembolso'
      ]
    },
    {
      id: 'funis',
      label: 'Funis & Automações',
      badge: 'Recuperação Ativa',
      title: 'Automação de Mensagens no Chat Privado',
      description: 'Diferencial exclusivo que nenhuma plataforma tradicional oferece: crie fluxos visuais inteligentes de mensagens para reengajar alunos inativos, parabenizar por metas concluídas e vender mentorias de maior ticket no 1 a 1.',
      image: '/case_astrowake_funis.png',
      icon: <Zap size={18} />,
      highlights: [
        'Disparos automáticos baseados no progresso do aluno',
        'Intervenção no chat privado antes que o aluno desista do curso',
        'Canal direto e seguro para upsell de novos produtos e mentorias'
      ]
    },
    {
      id: 'vitrine',
      label: 'Vitrine Multi-Produtos',
      badge: 'Monetização Flexível',
      title: 'Gestão de Cursos, Combos e Ferramentas Próprias',
      description: 'Venda cursos avulsos, combos com liberação simultânea e ferramentas SaaS em um só lugar. Totalmente integrado via Webhooks com a Kiwify, Hotmart ou Eduzz para liberação imediata pós-compra.',
      image: '/case_astrowake_vitrine.png',
      icon: <ShoppingBag size={18} />,
      highlights: [
        'Criação de pacotes (Combo de curso + ferramenta prática)',
        'Integração instantânea com Webhooks de qualquer checkout',
        'Liberação e bloqueio automático de acesso sem intervenção manual'
      ]
    }
  ];

  const [activeTab, setActiveTab] = useState<ShowcaseTab>(tabs[0]);

  const handleTabChange = (tab: ShowcaseTab) => {
    setActiveTab(tab);
    trackClick(`apps_showcase_tab_${tab.id}`);
  };

  const whatsappUrl = `${WHATSAPP_LINK}&text=Olá%20Aryaraj!%20Vi%20a%20plataforma%20Astrowake%20no%20site%20e%20quero%20um%20projeto%20personalizado%20assim%20para%20o%20meu%20infoproduto.`;

  return (
    <section className="apps-showcase-section" id="cases" data-testid="apps-showcase">
      <div className="container">
        {/* Cabeçalho da Seção */}
        <div className="apps-showcase-header">
          <div className="apps-showcase-badge" data-testid="apps-showcase-badge">
            <Sparkles size={16} />
            <span>PROJETO REAL EM PRODUÇÃO</span>
          </div>
          <h2 className="apps-showcase-title">
            Veja por Dentro de uma <span className="highlight">Plataforma Real</span> Desenvolvida por Nós
          </h2>
          <p className="apps-showcase-subtitle">
            Nada de promessas teóricas. Conheça as telas e mecânicas da <strong>Comunidade Astrowake</strong>, uma plataforma completa entregue para infoproduto com área pedagógica, comunidade estilo Discord e gamificação:
          </p>
        </div>

        {/* Navegação de Abas */}
        <div className="apps-showcase-tabs" role="tablist">
          {tabs.map((tab) => {
            const isActive = tab.id === activeTab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                aria-selected={isActive}
                className={`apps-showcase-tab-btn ${isActive ? 'active' : ''}`}
                onClick={() => handleTabChange(tab)}
                data-testid={`apps-showcase-tab-${tab.id}`}
              >
                <span className="tab-icon">{tab.icon}</span>
                <span className="tab-label">{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Conteúdo da Aba Ativa */}
        <div className="apps-showcase-content">
          {/* Card Esquerdo: Informações de Negócio */}
          <div className="apps-showcase-info">
            <span className="apps-showcase-card-badge">{activeTab.badge}</span>
            <h3 className="apps-showcase-card-title">{activeTab.title}</h3>
            <p className="apps-showcase-card-desc">{activeTab.description}</p>

            <div className="apps-showcase-highlights">
              {activeTab.highlights.map((h, i) => (
                <div key={i} className="apps-showcase-highlight-item">
                  <CheckCircle2 size={18} className="highlight-check" />
                  <span>{h}</span>
                </div>
              ))}
            </div>

            <div className="apps-showcase-cta-box">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="apps-showcase-btn"
                onClick={() => trackClick('apps_showcase_cta')}
                data-testid="apps-showcase-cta"
              >
                <span>Quero Uma Estrutura Assim</span>
                <ArrowRight size={18} />
              </a>
              <div className="apps-showcase-guarantee">
                <ShieldCheck size={16} style={{ color: '#059669' }} />
                <span>100% sob medida com a identidade do seu infoproduto</span>
              </div>
            </div>
          </div>

          {/* Card Direito: Mockup da Interface */}
          <div className="apps-showcase-preview">
            <div className="apps-mockup-window">
              <div className="apps-mockup-bar">
                <div className="window-dots">
                  <span className="dot dot-red"></span>
                  <span className="dot dot-yellow"></span>
                  <span className="dot dot-green"></span>
                </div>
                <div className="window-address">
                  <span>app.astrowake.com.br</span>
                </div>
              </div>
              <div className="apps-mockup-screen">
                <img
                  src={activeTab.image}
                  alt={activeTab.title}
                  className="apps-mockup-img"
                  data-testid="apps-showcase-image"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
