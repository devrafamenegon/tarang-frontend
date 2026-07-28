'use client';

import { useEffect, useState } from 'react';
import { api } from '@/lib/api';
import { BottomNav } from '@/components/BottomNav';
import Link from 'next/link';

interface DashboardData {
  totalPrevisto: number;
  totalRecebido: number;
  totalEmAtraso: number;
  quantidadeInadimplentes: number;
  taxaAdimplencia: number;
}

export default function Home() {
  const [dashboard, setDashboard] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) { window.location.href = '/login'; return; }
    const now = new Date();
    api.getDashboard(now.getMonth() + 1, now.getFullYear())
      .then((data) => setDashboard(data.indicadores))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gold" />
      </div>
    );
  }

  const fmt = (c: number) => (c / 100).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

  return (
    <div className="pb-nav">
      {/* Header com seigaiha sutil */}
      <header className="relative px-4 pt-6 pb-4 overflow-hidden">
        <div className="grafismo-seigaiha" aria-hidden="true" />
        <div className="relative z-10">
          <h1 className="text-2xl font-bold tracking-tight">Tarang</h1>
          <p className="text-xs text-text-secondary uppercase tracking-widest mt-0.5">Gestão Financeira</p>
        </div>
      </header>

      <div className="px-4 space-y-4">
        {dashboard && (
          <div className="grid grid-cols-2 gap-3">
            {/* Recebido - card principal com seigaiha */}
            <div className="col-span-2 bg-card-elevated border border-border rounded-xl p-4 relative overflow-hidden">
              <div className="grafismo-seigaiha" aria-hidden="true" />
              <p className="text-xs text-text-secondary uppercase tracking-wider relative z-10">Recebido</p>
              <p className="text-2xl font-bold text-gold relative z-10">{fmt(dashboard.totalRecebido)}</p>
            </div>

            {/* Previsto - card limpo */}
            <div className="bg-card border border-border rounded-xl p-3">
              <p className="text-[10px] text-text-secondary uppercase tracking-wider">Previsto</p>
              <p className="text-lg font-bold text-gold-light">{fmt(dashboard.totalPrevisto)}</p>
            </div>

            {/* Em atraso */}
            <div className="bg-card border border-border rounded-xl p-3">
              <p className="text-[10px] text-text-secondary uppercase tracking-wider">Em atraso</p>
              <p className="text-lg font-bold text-danger">{fmt(dashboard.totalEmAtraso)}</p>
            </div>

            {/* Inadimplentes */}
            <div className="bg-card border border-border rounded-xl p-3">
              <p className="text-[10px] text-text-secondary uppercase tracking-wider">Inadimplentes</p>
              <p className="text-lg font-bold text-danger">{dashboard.quantidadeInadimplentes}</p>
            </div>

            {/* Taxa adimplência */}
            <div className="bg-card border border-border rounded-xl p-3">
              <p className="text-[10px] text-text-secondary uppercase tracking-wider">Adimplência</p>
              <p className="text-lg font-bold text-olive">{dashboard.taxaAdimplencia}%</p>
              <div className="mt-1.5 h-1.5 bg-bg-secondary rounded-full overflow-hidden">
                <div className="h-full bg-olive rounded-full transition-all duration-500" style={{ width: `${dashboard.taxaAdimplencia}%` }} />
              </div>
            </div>
          </div>
        )}

        {/* Atalhos - compactos, sem ornamentos */}
        <div className="grid grid-cols-3 gap-2">
          <NavItem href="/alunos" label="Alunos" icon={<UsersSmall />} />
          <NavItem href="/planos" label="Planos" icon={<ClipboardSmall />} />
          <NavItem href="/historico" label="Histórico" icon={<ClockSmall />} />
        </div>
      </div>

      <BottomNav />
    </div>
  );
}

function NavItem({ href, label, icon }: { href: string; label: string; icon: React.ReactNode }) {
  return (
    <Link href={href} className="flex flex-col items-center gap-1.5 rounded-xl bg-card border border-border p-3 active:bg-card-elevated transition-colors">
      <span className="text-text-secondary">{icon}</span>
      <span className="text-[11px] font-medium text-text-secondary">{label}</span>
    </Link>
  );
}

function UsersSmall() {
  return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/></svg>;
}
function ClipboardSmall() {
  return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="4" y="2" width="16" height="20" rx="2"/><line x1="8" y1="10" x2="16" y2="10"/><line x1="8" y1="14" x2="12" y2="14"/></svg>;
}
function ClockSmall() {
  return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12,6 12,12 16,14"/></svg>;
}
