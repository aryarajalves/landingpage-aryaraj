import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import App from '../../App';
import * as tracking from '../../utils/tracking';

describe('Componente Principal App e Roteamento', () => {
  const originalLocation = window.location;

  beforeEach(() => {
    delete (window as any).location;
  });

  afterEach(() => {
    window.location = originalLocation;
  });

  it('deve renderizar a página Linktree na raiz (/) com foco em Diagnóstico Técnico e Message Match', () => {
    window.location = {
      ...originalLocation,
      pathname: '/',
    } as any;

    render(<App />);
    expect(screen.getByTestId('linktree-page')).toBeInTheDocument();
    expect(screen.getByAltText('Aryaraj')).toHaveAttribute('src', '/aryaraj-perfil.jpg');
    expect(document.title).toContain('Diagnóstico Técnico');
    expect(screen.getByTestId('linktree-badge')).toBeInTheDocument();
    expect(screen.getByText(/Diagnóstico Estratégico & Técnico/i)).toBeInTheDocument();
    expect(screen.getAllByText(/Diagnóstico Técnico/i).length).toBeGreaterThan(0);
    expect(screen.getByText(/Identifique onde sua operação de infoproduto está travando escala/i)).toBeInTheDocument();
    
    // Botão de ouro / Hero CTA de Diagnóstico
    const diagBtn = screen.getByTestId('linktree-btn-diagnostico');
    expect(diagBtn).toBeInTheDocument();
    expect(diagBtn).toHaveAttribute('href', expect.stringContaining('wa.me'));
    expect(screen.getByText(/Agendar Diagnóstico da Operação/i)).toBeInTheDocument();

    // Filtro de público, explicação do diagnóstico e apresentação
    expect(screen.getByTestId('linktree-audience-filter')).toBeInTheDocument();
    expect(screen.getByTestId('linktree-diagnostic-info')).toBeInTheDocument();
    expect(screen.getByText(/O que você leva em 30 min/i)).toBeInTheDocument();
    expect(screen.getByTestId('linktree-about-card')).toBeInTheDocument();

    // Divisor explicativo e resumo das soluções (sem botões de fuga)
    expect(screen.getByTestId('linktree-divider')).toBeInTheDocument();
    expect(screen.getByTestId('linktree-solutions-summary')).toBeInTheDocument();
    expect(screen.getByText(/WhatsApp blindado com IA/i)).toBeInTheDocument();
    expect(screen.getByText(/Aplicativos para o seu infoproduto/i)).toBeInTheDocument();
    expect(screen.getByText(/Estrutura técnica completa \(Co-produção ou Serviço\)/i)).toBeInTheDocument();

    expect(screen.queryByTestId('linktree-btn-apioficial')).not.toBeInTheDocument();
    expect(screen.queryByTestId('linktree-btn-ia')).not.toBeInTheDocument();
    expect(screen.queryByTestId('linktree-btn-apps')).not.toBeInTheDocument();
    expect(screen.queryByTestId('linktree-btn-coproducao')).not.toBeInTheDocument();

    // Segundo botão de diagnóstico no final do card
    const diagBottomBtn = screen.getByTestId('linktree-btn-diagnostico-bottom');
    expect(diagBottomBtn).toBeInTheDocument();
    expect(diagBottomBtn).toHaveAttribute('href', expect.stringContaining('wa.me'));
    expect(screen.getByText(/Agendar Meu Diagnóstico Gratuito/i)).toBeInTheDocument();

    // Rodapé oficial no Linktree
    expect(screen.getByText(/60\.204\.548 ARYARAJ ALVES FERNANDES - CNPJ 60\.204\.548\/0001-85/i)).toBeInTheDocument();
    expect(screen.getByText(/Política de Privacidade/i)).toBeInTheDocument();
    expect(screen.getByText(/Termos de Uso/i)).toBeInTheDocument();
  });

  it('deve disparar tracking ao clicar no botão de Diagnóstico no WhatsApp (topo e rodapé)', () => {
    const trackSpy = vi.spyOn(tracking, 'trackClick').mockImplementation(() => {});
    window.location = {
      ...originalLocation,
      pathname: '/',
    } as any;

    render(<App />);
    fireEvent.click(screen.getByTestId('linktree-btn-diagnostico'));
    expect(trackSpy).toHaveBeenCalledWith('linktree_btn_diagnostico');

    fireEvent.click(screen.getByTestId('linktree-btn-diagnostico-bottom'));
    expect(trackSpy).toHaveBeenCalledWith('linktree_btn_diagnostico_bottom');
    trackSpy.mockRestore();
  });

  it('deve renderizar diretamente a página de IA no slug (/agente-whatsapp)', () => {
    window.location = {
      ...originalLocation,
      pathname: '/agente-whatsapp',
    } as any;

    const { container } = render(<App />);
    expect(container.querySelector('.ia-page')).toBeInTheDocument();
    expect(screen.getByText(/Aryaraj AI/i)).toBeInTheDocument();
  });

  it('deve renderizar também via alias (/iawhatsapp)', () => {
    window.location = {
      ...originalLocation,
      pathname: '/iawhatsapp',
    } as any;

    const { container } = render(<App />);
    expect(container.querySelector('.ia-page')).toBeInTheDocument();
    expect(screen.getByText(/Aryaraj AI/i)).toBeInTheDocument();
  });

  it('deve renderizar diretamente a página de Aplicativos no slug (/aplicativos)', () => {
    window.location = {
      ...originalLocation,
      pathname: '/aplicativos',
    } as any;

    const { container } = render(<App />);
    expect(container.querySelector('.app-page')).toBeInTheDocument();
    expect(screen.getByText(/Aryaraj Apps/i)).toBeInTheDocument();
  });

  it('deve renderizar a página de Aplicativos também via alias (/apps-infoproduto)', () => {
    window.location = {
      ...originalLocation,
      pathname: '/apps-infoproduto',
    } as any;

    const { container } = render(<App />);
    expect(container.querySelector('.app-page')).toBeInTheDocument();
    expect(screen.getByText(/Aryaraj Apps/i)).toBeInTheDocument();
  });

  it('deve renderizar diretamente a página de Co-Produção no slug (/coproducao)', () => {
    window.location = {
      ...originalLocation,
      pathname: '/coproducao',
    } as any;

    const { container } = render(<App />);
    expect(container.querySelector('.co-page')).toBeInTheDocument();
    expect(screen.getByText(/Aryaraj Tech/i)).toBeInTheDocument();
  });

  it('deve renderizar a página de Co-Produção também via alias (/co-producao)', () => {
    window.location = {
      ...originalLocation,
      pathname: '/co-producao',
    } as any;

    const { container } = render(<App />);
    expect(container.querySelector('.co-page')).toBeInTheDocument();
    expect(screen.getByText(/Aryaraj Tech/i)).toBeInTheDocument();
  });

  it('deve renderizar diretamente a página da API Oficial no slug (/apioficial)', () => {
    window.location = {
      ...originalLocation,
      pathname: '/apioficial',
    } as any;

    const { container } = render(<App />);
    expect(container.querySelector('.page-api-oficial')).toBeInTheDocument();
    expect(document.title).toBe('Api Oficial');
    expect(screen.getAllByText(/Aryaraj/i).length).toBeGreaterThan(0);
  });

  it('deve renderizar a página 404 para rotas inexistentes com link para /apioficial', () => {
    window.location = {
      ...originalLocation,
      pathname: '/rota-inexistente-123',
    } as any;

    render(<App />);
    expect(screen.getByTestId('not-found-container')).toBeInTheDocument();
    expect(screen.getByText('404')).toBeInTheDocument();
    expect(screen.getByText('Página não encontrada')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Ir para a API Oficial/i })).toHaveAttribute('href', '/apioficial');
  });

  it('deve renderizar a página de Termos de Uso na rota (/termos-uso)', () => {
    window.location = {
      ...originalLocation,
      pathname: '/termos-uso',
    } as any;

    render(<App />);
    expect(screen.getByTestId('termos-uso-page')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Termos de Serviço/i })).toBeInTheDocument();
    expect(screen.getByTestId('btn-voltar-home')).toBeInTheDocument();
  });

  it('deve renderizar a página de Política de Privacidade na rota (/politica-privacidade)', () => {
    window.location = {
      ...originalLocation,
      pathname: '/politica-privacidade',
    } as any;

    render(<App />);
    expect(screen.getByTestId('politica-privacidade-page')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Política de Privacidade/i })).toBeInTheDocument();
    expect(screen.getByTestId('btn-voltar-home')).toBeInTheDocument();
  });

  it('deve renderizar o login administrativo na rota (/admin)', () => {
    window.location = {
      ...originalLocation,
      pathname: '/admin',
    } as any;

    render(<App />);
    expect(screen.getByText(/Acesso Restrito/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Entrar no Painel/i })).toBeInTheDocument();
  });

  it('deve renderizar a página de catálogo na rota (/ferramentas)', () => {
    window.location = {
      ...originalLocation,
      pathname: '/ferramentas',
    } as any;

    render(<App />);
    expect(screen.getByTestId('ferramentas-page')).toBeInTheDocument();
    expect(screen.getByText(/Ferramentas & Páginas de Vendas/i)).toBeInTheDocument();
  });

  it('deve renderizar a página da Área de Membros na rota (/area-de-membros)', () => {
    window.location = {
      ...originalLocation,
      pathname: '/area-de-membros',
    } as any;

    render(<App />);
    expect(screen.getByTestId('area-de-membros-page')).toBeInTheDocument();
    expect(screen.getByText(/Aryaraj Membros/i)).toBeInTheDocument();
  });

  it('deve renderizar a página do SmartVSL na rota (/smartvsl)', () => {
    window.location = {
      ...originalLocation,
      pathname: '/smartvsl',
    } as any;

    render(<App />);
    expect(screen.getByTestId('smartvsl-page')).toBeInTheDocument();
    expect(screen.getByText(/Player de Alta Conversão/i)).toBeInTheDocument();
  });

  it('deve renderizar a página do Formulário Personalizado na rota (/formulario-personalizado)', () => {
    window.location = {
      ...originalLocation,
      pathname: '/formulario-personalizado',
    } as any;

    render(<App />);
    expect(screen.getByTestId('formulario-personalizado-page')).toBeInTheDocument();
    expect(screen.getByText(/Qualificação & Agenda/i)).toBeInTheDocument();
  });

  it('deve renderizar a página do ZapJords na rota (/zapjords)', () => {
    window.location = {
      ...originalLocation,
      pathname: '/zapjords',
    } as any;

    render(<App />);
    expect(screen.getByTestId('zapjords-page')).toBeInTheDocument();
    expect(screen.getByText(/API Oficial \+ CRM \+ Funis/i)).toBeInTheDocument();
  });

  it('deve renderizar a página do AgentFlow na rota (/agentflow)', () => {
    window.location = {
      ...originalLocation,
      pathname: '/agentflow',
    } as any;

    render(<App />);
    expect(screen.getByTestId('agentflow-page')).toBeInTheDocument();
    expect(screen.getByText(/Agentes de IA & RAG/i)).toBeInTheDocument();
  });
});
