'use client';

import { useEffect, useState } from 'react';
import { api } from '@/lib/api';
import { BottomNav } from '@/components/BottomNav';
import Link from 'next/link';

interface Aluno {
  id: string;
  nome: string;
  whatsappNumero: string | null;
  whatsappConsentimento: boolean;
}

export default function AlunosPage() {
  const [alunos, setAlunos] = useState<Aluno[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState('');
  const [nome, setNome] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [consentimento, setConsentimento] = useState(true);
  const [loading, setLoading] = useState(false);

  useEffect(() => { loadAlunos(); }, []);

  async function loadAlunos() {
    const data = await api.getAlunos();
    setAlunos(data);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    await api.createAluno({ nome, whatsappNumero: whatsapp || undefined, whatsappConsentimento: consentimento });
    setNome(''); setWhatsapp(''); setShowForm(false);
    await loadAlunos();
    setLoading(false);
  }

  const filtered = alunos.filter(a =>
    a.nome.toLowerCase().includes(search.toLowerCase()) ||
    (a.whatsappNumero && a.whatsappNumero.includes(search))
  );

  function getInitials(name: string) {
    return name.split(' ').map(n => n[0]).slice(0, 2).join('').toUpperCase();
  }

  return (
    <div className="pb-nav">
      {/* Header */}
      <header className="flex items-center justify-between px-4 pt-5 pb-3">
        <div className="flex items-center gap-3">
          <Link href="/" className="text-text-secondary hover:text-text rounded-lg p-1.5 -ml-1.5" aria-label="Voltar">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="15,18 9,12 15,6"/></svg>
          </Link>
          <h1 className="text-xl font-bold">Alunos</h1>
        </div>
        <button onClick={() => setShowForm(!showForm)} className="bg-gold text-gold-text font-semibold px-4 py-2 rounded-xl text-sm hover:bg-gold-hover active:scale-95 transition-all">
          + Novo
        </button>
      </header>

      <div className="px-4 space-y-3">
        {/* Busca */}
        <div className="relative">
          <svg className="absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Buscar por nome ou telefone"
            className="w-full bg-card border border-border rounded-xl pl-10 pr-4 py-2.5 text-sm text-text placeholder:text-text-secondary focus:border-gold/50 focus:outline-none"
          />
        </div>

        {/* Form */}
        {showForm && (
          <form onSubmit={handleSubmit} className="bg-card-elevated border border-border rounded-xl p-4 space-y-3">
            <input value={nome} onChange={e => setNome(e.target.value)} placeholder="Nome do aluno" required
              className="w-full bg-bg-secondary border border-border rounded-xl px-3 py-2.5 text-sm text-text placeholder:text-text-secondary focus:border-gold/50 focus:outline-none" />
            <input value={whatsapp} onChange={e => setWhatsapp(e.target.value)} placeholder="WhatsApp (ex: 5519999999999)"
              className="w-full bg-bg-secondary border border-border rounded-xl px-3 py-2.5 text-sm text-text placeholder:text-text-secondary focus:border-gold/50 focus:outline-none" />
            <label className="flex items-center gap-2 text-sm text-text-secondary">
              <input type="checkbox" checked={consentimento} onChange={e => setConsentimento(e.target.checked)} className="accent-gold w-4 h-4" />
              Autoriza mensagens de cobrança
            </label>
            <button type="submit" disabled={loading} className="w-full bg-gold text-gold-text font-semibold py-2.5 rounded-xl disabled:opacity-50 hover:bg-gold-hover transition-colors">
              {loading ? 'Salvando...' : 'Cadastrar'}
            </button>
          </form>
        )}

        {/* Lista */}
        <div className="space-y-1.5">
          {filtered.map(a => (
            <div key={a.id} className="flex items-center gap-3 bg-card border border-border rounded-xl px-3 py-3 min-h-[72px]">
              {/* Avatar */}
              <div className="w-10 h-10 rounded-full bg-card-elevated border border-border flex items-center justify-center shrink-0">
                <span className="text-xs font-bold text-text-secondary">{getInitials(a.nome)}</span>
              </div>
              {/* Info */}
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-sm truncate">{a.nome}</p>
                <p className="text-xs text-text-secondary truncate">
                  {a.whatsappNumero || 'Sem telefone'}
                </p>
              </div>
              {/* Badge WhatsApp */}
              {a.whatsappNumero && a.whatsappConsentimento ? (
                <span className="text-[10px] font-medium bg-olive-dark text-olive px-2 py-0.5 rounded-full">WA</span>
              ) : (
                <span className="text-[10px] font-medium bg-bg-secondary text-text-secondary px-2 py-0.5 rounded-full">—</span>
              )}
              {/* Chevron */}
              <svg className="text-text-secondary shrink-0" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="9,18 15,12 9,6"/></svg>
            </div>
          ))}
          {filtered.length === 0 && (
            <div className="text-center py-12 text-text-secondary">
              <p className="text-sm">Nenhum aluno encontrado</p>
            </div>
          )}
        </div>
      </div>

      <BottomNav />
    </div>
  );
}
