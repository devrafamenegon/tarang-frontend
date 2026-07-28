'use client';

import { useEffect, useState } from 'react';
import { api } from '@/lib/api';
import { BottomNav } from '@/components/BottomNav';
import Link from 'next/link';

interface Evento { id: string; tipo: string; createdAt: string; }

const tipoConfig: Record<string, { label: string; color: string }> = {
  MENSALIDADE_CRIADA: { label: 'Mensalidade criada', color: 'text-text-secondary' },
  COBRANCA_GERADA: { label: 'Cobrança gerada', color: 'text-gold' },
  PAGAMENTO_CONFIRMADO: { label: 'Pagamento confirmado', color: 'text-olive' },
  COBRANCA_FALHA: { label: 'Falha na cobrança', color: 'text-danger' },
  COBRANCA_CANCELADA: { label: 'Cobrança cancelada', color: 'text-text-secondary' },
  COBRANCA_REEMITIDA: { label: 'Cobrança reemitida', color: 'text-gold' },
  WHATSAPP_ENVIADO: { label: 'WhatsApp enviado', color: 'text-olive' },
  PAGAMENTO_MANUAL: { label: 'Pagamento manual', color: 'text-gold-light' },
};

export default function HistoricoPage() {
  const [eventos, setEventos] = useState<Evento[]>([]);
  useEffect(() => { load(); }, []);
  async function load() { const d = await api.getHistorico(); setEventos(d.eventos || []); }

  return (
    <div className="pb-nav">
      <header className="px-4 pt-5 pb-3 flex items-center gap-3">
        <Link href="/" className="text-text-secondary hover:text-text p-1.5 -ml-1.5" aria-label="Voltar">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="15,18 9,12 15,6"/></svg>
        </Link>
        <h1 className="text-xl font-bold">Histórico</h1>
      </header>

      <div className="px-4 space-y-1">
        {eventos.map(e => {
          const cfg = tipoConfig[e.tipo] || { label: e.tipo, color: 'text-text-secondary' };
          return (
            <div key={e.id} className="flex items-center gap-3 bg-card border border-border rounded-xl px-4 py-2.5">
              <div className={`w-2 h-2 rounded-full shrink-0 ${cfg.color.replace('text-', 'bg-')}`} />
              <div className="flex-1 min-w-0">
                <p className={`text-sm font-medium ${cfg.color}`}>{cfg.label}</p>
              </div>
              <p className="text-[10px] text-text-secondary shrink-0">{new Date(e.createdAt).toLocaleString('pt-BR', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' })}</p>
            </div>
          );
        })}
        {eventos.length === 0 && <p className="text-center text-text-secondary py-12 text-sm">Nenhum evento registrado</p>}
      </div>
      <BottomNav />
    </div>
  );
}
