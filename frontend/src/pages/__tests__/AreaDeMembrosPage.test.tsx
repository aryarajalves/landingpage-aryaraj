import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import AreaDeMembrosPage from '../AreaDeMembrosPage';

describe('Página AreaDeMembrosPage', () => {
  it('deve renderizar o hero, os módulos por dentro e não conter menção a Discord ou tela de eventos', () => {
    render(<AreaDeMembrosPage />);

    expect(screen.getByTestId('area-de-membros-page')).toBeInTheDocument();
    expect(screen.getByText(/Conheça a plataforma por dentro/i)).toBeInTheDocument();
    expect(screen.getByAltText(/Player com IA & Capítulos/i)).toHaveAttribute('src', '/membros_player.png');
    expect(screen.getByRole('heading', { name: /Tutor IA Treinado nas Suas Aulas/i })).toBeInTheDocument();
    expect(screen.getByText(/Controle total para você no Painel Admin/i)).toBeInTheDocument();
    expect(screen.getByText(/Área Comum vs\. Sua Área Própria/i)).toBeInTheDocument();
    expect(screen.getByText(/Nós cuidamos de toda a instalação para você/i)).toBeInTheDocument();
    expect(screen.queryByText(/Discord/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/Eventos & Ao Vivo/i)).not.toBeInTheDocument();
  });

  it('deve alternar entre Visão do Aluno e Painel do Produtor / Admin e trocar as abas', () => {
    render(<AreaDeMembrosPage />);

    fireEvent.click(screen.getByRole('button', { name: /Comunidade por Canais/i }));
    expect(screen.getByAltText(/Comunidade por Canais/i)).toHaveAttribute('src', '/membros_comunidade.png');

    fireEvent.click(screen.getByRole('button', { name: /Painel do Produtor \/ Admin/i }));
    expect(screen.getByAltText(/Cursos, Combos & IA/i)).toHaveAttribute('src', '/membros_admin_cursos.png');

    fireEvent.click(screen.getByRole('button', { name: /Webhooks por Progresso/i }));
    expect(screen.getByAltText(/Webhooks por Progresso/i)).toHaveAttribute('src', '/membros_admin_webhooks.png');
  });

  it('deve abrir a resposta do FAQ ao clicar na pergunta (accordion)', () => {
    render(<AreaDeMembrosPage />);

    expect(screen.queryByText(/Você continua vendendo no seu checkout preferido/i)).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Isso substitui a área de membros da Hotmart ou Kiwify\?/i }));
    expect(screen.getByText(/Você continua vendendo no seu checkout preferido/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /O aluno recebe certificado ao terminar o curso\?/i }));
    expect(screen.getByText(/Certificado Oficial em PDF com QR Code/i)).toBeInTheDocument();
  });

  it('deve navegar para /ferramentas ao clicar no botão Voltar', () => {
    const onNavigate = vi.fn();
    render(<AreaDeMembrosPage onNavigate={onNavigate} />);

    const backBtn = screen.getByTestId('btn-membros-back');
    expect(backBtn).toHaveAttribute('href', '/ferramentas');
    fireEvent.click(backBtn);
    expect(onNavigate).toHaveBeenCalledWith('/ferramentas');
  });
});
