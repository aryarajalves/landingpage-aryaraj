import React, { useEffect } from 'react';
import { ExternalLink, Layers, Clock } from 'lucide-react';
import '../estilos/FerramentasPage.css';
import { TOOLS_CATALOG, TOOL_STATUS_LABELS } from '../data/toolsCatalog';
import Footer from '../components/Footer';

interface FerramentasPageProps {
  onNavigate?: (path: string) => void;
}

const isInternalPath = (url: string): boolean => url.trim().startsWith('/');
const isValidLink = (url: string): boolean =>
  /^https?:\/\//i.test(url.trim()) || isInternalPath(url);

const FerramentasPage: React.FC<FerramentasPageProps> = ({ onNavigate }) => {
  useEffect(() => {
    document.title = 'Ferramentas • Aryaraj Tecnologia';
  }, []);

  return (
    <div className="tools-page" data-testid="ferramentas-page">
      <div className="tools-container">
        <header className="tools-header">
          <div className="tools-badge">
            <Layers size={15} />
            <span>Catálogo de Soluções</span>
          </div>
          <h1 className="tools-title">Ferramentas & Páginas de Vendas</h1>
          <p className="tools-subtitle">
            Central de produtos, plataformas e automações desenvolvidas pela Aryaraj Tecnologia.
          </p>
        </header>

        <div className="tools-grid">
          {TOOLS_CATALOG.map((tool) => {
            const url = tool.salesPageUrl.trim();
            const hasUrl = isValidLink(url);
            const internal = isInternalPath(url);

            return (
              <article
                key={tool.id}
                className="tools-card"
                data-testid={`tool-card-${tool.id}`}
              >
                <div className="tools-card-top">
                  <h2 className="tools-card-title">{tool.name}</h2>
                  <span className={`tools-status tools-status--${tool.status}`}>
                    {TOOL_STATUS_LABELS[tool.status]}
                  </span>
                </div>

                <p className="tools-card-desc">{tool.description}</p>

                {hasUrl ? (
                  <a
                    href={url}
                    target={internal ? undefined : '_blank'}
                    rel={internal ? undefined : 'noopener noreferrer'}
                    className="tools-card-btn"
                    data-testid={`tool-btn-${tool.id}`}
                    onClick={
                      internal && onNavigate
                        ? (e) => {
                            e.preventDefault();
                            onNavigate(url);
                          }
                        : undefined
                    }
                  >
                    <span>Ver Página de Vendas</span>
                    <ExternalLink size={16} />
                  </a>
                ) : (
                  <span
                    className="tools-card-btn tools-card-btn--disabled"
                    aria-disabled="true"
                    data-testid={`tool-btn-${tool.id}`}
                  >
                    <Clock size={16} />
                    <span>Link em breve</span>
                  </span>
                )}
              </article>
            );
          })}
        </div>
      </div>

      <Footer onNavigate={onNavigate} />
    </div>
  );
};

export default FerramentasPage;
