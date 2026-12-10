import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import ZapJordsPage from '../ZapJordsPage';

describe('Página ZapJordsPage', () => {
  it('deve renderizar o hero, o tour interativo e os blocos principais', () => {
    render(<ZapJordsPage />);

    expect(screen.getByTestId('zapjords-page')).toBeInTheDocument();
    expect(screen.getByText(/Conheça o ZapJords por dentro/i)).toBeInTheDocument();
    expect(screen.getByAltText(/Atendimento & Copiloto IA/i)).toHaveAttribute('src', '/zapjords_page_atendimento.png');
    expect(screen.getByText(/Ferramentas Alugadas vs\. ZapJords Próprio/i)).toBeInTheDocument();
    expect(screen.getByText(/Nós cuidamos da instalação para você/i)).toBeInTheDocument();
    expect(screen.queryByText(/Instagram/i)).not.toBeInTheDocument();
  });

  it('deve trocar a imagem do tour ao clicar nas abas', () => {
    render(<ZapJordsPage />);

    fireEvent.click(screen.getByRole('button', { name: /Kanban de Vendas \(CRM\)/i }));
    expect(screen.getByAltText(/Kanban de Vendas \(CRM\)/i)).toHaveAttribute('src', '/zapjords_page_kanban.png');
  });

  it('deve abrir a resposta do FAQ ao clicar na pergunta (accordion)', () => {
    render(<ZapJordsPage />);

    expect(screen.queryByText(/A equipe do Aryaraj cuida de toda a instalação no seu servidor/i)).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Quem fica responsável por instalar e configurar o ZapJords\?/i }));
    expect(screen.getByText(/A equipe do Aryaraj cuida de toda a instalação no seu servidor/i)).toBeInTheDocument();
  });

  it('deve navegar para /ferramentas ao clicar no botão Voltar', () => {
    const onNavigate = vi.fn();
    render(<ZapJordsPage onNavigate={onNavigate} />);

    const backBtn = screen.getByTestId('btn-zapjords-back');
    expect(backBtn).toHaveAttribute('href', '/ferramentas');
    fireEvent.click(backBtn);
    expect(onNavigate).toHaveBeenCalledWith('/ferramentas');
  });
});
