import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import FormularioPersonalizadoPage from '../FormularioPersonalizadoPage';

describe('Página FormularioPersonalizadoPage', () => {
  it('deve renderizar o hero, o tour interativo e os blocos principais', () => {
    render(<FormularioPersonalizadoPage />);

    expect(screen.getByTestId('formulario-personalizado-page')).toBeInTheDocument();
    expect(screen.getByText(/Conheça o sistema por dentro/i)).toBeInTheDocument();
    expect(screen.getByAltText(/Construtor & Ramificações/i)).toHaveAttribute('src', '/form_editor.png');
    expect(screen.getByText(/Formulários Alugados vs\. Formulário Próprio/i)).toBeInTheDocument();
    expect(screen.getByText(/Nós cuidamos da instalação para você/i)).toBeInTheDocument();
  });

  it('deve trocar a imagem do tour ao clicar nas abas', () => {
    render(<FormularioPersonalizadoPage />);

    fireEvent.click(screen.getByRole('button', { name: /Webhooks & Google Agenda/i }));
    expect(screen.getByAltText(/Webhooks & Google Agenda/i)).toHaveAttribute('src', '/form_integracoes.png');
  });

  it('deve abrir a resposta do FAQ ao clicar na pergunta (accordion)', () => {
    render(<FormularioPersonalizadoPage />);

    expect(screen.queryByText(/A equipe técnica do Aryaraj faz toda a instalação/i)).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Quem fica responsável por instalar e configurar o sistema\?/i }));
    expect(screen.getByText(/A equipe técnica do Aryaraj faz toda a instalação/i)).toBeInTheDocument();
  });

  it('deve navegar para /ferramentas ao clicar no botão Voltar', () => {
    const onNavigate = vi.fn();
    render(<FormularioPersonalizadoPage onNavigate={onNavigate} />);

    const backBtn = screen.getByTestId('btn-formp-back');
    expect(backBtn).toHaveAttribute('href', '/ferramentas');
    fireEvent.click(backBtn);
    expect(onNavigate).toHaveBeenCalledWith('/ferramentas');
  });
});
