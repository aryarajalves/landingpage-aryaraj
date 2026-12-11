import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import AgentFlowPage from '../AgentFlowPage';

describe('Página AgentFlowPage', () => {
  it('deve renderizar o hero, o tour interativo e os blocos principais', () => {
    render(<AgentFlowPage />);

    expect(screen.getByTestId('agentflow-page')).toBeInTheDocument();
    expect(screen.getByText(/Conheça o AgentFlow por dentro/i)).toBeInTheDocument();
    expect(screen.getByAltText(/Frota de Agentes & Custos/i)).toHaveAttribute('src', '/agentflow_agentes.png');
    expect(screen.getByText(/Bots Genéricos vs\. AgentFlow Próprio/i)).toBeInTheDocument();
    expect(screen.getByText(/Nós cuidamos da instalação para você/i)).toBeInTheDocument();
  });

  it('deve trocar a imagem do tour ao clicar nas abas', () => {
    render(<AgentFlowPage />);

    fireEvent.click(screen.getByRole('button', { name: /Laboratório & Stress Test/i }));
    expect(screen.getByAltText(/Laboratório & Stress Test/i)).toHaveAttribute('src', '/agentflow_playground.png');
  });

  it('deve abrir a resposta do FAQ ao clicar na pergunta (accordion)', () => {
    render(<AgentFlowPage />);

    expect(screen.queryByText(/A equipe do Aryaraj cuida de toda a instalação no seu servidor/i)).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Quem fica responsável por instalar e configurar o AgentFlow\?/i }));
    expect(screen.getByText(/A equipe do Aryaraj cuida de toda a instalação no seu servidor/i)).toBeInTheDocument();
  });

  it('deve navegar para /ferramentas ao clicar no botão Voltar', () => {
    const onNavigate = vi.fn();
    render(<AgentFlowPage onNavigate={onNavigate} />);

    const backBtn = screen.getByTestId('btn-agentflow-back');
    expect(backBtn).toHaveAttribute('href', '/ferramentas');
    fireEvent.click(backBtn);
    expect(onNavigate).toHaveBeenCalledWith('/ferramentas');
  });
});
