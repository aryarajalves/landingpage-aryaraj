import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bot,
  ChevronDown,
  ChevronUp,
  Cpu,
  Sparkles,
} from 'lucide-react';
import '../estilos/AgentFlowPage.css';
import { WHATSAPP_LINK } from '../config';
import { trackClick } from '../utils/tracking';
import {
  AGENTFLOW_COMPARISON,
  AGENTFLOW_FAQS,
  AGENTFLOW_FEATURES,
  AGENTFLOW_STEPS,
  AGENTFLOW_TABS,
} from '../data/agentFlowData';
import Footer from '../components/Footer';

interface AgentFlowPageProps {
  onNavigate?: (path: string) => void;
}

const AgentFlowPage: React.FC<AgentFlowPageProps> = ({ onNavigate }) => {
  const [activeTabId, setActiveTabId] = useState<string>(AGENTFLOW_TABS[0].id);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  useEffect(() => {
    document.title = 'AgentFlow • Aryaraj Tecnologia';
    window.scrollTo(0, 0);
  }, []);

  const activeTab = AGENTFLOW_TABS.find((t) => t.id === activeTabId) || AGENTFLOW_TABS[0];
  const whatsappUrl = `${WHATSAPP_LINK}&text=Ol%C3%A1%20Aryaraj!%20Vi%20a%20p%C3%A1gina%20do%20AgentFlow%20e%20quero%20implantar%20agentes%20de%20IA%20na%20minha%20opera%C3%A7%C3%A3o.`;

  const handleBack = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    trackClick('agentflow_nav_back');
    if (onNavigate) {
      onNavigate('/ferramentas');
    } else {
      window.history.pushState(null, '', '/ferramentas');
      window.dispatchEvent(new PopStateEvent('popstate'));
    }
  };

  return (
    <div className="af-page" data-testid="agentflow-page">
      <nav className="af-navbar">
        <div className="container af-nav-container">
          <div className="af-nav-left">
            <a href="/ferramentas" onClick={handleBack} className="btn-af-back" data-testid="btn-agentflow-back">
              <ArrowLeft size={16} />
              <span>Voltar</span>
            </a>
            <div className="af-brand">
              <div className="af-brand-icon">
                <Bot size={18} />
              </div>
              <div className="af-brand-text">
                <h3>AgentFlow</h3>
                <span>Agentes de IA & RAG</span>
              </div>
            </div>
          </div>

          <div className="af-nav-links">
            <a href="#tour-agentflow" className="af-nav-link">Por Dentro</a>
            <a href="#recursos-agentflow" className="af-nav-link">Recursos</a>
            <a href="#comparativo-agentflow" className="af-nav-link">Comparativo</a>
            <a href="#faq-agentflow" className="af-nav-link">Dúvidas</a>
          </div>
        </div>
      </nav>

      <section className="af-hero">
        <div className="container af-hero-inner">
          <div className="af-badge">
            <Sparkles size={15} />
            <span>RAG Avançado + Cache Semântico + Stress Test</span>
          </div>

          <h1 className="af-hero-title">
            Seus <span className="af-hero-highlight">Agentes de IA</span> atendendo, qualificando e vendendo 24/7 com custo controlado
          </h1>

          <p className="af-hero-desc">
            Crie agentes inteligentes treinados na sua base de conhecimento, com economia de até 90% em tokens (Cache Semântico + Cost Router), funis com áudio em primeira pessoa, CRM Pipeline e integração direta ao WhatsApp Oficial.
          </p>

          <div className="af-hero-ctas">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-af-primary"
              onClick={() => trackClick('agentflow_hero_cta')}
            >
              <span>Quero Implantar o AgentFlow</span>
              <ArrowRight size={18} />
            </a>
            <a href="#tour-agentflow" className="btn-af-outline">
              <span>Ver Telas Reais do Sistema</span>
            </a>
          </div>
        </div>
      </section>

      <section className="af-showcase-section" id="tour-agentflow">
        <div className="container">
          <div className="af-section-header">
            <h2 className="af-section-title">Conheça o AgentFlow por dentro</h2>
            <p className="af-section-subtitle">
              Prints reais do painel em produção. Navegue pelas abas abaixo para explorar cada módulo.
            </p>
          </div>

          <div className="af-tabs">
            {AGENTFLOW_TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                className={`af-tab-btn ${activeTabId === tab.id ? 'active' : ''}`}
                onClick={() => {
                  setActiveTabId(tab.id);
                  trackClick(`agentflow_tab_${tab.id}`);
                }}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="af-preview-card">
            <p className="af-preview-caption">{activeTab.caption}</p>
            <img
              src={activeTab.image}
              alt={activeTab.label}
              className="af-preview-img"
            />
          </div>
        </div>
      </section>

      <section className="af-features-section" id="recursos-agentflow">
        <div className="container">
          <div className="af-section-header">
            <h2 className="af-section-title">Engenharia de IA pronta para vendas reais</h2>
            <p className="af-section-subtitle">
              Segurança, controle de custos, aprendizado contínuo e integração comercial no mesmo lugar.
            </p>
          </div>

          <div className="af-cards-grid">
            {AGENTFLOW_FEATURES.map((feat) => (
              <div key={feat.title} className="af-card">
                <div className="af-card-icon">
                  <Cpu size={20} />
                </div>
                <h3>{feat.title}</h3>
                <p>{feat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="af-compare-section" id="comparativo-agentflow">
        <div className="container">
          <div className="af-section-header">
            <h2 className="af-section-title">Bots Genéricos vs. AgentFlow Próprio</h2>
          </div>

          <div className="af-compare-wrap">
            <table className="af-compare-table">
              <thead>
                <tr>
                  <th>Recurso</th>
                  <th>Bots Genéricos</th>
                  <th className="col-highlight">AgentFlow Próprio</th>
                </tr>
              </thead>
              <tbody>
                {AGENTFLOW_COMPARISON.map((row) => (
                  <tr key={row.feature}>
                    <td className="td-feature">{row.feature}</td>
                    <td className="td-generic">{row.generic}</td>
                    <td className="td-agentflow">{row.agentflow}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="af-steps-section" id="implantacao-agentflow">
        <div className="container">
          <div className="af-section-header">
            <h2 className="af-section-title">Nós cuidamos da instalação para você</h2>
            <p className="af-section-subtitle">
              A equipe do Aryaraj entrega o AgentFlow instalado no seu servidor, treinado no seu produto e conectado ao seu WhatsApp.
            </p>
          </div>

          <div className="af-steps-grid">
            {AGENTFLOW_STEPS.map((item) => (
              <div key={item.step} className="af-step-card">
                <span className="af-step-badge">Passo {item.step}</span>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="af-faq-section" id="faq-agentflow">
        <div className="container">
          <div className="af-section-header">
            <h2 className="af-section-title">Perguntas Frequentes</h2>
          </div>

          <div className="af-faq-list">
            {AGENTFLOW_FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} className="af-faq-item">
                  <button
                    type="button"
                    className="af-faq-question"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                  >
                    <span>{item.q}</span>
                    {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                  </button>
                  {isOpen && <div className="af-faq-answer">{item.a}</div>}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="af-cta-section">
        <div className="container">
          <div className="af-cta-box">
            <h2 className="af-section-title">Quer o AgentFlow vendendo e atendendo no seu WhatsApp?</h2>
            <p className="af-section-subtitle" style={{ marginBottom: '26px' }}>
              Me chame no WhatsApp para alinharmos a instalação e o treinamento do seu agente.
            </p>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-af-primary"
              onClick={() => trackClick('agentflow_bottom_cta')}
            >
              <span>Falar com Aryaraj no WhatsApp</span>
              <ArrowRight size={18} />
            </a>
          </div>
        </div>
      </section>

      <Footer onNavigate={onNavigate} />
    </div>
  );
};

export default AgentFlowPage;
