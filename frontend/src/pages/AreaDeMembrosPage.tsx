import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  GraduationCap,
  ShieldCheck,
  Sliders,
  UserCheck,
} from 'lucide-react';
import '../estilos/AreaDeMembrosPage.css';
import { WHATSAPP_LINK } from '../config';
import { trackClick } from '../utils/tracking';
import {
  ADMIN_FEATURES,
  ADMIN_TABS,
  COMPARISON_ROWS,
  IMPLEMENTATION_STEPS,
  MEMBROS_FAQS,
  STUDENT_FEATURES,
  STUDENT_TABS,
} from '../data/areaDeMembrosData';
import Footer from '../components/Footer';

interface AreaDeMembrosPageProps {
  onNavigate?: (path: string) => void;
}

type TourViewMode = 'student' | 'admin';

const AreaDeMembrosPage: React.FC<AreaDeMembrosPageProps> = ({ onNavigate }) => {
  const [viewMode, setViewMode] = useState<TourViewMode>('student');
  const [activeTabId, setActiveTabId] = useState<string>(STUDENT_TABS[0].id);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  useEffect(() => {
    document.title = 'Área de Membros Própria • Aryaraj Tecnologia';
    window.scrollTo(0, 0);
  }, []);

  const currentTabs = viewMode === 'student' ? STUDENT_TABS : ADMIN_TABS;
  const activeTab = currentTabs.find((t) => t.id === activeTabId) || currentTabs[0];

  const handleModeSwitch = (mode: TourViewMode) => {
    setViewMode(mode);
    const firstTab = mode === 'student' ? STUDENT_TABS[0].id : ADMIN_TABS[0].id;
    setActiveTabId(firstTab);
    trackClick(`membros_mode_${mode}`);
  };

  const whatsappUrl = `${WHATSAPP_LINK}&text=Ol%C3%A1%20Aryaraj!%20Vi%20a%20p%C3%A1gina%20da%20%C3%81rea%20de%20Membros%20e%20quero%20saber%20como%20implantar%20uma%20estrutura%20assim%20no%20meu%20infoproduto.`;

  const handleBack = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    trackClick('membros_nav_back');
    if (onNavigate) {
      onNavigate('/ferramentas');
    } else {
      window.history.pushState(null, '', '/ferramentas');
      window.dispatchEvent(new PopStateEvent('popstate'));
    }
  };

  return (
    <div className="membros-page" data-testid="area-de-membros-page">
      <nav className="membros-navbar">
        <div className="container membros-nav-container">
          <div className="membros-nav-left">
            <a href="/ferramentas" onClick={handleBack} className="btn-membros-back" data-testid="btn-membros-back">
              <ArrowLeft size={16} />
              <span>Voltar</span>
            </a>
            <div className="membros-brand">
              <div className="membros-brand-icon">
                <GraduationCap size={20} />
              </div>
              <div className="membros-brand-text">
                <h3>Aryaraj Membros</h3>
                <span>Plataforma Própria</span>
              </div>
            </div>
          </div>

          <div className="membros-nav-links">
            <a href="#tour-plataforma" className="membros-nav-link">Por Dentro</a>
            <a href="#recursos-aluno" className="membros-nav-link">Para o Aluno</a>
            <a href="#recursos-produtor" className="membros-nav-link">Painel Admin</a>
            <a href="#faq" className="membros-nav-link">Dúvidas</a>
          </div>
        </div>
      </nav>

      <section className="membros-hero">
        <div className="container membros-hero-inner">
          <div className="membros-badge">
            <Award size={15} />
            <span>Experiência Própria + Comunidade + IA Integrada</span>
          </div>

          <h1 className="membros-hero-title">
            Sua própria <span className="membros-hero-highlight">Área de Membros</span> para encantar alunos e vender mais
          </h1>

          <p className="membros-hero-desc">
            Pare de entregar seu curso em plataformas genéricas e engessadas. Tenha player com Tutor IA treinado nas suas aulas, comunidade organizada por canais, gamificação, funis automáticos e vitrine de upsell no seu domínio.
          </p>

          <div className="membros-hero-ctas">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-membros-primary"
              onClick={() => trackClick('membros_hero_cta')}
            >
              <span>Quero Implantar no Meu Infoproduto</span>
              <ArrowRight size={18} />
            </a>
            <a href="#tour-plataforma" className="btn-membros-outline">
              <span>Ver Telas Reais por Dentro</span>
            </a>
          </div>
        </div>
      </section>

      <section className="membros-showcase-section" id="tour-plataforma">
        <div className="container">
          <div className="membros-section-header">
            <h2 className="membros-section-title">Conheça a plataforma por dentro</h2>
            <p className="membros-section-subtitle">
              Prints reais da plataforma em produção. Alterne abaixo entre a experiência do aluno e o painel administrativo do produtor.
            </p>
          </div>

          <div className="membros-mode-switch" role="tablist" aria-label="Modo de visualização">
            <button
              type="button"
              className={`membros-mode-btn ${viewMode === 'student' ? 'active' : ''}`}
              onClick={() => handleModeSwitch('student')}
            >
              <UserCheck size={16} />
              <span>Visão do Aluno (5 telas)</span>
            </button>
            <button
              type="button"
              className={`membros-mode-btn ${viewMode === 'admin' ? 'active' : ''}`}
              onClick={() => handleModeSwitch('admin')}
            >
              <Sliders size={16} />
              <span>Painel do Produtor / Admin (5 telas)</span>
            </button>
          </div>

          <div className="membros-tabs">
            {currentTabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                className={`membros-tab-btn ${activeTabId === tab.id ? 'active' : ''}`}
                onClick={() => {
                  setActiveTabId(tab.id);
                  trackClick(`membros_tab_${tab.id}`);
                }}
              >
                <span>{tab.label}</span>
              </button>
            ))}
          </div>

          <div className="membros-preview-card">
            <p className="membros-preview-caption">{activeTab.caption}</p>
            <img
              src={activeTab.image}
              alt={activeTab.label}
              className="membros-preview-img"
            />
          </div>
        </div>
      </section>

      <section className="membros-features-section" id="recursos-aluno">
        <div className="container">
          <div className="membros-section-header">
            <h2 className="membros-section-title">Experiência completa para o seu aluno</h2>
            <p className="membros-section-subtitle">
              Tudo pensado para o aluno assistir mais aulas, interagir com a comunidade e continuar comprando de você.
            </p>
          </div>

          <div className="membros-cards-grid">
            {STUDENT_FEATURES.map((feat) => (
              <div key={feat.title} className="membros-card">
                <div className="membros-card-icon">
                  <CheckCircle2 size={22} />
                </div>
                <h3>{feat.title}</h3>
                <p>{feat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="membros-admin-section" id="recursos-produtor">
        <div className="container">
          <div className="membros-section-header">
            <h2 className="membros-section-title">Controle total para você no Painel Admin</h2>
            <p className="membros-section-subtitle">
              Automação, vendas internas, gestão de alunos e inteligência artificial reunidas em um único painel.
            </p>
          </div>

          <div className="membros-cards-grid">
            {ADMIN_FEATURES.map((feat) => (
              <div key={feat.title} className="membros-card membros-card--admin">
                <div className="membros-card-icon membros-card-icon--admin">
                  <ShieldCheck size={22} />
                </div>
                <h3>{feat.title}</h3>
                <p>{feat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="membros-compare-section" id="comparativo">
        <div className="container">
          <div className="membros-section-header">
            <h2 className="membros-section-title">Área Comum vs. Sua Área Própria</h2>
            <p className="membros-section-subtitle">
              Veja na prática por que sair de uma plataforma engessada muda a percepção de valor do seu infoproduto.
            </p>
          </div>

          <div className="membros-compare-table-wrap">
            <table className="membros-compare-table">
              <thead>
                <tr>
                  <th>Recurso</th>
                  <th>Plataforma Comum</th>
                  <th className="col-highlight">Sua Área Própria</th>
                </tr>
              </thead>
              <tbody>
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.feature}>
                    <td className="td-feature">{row.feature}</td>
                    <td className="td-common">{row.common}</td>
                    <td className="td-custom">{row.custom}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="membros-implantacao-section" id="implantacao">
        <div className="container">
          <div className="membros-section-header">
            <h2 className="membros-section-title">Nós cuidamos de toda a instalação para você</h2>
            <p className="membros-section-subtitle">
              Você não precisa entender de servidor, DNS ou programação: a equipe técnica do Aryaraj entrega tudo instalado e funcionando.
            </p>
          </div>

          <div className="membros-steps-grid">
            {IMPLEMENTATION_STEPS.map((item) => (
              <div key={item.step} className="membros-step-card">
                <span className="membros-step-badge">Passo {item.step}</span>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="membros-faq-section" id="faq">
        <div className="container">
          <div className="membros-section-header">
            <h2 className="membros-section-title">Perguntas Frequentes</h2>
            <p className="membros-section-subtitle">
              Tire suas dúvidas sobre implantação, experiência dos alunos, segurança e integrações.
            </p>
          </div>

          <div className="membros-faq-list">
            {MEMBROS_FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} className="membros-faq-item">
                  <button
                    type="button"
                    className="membros-faq-question"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                  >
                    <span>{item.q}</span>
                    {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                  </button>
                  {isOpen && <div className="membros-faq-answer">{item.a}</div>}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="membros-cta-section">
        <div className="container">
          <div className="membros-cta-box">
            <h2 className="membros-section-title">Quer essa área de membros rodando com a sua marca?</h2>
            <p className="membros-section-subtitle" style={{ marginBottom: '26px' }}>
              Me chame no WhatsApp para alinharmos a implantação para o seu infoproduto e a integração com seu checkout.
            </p>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-membros-primary"
              onClick={() => trackClick('membros_bottom_cta')}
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

export default AreaDeMembrosPage;
