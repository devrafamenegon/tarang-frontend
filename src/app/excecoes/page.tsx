'use client';

import { useEffect, useState } from 'react';
import { api } from '@/lib/api';
import { BottomNav } from '@/components/BottomNav';
import Link from 'next/link';

interface Excecao { id: string; tipo: string; descricao: string; status: string; createdAt: string; }

export default function ExcecoesPage() {
  const [excecoes, setExcecoes] = useState<Excecao[]>([]);
  useEffect(() => { load(); }, []);
  async function load() { const d = await api.getExcecoes(); setExcecoes(d.excecoes || []); }

  async function action(id: string, a: 'retry' | 'cancel' | 'ignore') {
    if (a === 'retry') await api.tentarNovamente(id);
    if (a === 'cancel') await api.cancelarExcecao(id);
    if (a === 'ignore') await api.ignorarExcecao(id);
    await load();
  }

  const tipoIcon: Record<string, React.ReactNode> = {
    COBRANCA_FALHA: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="1" y="4" width="22" height="16" rx="2"/><path d="M1 10h22"/></svg>,
    WEBHOOK_FALHA: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/></svg>,
    WHATSAPP_FALHA: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>,
  };

  return (
    <div className="pb-nav">
      <header className="px-4 pt-5 pb-3 flex items-center gap-3">
        <Link href="/" className="text-text-secondary hover:text-text p-1.5 -ml-1.5" aria-label="Voltar">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="15,18 9,12 15,6"/></svg>
        </Link>
        <h1 className="text-xl font-bold">Exceções</h1>
      </header>

      <div className="px-4 space-y-1.5">
        {excecoes.map(e => (
          <div key={e.id} className="bg-card border border-border rounded-xl px-4 py-3">
            <div className="flex items-start gap-3">
              <span className="text-danger mt-0.5">{tipoIcon[e.tipo] || tipoIcon.COBRANCA_FALHA}</span>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">{e.descricao}</p>
                <p className="text-[10px] text-text-secondary mt-0.5">{new Date(e.createdAt).toLocaleString('pt-BR')}</p>
              </div>
              <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full shrink-0 ${e.status === 'PENDENTE' ? 'bg-danger/10 text-danger' : 'bg-bg-secondary text-text-secondary'}`}>{e.status}</span>
            </div>
            {e.status === 'PENDENTE' && (
              <div className="flex gap-2 mt-3 pt-2 border-t border-border">
                <button onClick={() => action(e.id, 'retry')} className="flex-1 text-xs bg-gold text-gold-text font-medium py-1.5 rounded-lg hover:bg-gold-hover">Tentar</button>
                <button onClick={() => action(e.id, 'cancel')} className="flex-1 text-xs bg-card-elevated text-text-secondary font-medium py-1.5 rounded-lg border border-border hover:text-text">Cancelar</button>
                <button onClick={() => action(e.id, 'ignore')} className="flex-1 text-xs bg-card-elevated text-text-secondary font-medium py-1.5 rounded-lg border border-border hover:text-text">Ignorar</button>
              </div>
            )}
          </div>
        ))}
        {excecoes.length === 0 && (
          <div className="text-center py-16">
            <p className="text-text-secondary text-sm">Nenhuma exceção pendente</p>
            <p className="text-olive text-xs mt-1">Tudo em ordem</p>
          </div>
        )}
      </div>
      <BottomNav />
    </div>
  );
}
