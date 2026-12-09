import React, { useEffect } from 'react';
import '../estilos/LinktreePage.css';
import { 
  ArrowRight, 
  ShieldCheck, 
  Bot, 
  Smartphone, 
  Handshake, 
  Sparkles, 
  MessageCircle
} from 'lucide-react';
import { trackClick } from '../utils/tracking';
import { WHATSAPP_NUMBER } from '../config';
import Footer from '../components/Footer';

interface LinktreePageProps {
  onNavigate?: (path: string) => void;
}

const LinktreePage: React.FC<LinktreePageProps> = ({ onNavigate }) => {
  useEffect(() => {
    document.title = 'Diagnóstico Técnico & Serviços • Aryaraj';
  }, []);

  const whatsappDiagnosticUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=Ol%C3%A1%20Aryaraj!%20Vim%20pelo%20Instagram%20e%20gostaria%20de%20agendar%20um%20diagn%C3%B3stico%20t%C3%A9cnico%20da%20minha%20opera%C3%A7%C3%A3o%20de%20infoproduto.`;

  const handleNavigate = (path: string, eventName: string, e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    trackClick(eventName);
    if (onNavigate) {
      onNavigate(path);
    } else {
      window.history.pushState(null, '', path);
      window.dispatchEvent(new PopStateEvent('popstate'));
    }
  };

  return (
    <div className="linktree-container" data-testid="linktree-page">
      {/* Decorative Glows */}
      <div className="glow-container">
        <div className="glow-purple"></div>
        <div className="glow-cyan"></div>
        <div className="glow-green"></div>
      </div>

      <div className="linktree-card">
        {/* Foto de Perfil / Avatar */}
        <div className="linktree-avatar">
          <img
            src="/aryaraj-perfil.jpg"
            alt="Aryaraj"
            className="linktree-avatar-img"
          />
        </div>

        {/* Badge de Promessa da Bio */}
        <div className="linktree-badge" data-testid="linktree-badge">
          <Sparkles size={14} className="linktree-badge-icon" />
          <span>Diagnóstico Estratégico & Técnico</span>
        </div>

        {/* Título & Descrição alinhados com o Message Match */}
        <h1 className="linktree-title">
          Diagnóstico Técnico <span className="highlight">da sua Operação</span>
        </h1>
        <p className="linktree-desc">
          Identifique onde sua operação de infoproduto está travando escala, tomando bloqueios ou perdendo vendas por falta de tecnologia.
        </p>

        {/* Filtro de Público (Para quem é) */}
        <p className="linktree-audience-filter" data-testid="linktree-audience-filter">
          Para infoprodutores que já têm audiência e querem vender sem travar na tecnologia.
        </p>

        {/* Container de Links */}
        <div className="linktree-links">
          {/* CTA Principal de Conversão (Hero Button - 1 a 1 via WhatsApp) */}
          <a
            href={whatsappDiagnosticUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="linktree-btn linktree-btn-hero"
            onClick={() => trackClick('linktree_btn_diagnostico')}
            data-testid="linktree-btn-diagnostico"
          >
            <div className="linktree-hero-badge">
              <span>🔥 100% Gratuito & Direto no WhatsApp</span>
            </div>
            <div className="linktree-btn-content">
              <div className="linktree-btn-icon hero-icon">
                <MessageCircle size={26} />
              </div>
              <div className="linktree-btn-text">
                <span className="linktree-btn-title">Agendar Diagnóstico da Operação</span>
                <span className="linktree-btn-sub">Análise técnica 1 a 1 para destravar sua escala</span>
              </div>
            </div>
            <ArrowRight size={22} className="linktree-hero-arrow" />
          </a>

          {/* O que acontece no diagnóstico */}
          <div className="linktree-diagnostic-info" data-testid="linktree-diagnostic-info">
            <p className="linktree-diagnostic-title">
              <strong>O que você leva em 30 min (sem compromisso):</strong>
            </p>
            <ul className="linktree-diagnostic-list">
              <li>Onde sua operação está travando por falta de tecnologia</li>
              <li>O que dá para plugar rápido (API Oficial e Agente de IA para vendas e suporte)</li>
              <li>Se vale criar um app ou ferramenta própria para o seu infoproduto</li>
            </ul>
          </div>

          {/* Quem vai falar com você */}
          <div className="linktree-about-card" data-testid="linktree-about-card">
            <p>
              <strong>Quem vai falar com você:</strong> Sou o Aryaraj. Programo desde 2017, estou no digital desde 2020 e hoje cuido da parte técnica de operações de infoprodutores.
            </p>
          </div>

          {/* Divisor Visual de Redução de Fricção (Opções Secundárias) */}
          <div className="linktree-divider" data-testid="linktree-divider">
            <span>Ou conheça nossas soluções específicas</span>
          </div>

          {/* 1. API Oficial do WhatsApp */}
          <a
            href="/apioficial"
            className="linktree-btn linktree-btn-secondary"
            onClick={(e) => handleNavigate('/apioficial', 'linktree_btn_apioficial', e)}
            data-testid="linktree-btn-apioficial"
          >
            <div className="linktree-btn-content">
              <div className="linktree-btn-icon" style={{ color: '#059669' }}>
                <ShieldCheck size={22} />
              </div>
              <div className="linktree-btn-text">
                <span className="linktree-btn-title">API Oficial do WhatsApp</span>
                <span className="linktree-btn-sub">Infraestrutura em nuvem, multi-atendentes e anti-ban</span>
              </div>
            </div>
            <ArrowRight size={18} />
          </a>

          {/* 2. Implementação de IA no WhatsApp */}
          <a
            href="/agente-whatsapp"
            className="linktree-btn linktree-btn-secondary"
            onClick={(e) => handleNavigate('/agente-whatsapp', 'linktree_btn_ia', e)}
            data-testid="linktree-btn-ia"
          >
            <div className="linktree-btn-content">
              <div className="linktree-btn-icon" style={{ color: '#7c3aed' }}>
                <Bot size={22} />
              </div>
              <div className="linktree-btn-text">
                <span className="linktree-btn-title">Implementação de IA no WhatsApp</span>
                <span className="linktree-btn-sub">Agentes inteligentes, qualificação e vendas 24/7</span>
              </div>
            </div>
            <ArrowRight size={18} />
          </a>

          {/* 3. Criação de Aplicativos para Infoproduto */}
          <a
            href="/aplicativos"
            className="linktree-btn linktree-btn-secondary"
            onClick={(e) => handleNavigate('/aplicativos', 'linktree_btn_apps', e)}
            data-testid="linktree-btn-apps"
          >
            <div className="linktree-btn-content">
              <div className="linktree-btn-icon" style={{ color: '#0284c7' }}>
                <Smartphone size={22} />
              </div>
              <div className="linktree-btn-text">
                <span className="linktree-btn-title">Criação de Aplicativos</span>
                <span className="linktree-btn-sub">App próprio sob medida que resolve a dor da sua audiência</span>
              </div>
            </div>
            <ArrowRight size={18} />
          </a>

          {/* 4. Co-Produção Tecnológica */}
          <a
            href="/coproducao"
            className="linktree-btn linktree-btn-secondary"
            onClick={(e) => handleNavigate('/coproducao', 'linktree_btn_coproducao', e)}
            data-testid="linktree-btn-coproducao"
          >
            <div className="linktree-btn-content">
              <div className="linktree-btn-icon" style={{ color: '#4f46e5' }}>
                <Handshake size={22} />
              </div>
              <div className="linktree-btn-text">
                <span className="linktree-btn-title">Co-Produção Tecnológica</span>
                <span className="linktree-btn-sub">Apoio completo de Aryaraj e equipe técnica no seu projeto</span>
              </div>
            </div>
            <ArrowRight size={18} />
          </a>
        </div>
      </div>

      {/* Rodapé Oficial Padronizado */}
      <Footer />
    </div>
  );
};

export default LinktreePage;
