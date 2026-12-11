import React from 'react';
import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import FerramentasPage from '../FerramentasPage';
import { TOOLS_CATALOG } from '../../data/toolsCatalog';

describe('Página FerramentasPage', () => {
  it('deve renderizar o cabeçalho e todos os produtos do catálogo', () => {
    render(<FerramentasPage />);

    expect(screen.getByTestId('ferramentas-page')).toBeInTheDocument();
    expect(screen.getByText(/Ferramentas & Páginas de Vendas/i)).toBeInTheDocument();

    for (const tool of TOOLS_CATALOG) {
      expect(screen.getByTestId(`tool-card-${tool.id}`)).toBeInTheDocument();
      expect(screen.getByText(tool.name)).toBeInTheDocument();
      expect(screen.getByText(tool.description)).toBeInTheDocument();
    }
  });

  it('deve exibir "Link em breve" quando a URL da página de vendas estiver vazia e links ativos para páginas prontas', () => {
    render(<FerramentasPage />);
    const btn = screen.getByTestId('tool-btn-hotwebinar');
    expect(btn).toHaveTextContent(/Link em breve/i);
    expect(btn).toHaveAttribute('aria-disabled', 'true');

    const zapJordsBtn = screen.getByTestId('tool-btn-zapjords');
    expect(zapJordsBtn).toHaveTextContent(/Ver Página de Vendas/i);
    expect(zapJordsBtn).toHaveAttribute('href', '/zapjords');

    const agentFlowBtn = screen.getByTestId('tool-btn-agentflow');
    expect(agentFlowBtn).toHaveTextContent(/Ver Página de Vendas/i);
    expect(agentFlowBtn).toHaveAttribute('href', '/agentflow');

    const membrosBtn = screen.getByTestId('tool-btn-area-de-membros');
    expect(membrosBtn).toHaveTextContent(/Ver Página de Vendas/i);
    expect(membrosBtn).toHaveAttribute('href', '/area-de-membros');

    const smartVslBtn = screen.getByTestId('tool-btn-smartvsl');
    expect(smartVslBtn).toHaveTextContent(/Ver Página de Vendas/i);
    expect(smartVslBtn).toHaveAttribute('href', '/smartvsl');

    const formBtn = screen.getByTestId('tool-btn-formulario-personalizado');
    expect(formBtn).toHaveTextContent(/Ver Página de Vendas/i);
    expect(formBtn).toHaveAttribute('href', '/formulario-personalizado');
  });
});
