import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import AppsShowcase from '../AppsShowcase';
import * as tracking from '../../utils/tracking';

describe('Componente AppsShowcase', () => {
  it('deve renderizar o título principal, badge e a primeira aba ativa (Aulas & Mapas de IA)', () => {
    render(<AppsShowcase />);

    expect(screen.getByTestId('apps-showcase')).toBeInTheDocument();
    expect(screen.getByTestId('apps-showcase-badge')).toHaveTextContent(/PROJETO REAL EM PRODUÇÃO/i);
    expect(screen.getByText(/Veja por Dentro de uma/i)).toBeInTheDocument();
    expect(screen.getByText(/Plataforma Real/i)).toBeInTheDocument();
    expect(screen.getByText(/Comunidade Astrowake/i)).toBeInTheDocument();

    // Primeira aba ativa por padrão
    expect(screen.getByText(/Trilha de Conteúdo com Módulos Ilustrados & IA/i)).toBeInTheDocument();
    const img = screen.getByTestId('apps-showcase-image');
    expect(img).toHaveAttribute('src', '/case_astrowake_aulas.png');
    expect(screen.getByText(/app.astrowake.com.br/i)).toBeInTheDocument();
  });

  it('deve alternar para a aba de Comunidade em Tempo Real ao clicar no botão correspondente', () => {
    const trackSpy = vi.spyOn(tracking, 'trackClick').mockImplementation(() => {});
    render(<AppsShowcase />);

    const tabBtn = screen.getByTestId('apps-showcase-tab-comunidade');
    fireEvent.click(tabBtn);

    expect(trackSpy).toHaveBeenCalledWith('apps_showcase_tab_comunidade');
    expect(screen.getByText(/Comunidade Própria Estilo Discord \/ Slack/i)).toBeInTheDocument();
    expect(screen.getByText(/Canais temáticos organizados por turmas/i)).toBeInTheDocument();
    const img = screen.getByTestId('apps-showcase-image');
    expect(img).toHaveAttribute('src', '/case_astrowake_comunidade.png');

    trackSpy.mockRestore();
  });

  it('deve alternar para a aba de Gamificação & Ranking ao clicar no botão correspondente', () => {
    render(<AppsShowcase />);

    const tabBtn = screen.getByTestId('apps-showcase-tab-ranking');
    fireEvent.click(tabBtn);

    expect(screen.getByText(/Pódio de Alunos, Níveis e Insígnias de Conquista/i)).toBeInTheDocument();
    expect(screen.getByText(/Pódio visual de 1º, 2º e 3º lugares/i)).toBeInTheDocument();
    const img = screen.getByTestId('apps-showcase-image');
    expect(img).toHaveAttribute('src', '/case_astrowake_ranking.png');
  });

  it('deve alternar para a aba de Funis & Automações e Vitrine Multi-Produtos', () => {
    render(<AppsShowcase />);

    // Testa Funis
    const funisTab = screen.getByTestId('apps-showcase-tab-funis');
    fireEvent.click(funisTab);
    expect(screen.getByText(/Automação de Mensagens no Chat Privado/i)).toBeInTheDocument();
    expect(screen.getByTestId('apps-showcase-image')).toHaveAttribute('src', '/case_astrowake_funis.png');

    // Testa Vitrine
    const vitrineTab = screen.getByTestId('apps-showcase-tab-vitrine');
    fireEvent.click(vitrineTab);
    expect(screen.getByText(/Gestão de Cursos, Combos e Ferramentas Próprias/i)).toBeInTheDocument();
    expect(screen.getByTestId('apps-showcase-image')).toHaveAttribute('src', '/case_astrowake_vitrine.png');
  });

  it('deve conter o link do botão de ação apontando para o WhatsApp e disparar trackClick', () => {
    const trackSpy = vi.spyOn(tracking, 'trackClick').mockImplementation(() => {});
    render(<AppsShowcase />);

    const ctaBtn = screen.getByTestId('apps-showcase-cta');
    expect(ctaBtn).toHaveAttribute('href', expect.stringContaining('wa.me'));
    expect(ctaBtn).toHaveAttribute('target', '_blank');

    fireEvent.click(ctaBtn);
    expect(trackSpy).toHaveBeenCalledWith('apps_showcase_cta');
    trackSpy.mockRestore();
  });
});
