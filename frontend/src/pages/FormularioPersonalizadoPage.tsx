import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  ClipboardList,
  Sparkles,
} from 'lucide-react';
import '../estilos/FormularioPersonalizadoPage.css';
import { WHATSAPP_LINK } from '../config';
import { trackClick } from '../utils/tracking';
import {
  FORM_COMPARISON,
  FORM_FAQS,
  FORM_FEATURES,
  FORM_STEPS,
  FORM_TABS,
} from '../data/formularioPersonalizadoData';
import Footer from '../components/Footer';

interface FormularioPersonalizadoPageProps {
  onNavigate?: (path: string) => void;
}

const FormularioPersonalizadoPage: React.FC<FormularioPersonalizadoPageProps> = ({ onNavigate }) => {
  const [activeTabId, setActiveTabId] = useState<string>(FORM_TABS[0].id);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  useEffect(() => {
    document.title = 'Formulário Personalizado • Aryaraj Tecnologia';
    window.scrollTo(0, 0);
  }, []);

  const activeTab = FORM_TABS.find((t) => t.id === activeTabId) || FORM_TABS[0];
  const whatsappUrl = `${WHATSAPP_LINK}&text=Ol%C3%A1%20Aryaraj!%20Vi%20a%20p%C3%A1gina%20do%20Formul%C3%A1rio%20Personalizado%20e%20quero%20instalar%20no%20meu%20servidor.`;

  const handleBack = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    trackClick('formp_nav_back');
    if (onNavigate) {
      onNavigate('/ferramentas');
    } else {
      window.history.pushState(null, '', '/ferramentas');
      window.dispatchEvent(new PopStateEvent('popstate'));
    }
  };

  return (
    <div className="formp-page" data-testid="formulario-personalizado-page">
      <nav className="formp-navbar">
        <div className="container formp-nav-container">
          <div className="formp-nav-left">
            <a href="/ferramentas" onClick={handleBack} className="btn-formp-back" data-testid="btn-formp-back">
              <ArrowLeft size={16} />
              <span>Voltar</span>
            </a>
            <div className="formp-brand">
              <div className="formp-brand-icon">
                <ClipboardList size={18} />
              </div>
              <div className="formp-brand-text">
                <h3>Formulário Próprio</h3>
                <span>Qualificação & Agenda</span>
              </div>
            </div>
          </div>

          <div className="formp-nav-links">
            <a href="#tour-formp" className="formp-nav-link">Por Dentro</a>
            <a href="#recursos-formp" className="formp-nav-link">Recursos</a>
            <a href="#comparativo-formp" className="formp-nav-link">Comparativo</a>
            <a href="#faq-formp" className="formp-nav-link">Dúvidas</a>
          </div>
        </div>
      </nav>

      <section className="formp-hero">
        <div className="container formp-hero-inner">
          <div className="formp-badge">
            <Sparkles size={15} />
            <span>Lógica Condicional + Google Agenda + Webhooks</span>
          </div>

          <h1 className="formp-hero-title">
            Seu próprio <span className="formp-hero-highlight">Formulário Inteligente</span> para qualificar leads e agendar calls sem pagar em dólar
          </h1>

          <p className="formp-hero-desc">
            Crie formulários conversacionais com ramificações condicionais, agendamento automático no Google Agenda, lembretes via Webhook e captura até de respostas parciais — tudo instalado para a sua empresa.
          </p>

          <div className="formp-hero-ctas">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-formp-primary"
              onClick={() => trackClick('formp_hero_cta')}
            >
              <span>Quero Instalar no Meu Servidor</span>
              <ArrowRight size={18} />
            </a>
            <a href="#tour-formp" className="btn-formp-outline">
              <span>Ver Telas Reais do Sistema</span>
            </a>
          </div>
        </div>
      </section>

      <section className="formp-showcase-section" id="tour-formp">
        <div className="container">
          <div className="formp-section-header">
            <h2 className="formp-section-title">Conheça o sistema por dentro</h2>
            <p className="formp-section-subtitle">
              Prints reais do painel em produção. Navegue pelas abas abaixo para explorar cada funcionalidade.
            </p>
          </div>

          <div className="formp-tabs">
            {FORM_TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                className={`formp-tab-btn ${activeTabId === tab.id ? 'active' : ''}`}
                onClick={() => {
                  setActiveTabId(tab.id);
                  trackClick(`formp_tab_${tab.id}`);
                }}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="formp-preview-card">
            <p className="formp-preview-caption">{activeTab.caption}</p>
            <img
              src={activeTab.image}
              alt={activeTab.label}
              className="formp-preview-img"
            />
          </div>
        </div>
      </section>

      <section className="formp-features-section" id="recursos-formp">
        <div className="container">
          <div className="formp-section-header">
            <h2 className="formp-section-title">Feito para qualificar leads e fechar reuniões</h2>
            <p className="formp-section-subtitle">
              Da primeira pergunta ao horário marcado na sua Google Agenda com lembretes automáticos.
            </p>
          </div>

          <div className="formp-cards-grid">
            {FORM_FEATURES.map((feat) => (
              <div key={feat.title} className="formp-card">
                <div className="formp-card-icon">
                  <CheckCircle2 size={20} />
                </div>
                <h3>{feat.title}</h3>
                <p>{feat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="formp-compare-section" id="comparativo-formp">
        <div className="container">
          <div className="formp-section-header">
            <h2 className="formp-section-title">Formulários Alugados vs. Formulário Próprio</h2>
          </div>

          <div className="formp-compare-wrap">
            <table className="formp-compare-table">
              <thead>
                <tr>
                  <th>Recurso</th>
                  <th>Ferramentas Alugadas</th>
                  <th className="col-highlight">Formulário Próprio</th>
                </tr>
              </thead>
              <tbody>
                {FORM_COMPARISON.map((row) => (
                  <tr key={row.feature}>
                    <td className="td-feature">{row.feature}</td>
                    <td className="td-generic">{row.generic}</td>
                    <td className="td-custom">{row.custom}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="formp-steps-section" id="implantacao-formp">
        <div className="container">
          <div className="formp-section-header">
            <h2 className="formp-section-title">Nós cuidamos da instalação para você</h2>
            <p className="formp-section-subtitle">
              A equipe do Aryaraj entrega o sistema instalado no seu servidor e pronto para rodar suas campanhas.
            </p>
          </div>

          <div className="formp-steps-grid">
            {FORM_STEPS.map((item) => (
              <div key={item.step} className="formp-step-card">
                <span className="formp-step-badge">Passo {item.step}</span>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="formp-faq-section" id="faq-formp">
        <div className="container">
          <div className="formp-section-header">
            <h2 className="formp-section-title">Perguntas Frequentes</h2>
          </div>

          <div className="formp-faq-list">
            {FORM_FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} className="formp-faq-item">
                  <button
                    type="button"
                    className="formp-faq-question"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                  >
                    <span>{item.q}</span>
                    {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                  </button>
                  {isOpen && <div className="formp-faq-answer">{item.a}</div>}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="formp-cta-section">
        <div className="container">
          <div className="formp-cta-box">
            <h2 className="formp-section-title">Quer esse sistema de formulários rodando no seu servidor?</h2>
            <p className="formp-section-subtitle" style={{ marginBottom: '26px' }}>
              Me chame no WhatsApp para alinharmos a instalação e as integrações do seu funil.
            </p>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-formp-primary"
              onClick={() => trackClick('formp_bottom_cta')}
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

export default FormularioPersonalizadoPage;
