'use client';

import { useEffect, useState } from 'react';
import { api } from '@/lib/api';
import { BottomNav } from '@/components/BottomNav';
import Link from 'next/link';

interface Mensalidade { id: string; mes: number; ano: number; valorCentavos: number; status: string; origemPagamento: string | null; aluno: { nome: string }; plano: { nome: string }; }

export default function MensalidadesPage() {
  const [mensalidades, setMensalidades] = useState<Mensalidade[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => { load(); }, []);
  async function load() { const d = await api.getMensalidades(); setMensalidades(d.mensalidades || []); }

  async function gerar() { setLoading(true); await api.gerarMensalidades(); await load(); setLoading(false); }
  async function pagar(id: string) { if (!confirm('Marcar como paga manualmente?')) return; await api.pagarManual(id); await load(); }

  const statusStyle: Record<string, string> = {
    PENDENTE: 'bg-gold/10 text-gold border-gold/20',
    INADIMPLENTE: 'bg-danger/10 text-danger border-danger/20',
    PAGA: 'bg-olive-dark text-olive border-olive/20',
  };

  return (
    <div className="pb-nav">
      <header className="flex items-center justify-between px-4 pt-5 pb-3">
        <div className="flex items-center gap-3">
          <Link href="/" className="text-text-secondary hover:text-text p-1.5 -ml-1.5" aria-label="Voltar">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="15,18 9,12 15,6"/></svg>
          </Link>
          <h1 className="text-xl font-bold">Mensalidades</h1>
        </div>
        <button onClick={gerar} disabled={loading} className="bg-gold text-gold-text font-semibold px-3 py-2 rounded-xl text-sm hover:bg-gold-hover disabled:opacity-50">
          {loading ? '...' : 'Gerar mês'}
        </button>
      </header>

      <div className="px-4 space-y-1.5">
        {mensalidades.map(m => (
          <div key={m.id} className="bg-card border border-border rounded-xl px-4 py-3">
            <div className="flex justify-between items-start">
              <div>
                <p className="font-semibold text-sm">{m.aluno.nome}</p>
                <p className="text-xs text-text-secondary">{m.plano.nome} • {String(m.mes).padStart(2,'0')}/{m.ano}</p>
              </div>
              <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${statusStyle[m.status] || ''}`}>{m.status}</span>
            </div>
            <div className="flex justify-between items-center mt-2">
              <p className="text-lg font-bold">R$ {(m.valorCentavos / 100).toFixed(2)}</p>
              {(m.status === 'PENDENTE' || m.status === 'INADIMPLENTE') && (
                <button onClick={() => pagar(m.id)} className="text-xs bg-olive-dark text-olive font-medium px-3 py-1.5 rounded-lg hover:bg-olive/20">Pagar manual</button>
              )}
              {m.status === 'PAGA' && m.origemPagamento && (
                <span className="text-[10px] text-text-secondary uppercase tracking-wider">{m.origemPagamento}</span>
              )}
            </div>
          </div>
        ))}
        {mensalidades.length === 0 && <p className="text-center text-text-secondary py-12 text-sm">Nenhuma mensalidade</p>}
      </div>
      <BottomNav />
    </div>
  );
}
