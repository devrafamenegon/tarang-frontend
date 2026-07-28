'use client';

import { useEffect, useState } from 'react';
import { api } from '@/lib/api';
import { BottomNav } from '@/components/BottomNav';
import Link from 'next/link';

interface Plano { id: string; nome: string; valorMensal: string; ativo: boolean; }

export default function PlanosPage() {
  const [planos, setPlanos] = useState<Plano[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [nome, setNome] = useState('');
  const [valor, setValor] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => { loadPlanos(); }, []);
  async function loadPlanos() { setPlanos(await api.getPlanos()); }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault(); setLoading(true);
    await api.createPlano({ nome, valorMensal: parseFloat(valor) });
    setNome(''); setValor(''); setShowForm(false);
    await loadPlanos(); setLoading(false);
  }

  return (
    <div className="pb-nav">
      <header className="flex items-center justify-between px-4 pt-5 pb-3">
        <div className="flex items-center gap-3">
          <Link href="/" className="text-text-secondary hover:text-text p-1.5 -ml-1.5" aria-label="Voltar">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="15,18 9,12 15,6"/></svg>
          </Link>
          <h1 className="text-xl font-bold">Planos</h1>
        </div>
        <button onClick={() => setShowForm(!showForm)} className="bg-gold text-gold-text font-semibold px-4 py-2 rounded-xl text-sm hover:bg-gold-hover">+ Novo</button>
      </header>

      <div className="px-4 space-y-3">
        {showForm && (
          <form onSubmit={handleSubmit} className="bg-card-elevated border border-border rounded-xl p-4 space-y-3">
            <input value={nome} onChange={e => setNome(e.target.value)} placeholder="Nome do plano" required className="w-full bg-bg-secondary border border-border rounded-xl px-3 py-2.5 text-sm text-text placeholder:text-text-secondary focus:border-gold/50 focus:outline-none" />
            <input value={valor} onChange={e => setValor(e.target.value)} placeholder="Valor mensal (ex: 150)" type="number" step="0.01" required className="w-full bg-bg-secondary border border-border rounded-xl px-3 py-2.5 text-sm text-text placeholder:text-text-secondary focus:border-gold/50 focus:outline-none" />
            <button type="submit" disabled={loading} className="w-full bg-gold text-gold-text font-semibold py-2.5 rounded-xl disabled:opacity-50 hover:bg-gold-hover">{loading ? 'Salvando...' : 'Cadastrar'}</button>
          </form>
        )}

        <div className="space-y-1.5">
          {planos.map(p => (
            <div key={p.id} className="flex items-center justify-between bg-card border border-border rounded-xl px-4 py-3">
              <div>
                <p className="font-semibold text-sm">{p.nome}</p>
                <p className="text-gold text-lg font-bold">R$ {parseFloat(p.valorMensal).toFixed(2)}<span className="text-xs text-text-secondary font-normal">/mês</span></p>
              </div>
              <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full ${p.ativo ? 'bg-olive-dark text-olive' : 'bg-bg-secondary text-text-secondary'}`}>
                {p.ativo ? 'Ativo' : 'Inativo'}
              </span>
            </div>
          ))}
          {planos.length === 0 && <p className="text-center text-text-secondary py-12 text-sm">Nenhum plano cadastrado</p>}
        </div>
      </div>
      <BottomNav />
    </div>
  );
}
