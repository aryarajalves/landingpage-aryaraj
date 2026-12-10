import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  Play,
  Sparkles,
  Zap,
} from 'lucide-react';
import '../estilos/SmartVslPage.css';
import { WHATSAPP_LINK } from '../config';
import { trackClick } from '../utils/tracking';
import {
  SMARTVSL_COMPARISON,
  SMARTVSL_FAQS,
  SMARTVSL_FEATURES,
  SMARTVSL_STEPS,
  SMARTVSL_TABS,
} from '../data/smartVslData';
import Footer from '../components/Footer';

interface SmartVslPageProps {
  onNavigate?: (path: string) => void;
}

const SmartVslPage: React.FC<SmartVslPageProps> = ({ onNavigate }) => {
  const [activeTabId, setActiveTabId] = useState<string>(SMARTVSL_TABS[0].id);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  useEffect(() => {
    document.title = 'SmartVSL • Aryaraj Tecnologia';
    window.scrollTo(0, 0);
  }, []);

  const activeTab = SMARTVSL_TABS.find((t) => t.id === activeTabId) || SMARTVSL_TABS[0];
  const whatsappUrl = `${WHATSAPP_LINK}&text=Ol%C3%A1%20Aryaraj!%20Vi%20a%20p%C3%A1gina%20do%20SmartVSL%20e%20quero%20instalar%20esse%20player%20no%20meu%20infoproduto.`;

  const handleBack = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    trackClick('smartvsl_nav_back');
    if (onNavigate) {
      onNavigate('/ferramentas');
    } else {
      window.history.pushState(null, '', '/ferramentas');
      window.dispatchEvent(new PopStateEvent('popstate'));
    }
  };

  return (
    <div className="svsl-page" data-testid="smartvsl-page">
      <nav className="svsl-navbar">
        <div className="container svsl-nav-container">
          <div className="svsl-nav-left">
            <a href="/ferramentas" onClick={handleBack} className="btn-svsl-back" data-testid="btn-smartvsl-back">
              <ArrowLeft size={16} />
              <span>Voltar</span>
            </a>
            <div className="svsl-brand">
              <div className="svsl-brand-icon">
                <Play size={18} />
              </div>
              <div className="svsl-brand-text">
                <h3>SmartVSL</h3>
                <span>Player de Alta Conversão</span>
              </div>
            </div>
          </div>

          <div className="svsl-nav-links">
            <a href="#tour-smartvsl" className="svsl-nav-link">Por Dentro</a>
            <a href="#recursos-smartvsl" className="svsl-nav-link">Recursos</a>
            <a href="#comparativo-smartvsl" className="svsl-nav-link">Comparativo</a>
            <a href="#faq-smartvsl" className="svsl-nav-link">Dúvidas</a>
          </div>
        </div>
      </nav>

      <section className="svsl-hero">
        <div className="container svsl-hero-inner">
          <div className="svsl-badge">
            <Sparkles size={15} />
            <span>Smart Autoplay™ + Modo Turbo + Pitch Delay</span>
          </div>

          <h1 className="svsl-hero-title">
            Seu próprio <span className="svsl-hero-highlight">Player de VSL</span> para reter atenção e multiplicar cliques na oferta
          </h1>

          <p className="svsl-hero-desc">
            Pare de pagar caro por visualizações em players alugados. Tenha uma estrutura própria com Smart Autoplay™, Modo Turbo, Pitch Delay sincronizado, Player Flutuante e métricas de retenção por minuto instaladas para a sua operação.
          </p>

          <div className="svsl-hero-ctas">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-svsl-primary"
              onClick={() => trackClick('smartvsl_hero_cta')}
            >
              <span>Quero Instalar o SmartVSL</span>
              <ArrowRight size={18} />
            </a>
            <a href="#tour-smartvsl" className="btn-svsl-outline">
              <span>Ver Telas Reais do Painel</span>
            </a>
          </div>
        </div>
      </section>

      <section className="svsl-showcase-section" id="tour-smartvsl">
        <div className="container">
          <div className="svsl-section-header">
            <h2 className="svsl-section-title">Conheça o SmartVSL por dentro</h2>
            <p className="svsl-section-subtitle">
              Prints reais do painel em produção. Navegue pelas abas abaixo para explorar cada recurso.
            </p>
          </div>

          <div className="svsl-tabs">
            {SMARTVSL_TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                className={`svsl-tab-btn ${activeTabId === tab.id ? 'active' : ''}`}
                onClick={() => {
                  setActiveTabId(tab.id);
                  trackClick(`smartvsl_tab_${tab.id}`);
                }}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="svsl-preview-card">
            <p className="svsl-preview-caption">{activeTab.caption}</p>
            <img
              src={activeTab.image}
              alt={activeTab.label}
              className="svsl-preview-img"
            />
          </div>
        </div>
      </section>

      <section className="svsl-features-section" id="recursos-smartvsl">
        <div className="container">
          <div className="svsl-section-header">
            <h2 className="svsl-section-title">Mecânicas focadas em retenção e venda</h2>
            <p className="svsl-section-subtitle">
              Tudo o que uma página de vendas de alta escala precisa, controlado em tempo real no painel.
            </p>
          </div>

          <div className="svsl-cards-grid">
            {SMARTVSL_FEATURES.map((feat) => (
              <div key={feat.title} className="svsl-card">
                <div className="svsl-card-icon">
                  <Zap size={20} />
                </div>
                <h3>{feat.title}</h3>
                <p>{feat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="svsl-compare-section" id="comparativo-smartvsl">
        <div className="container">
          <div className="svsl-section-header">
            <h2 className="svsl-section-title">Players Alugados vs. SmartVSL Próprio</h2>
          </div>

          <div className="svsl-compare-wrap">
            <table className="svsl-compare-table">
              <thead>
                <tr>
                  <th>Recurso</th>
                  <th>Players Alugados</th>
                  <th className="col-highlight">SmartVSL Próprio</th>
                </tr>
              </thead>
              <tbody>
                {SMARTVSL_COMPARISON.map((row) => (
                  <tr key={row.feature}>
                    <td className="td-feature">{row.feature}</td>
                    <td className="td-generic">{row.generic}</td>
                    <td className="td-smartvsl">{row.smartvsl}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="svsl-steps-section" id="implantacao-smartvsl">
        <div className="container">
          <div className="svsl-section-header">
            <h2 className="svsl-section-title">Nós cuidamos da instalação para você</h2>
            <p className="svsl-section-subtitle">
              A equipe do Aryaraj entrega o SmartVSL instalado no seu servidor e pronto para subir sua primeira VSL.
            </p>
          </div>

          <div className="svsl-steps-grid">
            {SMARTVSL_STEPS.map((item) => (
              <div key={item.step} className="svsl-step-card">
                <span className="svsl-step-badge">Passo {item.step}</span>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="svsl-faq-section" id="faq-smartvsl">
        <div className="container">
          <div className="svsl-section-header">
            <h2 className="svsl-section-title">Perguntas Frequentes</h2>
          </div>

          <div className="svsl-faq-list">
            {SMARTVSL_FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} className="svsl-faq-item">
                  <button
                    type="button"
                    className="svsl-faq-question"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                  >
                    <span>{item.q}</span>
                    {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                  </button>
                  {isOpen && <div className="svsl-faq-answer">{item.a}</div>}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="svsl-cta-section">
        <div className="container">
          <div className="svsl-cta-box">
            <h2 className="svsl-section-title">Quer rodar o SmartVSL nas suas páginas de vendas?</h2>
            <p className="svsl-section-subtitle" style={{ marginBottom: '26px' }}>
              Me chame no WhatsApp para alinharmos a instalação na sua infraestrutura.
            </p>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-svsl-primary"
              onClick={() => trackClick('smartvsl_bottom_cta')}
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

export default SmartVslPage;
