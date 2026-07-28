const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';

async function fetchApi(path: string, options?: RequestInit) {
  const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
  const res = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options?.headers,
    },
  });
  if (res.status === 401) {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    throw new Error('Não autorizado');
  }
  return res.json();
}

export const api = {
  login: (email: string, password: string) =>
    fetchApi('/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) }),

  getAlunos: () => fetchApi('/alunos'),
  createAluno: (data: { nome: string; whatsappNumero?: string; whatsappConsentimento?: boolean }) =>
    fetchApi('/alunos', { method: 'POST', body: JSON.stringify(data) }),

  getPlanos: () => fetchApi('/planos'),
  createPlano: (data: { nome: string; valorMensal: number }) =>
    fetchApi('/planos', { method: 'POST', body: JSON.stringify(data) }),

  vincularPlano: (alunoId: string, planoId: string) =>
    fetchApi(`/alunos/${alunoId}/plano`, { method: 'POST', body: JSON.stringify({ planoId }) }),

  getMensalidades: (params?: string) => fetchApi(`/mensalidades${params ? '?' + params : ''}`),
  gerarMensalidades: () => fetchApi('/mensalidades/gerar', { method: 'POST' }),
  avaliarInadimplencia: () => fetchApi('/mensalidades/avaliar-inadimplencia', { method: 'POST' }),
  pagarManual: (id: string) => fetchApi(`/mensalidades/${id}/pagar-manual`, { method: 'POST' }),

  getDashboard: (mes: number, ano: number) => fetchApi(`/dashboard?mes=${mes}&ano=${ano}`),

  getExcecoes: () => fetchApi('/excecoes'),
  tentarNovamente: (id: string) => fetchApi(`/excecoes/${id}/tentar-novamente`, { method: 'POST' }),
  cancelarExcecao: (id: string) => fetchApi(`/excecoes/${id}/cancelar`, { method: 'POST' }),
  ignorarExcecao: (id: string) => fetchApi(`/excecoes/${id}/ignorar`, { method: 'POST' }),

  getHistorico: (params?: string) => fetchApi(`/historico${params ? '?' + params : ''}`),
};
