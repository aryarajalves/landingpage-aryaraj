import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  Send,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import '../estilos/ZapJordsPage.css';
import { WHATSAPP_LINK } from '../config';
import { trackClick } from '../utils/tracking';
import {
  ZAPJORDS_COMPARISON,
  ZAPJORDS_FAQS,
  ZAPJORDS_FEATURES,
  ZAPJORDS_STEPS,
  ZAPJORDS_TABS,
} from '../data/zapJordsData';
import Footer from '../components/Footer';

interface ZapJordsPageProps {
  onNavigate?: (path: string) => void;
}

const ZapJordsPage: React.FC<ZapJordsPageProps> = ({ onNavigate }) => {
  const [activeTabId, setActiveTabId] = useState<string>(ZAPJORDS_TABS[0].id);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  useEffect(() => {
    document.title = 'ZapJords • Aryaraj Tecnologia';
    window.scrollTo(0, 0);
  }, []);

  const activeTab = ZAPJORDS_TABS.find((t) => t.id === activeTabId) || ZAPJORDS_TABS[0];
  const whatsappUrl = `${WHATSAPP_LINK}&text=Ol%C3%A1%20Aryaraj!%20Vi%20a%20p%C3%A1gina%20do%20ZapJords%20e%20quero%20implantar%20na%20minha%20opera%C3%A7%C3%A3o.`;

  const handleBack = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    trackClick('zapjords_nav_back');
    if (onNavigate) {
      onNavigate('/ferramentas');
    } else {
      window.history.pushState(null, '', '/ferramentas');
      window.dispatchEvent(new PopStateEvent('popstate'));
    }
  };

  return (
    <div className="zj-page" data-testid="zapjords-page">
      <nav className="zj-navbar">
        <div className="container zj-nav-container">
          <div className="zj-nav-left">
            <a href="/ferramentas" onClick={handleBack} className="btn-zj-back" data-testid="btn-zapjords-back">
              <ArrowLeft size={16} />
              <span>Voltar</span>
            </a>
            <div className="zj-brand">
              <div className="zj-brand-icon">
                <Send size={18} />
              </div>
              <div className="zj-brand-text">
                <h3>ZapJords</h3>
                <span>API Oficial + CRM + Funis</span>
              </div>
            </div>
          </div>

          <div className="zj-nav-links">
            <a href="#tour-zapjords" className="zj-nav-link">Por Dentro</a>
            <a href="#recursos-zapjords" className="zj-nav-link">Recursos</a>
            <a href="#comparativo-zapjords" className="zj-nav-link">Comparativo</a>
            <a href="#faq-zapjords" className="zj-nav-link">Dúvidas</a>
          </div>
        </div>
      </nav>

      <section className="zj-hero">
        <div className="container zj-hero-inner">
          <div className="zj-badge">
            <Sparkles size={15} />
            <span>API Oficial Meta + Funis + CRM + Webhooks</span>
          </div>

          <h1 className="zj-hero-title">
            Sua central completa de <span className="zj-hero-highlight">Disparos, Funis e Atendimento</span> na API Oficial do WhatsApp
          </h1>

          <p className="zj-hero-desc">
            Recupere carrinhos, dispare campanhas em massa, organize sua equipe no atendimento multi-atendentes com Copiloto IA e acompanhe tudo no Kanban de Vendas e Financeiro — instalado para a sua operação.
          </p>

          <div className="zj-hero-ctas">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-zj-primary"
              onClick={() => trackClick('zapjords_hero_cta')}
            >
              <span>Quero Implantar o ZapJords</span>
              <ArrowRight size={18} />
            </a>
            <a href="#tour-zapjords" className="btn-zj-outline">
              <span>Ver Telas Reais do Sistema</span>
            </a>
          </div>
        </div>
      </section>

      <section className="zj-showcase-section" id="tour-zapjords">
        <div className="container">
          <div className="zj-section-header">
            <h2 className="zj-section-title">Conheça o ZapJords por dentro</h2>
            <p className="zj-section-subtitle">
              Prints reais do painel em produção. Navegue pelas abas abaixo para explorar cada módulo.
            </p>
          </div>

          <div className="zj-tabs">
            {ZAPJORDS_TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                className={`zj-tab-btn ${activeTabId === tab.id ? 'active' : ''}`}
                onClick={() => {
                  setActiveTabId(tab.id);
                  trackClick(`zapjords_tab_${tab.id}`);
                }}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="zj-preview-card">
            <p className="zj-preview-caption">{activeTab.caption}</p>
            <img
              src={activeTab.image}
              alt={activeTab.label}
              className="zj-preview-img"
            />
          </div>
        </div>
      </section>

      <section className="zj-features-section" id="recursos-zapjords">
        <div className="container">
          <div className="zj-section-header">
            <h2 className="zj-section-title">Tudo o que a sua operação precisa em um só lugar</h2>
            <p className="zj-section-subtitle">
              Da recuperação automática de vendas ao atendimento humano com inteligência artificial.
            </p>
          </div>

          <div className="zj-cards-grid">
            {ZAPJORDS_FEATURES.map((feat) => (
              <div key={feat.title} className="zj-card">
                <div className="zj-card-icon">
                  <ShieldCheck size={20} />
                </div>
                <h3>{feat.title}</h3>
                <p>{feat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="zj-compare-section" id="comparativo-zapjords">
        <div className="container">
          <div className="zj-section-header">
            <h2 className="zj-section-title">Ferramentas Alugadas vs. ZapJords Próprio</h2>
          </div>

          <div className="zj-compare-wrap">
            <table className="zj-compare-table">
              <thead>
                <tr>
                  <th>Recurso</th>
                  <th>Ferramentas Alugadas</th>
                  <th className="col-highlight">ZapJords Próprio</th>
                </tr>
              </thead>
              <tbody>
                {ZAPJORDS_COMPARISON.map((row) => (
                  <tr key={row.feature}>
                    <td className="td-feature">{row.feature}</td>
                    <td className="td-generic">{row.generic}</td>
                    <td className="td-zapjords">{row.zapjords}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="zj-steps-section" id="implantacao-zapjords">
        <div className="container">
          <div className="zj-section-header">
            <h2 className="zj-section-title">Nós cuidamos da instalação para você</h2>
            <p className="zj-section-subtitle">
              A equipe do Aryaraj entrega o ZapJords instalado no seu servidor, homologado com a Meta e conectado ao seu checkout.
            </p>
          </div>

          <div className="zj-steps-grid">
            {ZAPJORDS_STEPS.map((item) => (
              <div key={item.step} className="zj-step-card">
                <span className="zj-step-badge">Passo {item.step}</span>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="zj-faq-section" id="faq-zapjords">
        <div className="container">
          <div className="zj-section-header">
            <h2 className="zj-section-title">Perguntas Frequentes</h2>
          </div>

          <div className="zj-faq-list">
            {ZAPJORDS_FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} className="zj-faq-item">
                  <button
                    type="button"
                    className="zj-faq-question"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                  >
                    <span>{item.q}</span>
                    {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                  </button>
                  {isOpen && <div className="zj-faq-answer">{item.a}</div>}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="zj-cta-section">
        <div className="container">
          <div className="zj-cta-box">
            <h2 className="zj-section-title">Quer rodar o ZapJords na sua operação?</h2>
            <p className="zj-section-subtitle" style={{ marginBottom: '26px' }}>
              Me chame no WhatsApp para alinharmos a instalação e a conexão com seu checkout.
            </p>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-zj-primary"
              onClick={() => trackClick('zapjords_bottom_cta')}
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

export default ZapJordsPage;
