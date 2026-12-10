import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import SmartVslPage from '../SmartVslPage';

describe('Página SmartVslPage', () => {
  it('deve renderizar o hero, o tour interativo e os blocos principais', () => {
    render(<SmartVslPage />);

    expect(screen.getByTestId('smartvsl-page')).toBeInTheDocument();
    expect(screen.getByText(/Conheça o SmartVSL por dentro/i)).toBeInTheDocument();
    expect(screen.getByAltText(/Smart Autoplay™/i)).toHaveAttribute('src', '/smartvsl_autoplay.png');
    expect(screen.getByText(/Players Alugados vs\. SmartVSL Próprio/i)).toBeInTheDocument();
    expect(screen.getByText(/Nós cuidamos da instalação para você/i)).toBeInTheDocument();
  });

  it('deve trocar a imagem do tour ao clicar nas abas', () => {
    render(<SmartVslPage />);

    fireEvent.click(screen.getByRole('button', { name: /Curva de Retenção & KPIs/i }));
    expect(screen.getByAltText(/Curva de Retenção & KPIs/i)).toHaveAttribute('src', '/smartvsl_metricas.png');
  });

  it('deve abrir a resposta do FAQ ao clicar na pergunta (accordion)', () => {
    render(<SmartVslPage />);

    expect(screen.queryByText(/A equipe do Aryaraj cuida de toda a instalação técnica/i)).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Quem fica responsável por instalar o SmartVSL\?/i }));
    expect(screen.getByText(/A equipe do Aryaraj cuida de toda a instalação técnica/i)).toBeInTheDocument();
  });

  it('deve navegar para /ferramentas ao clicar no botão Voltar', () => {
    const onNavigate = vi.fn();
    render(<SmartVslPage onNavigate={onNavigate} />);

    const backBtn = screen.getByTestId('btn-smartvsl-back');
    expect(backBtn).toHaveAttribute('href', '/ferramentas');
    fireEvent.click(backBtn);
    expect(onNavigate).toHaveBeenCalledWith('/ferramentas');
  });
});
