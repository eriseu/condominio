'use client';

import { FormEvent, useCallback, useEffect, useState } from 'react';
import { AppShell } from '@/components/app-shell';
import { useRequireAuth } from '@/components/require-auth';
import { apiFetch } from '@/lib/api';

type Classified = {
  id: string;
  title: string;
  description: string;
  type: 'SALE' | 'DONATION' | 'LOAN';
  price?: number;
};

type ClassifiedResponse = {
  source: string;
  data: Classified[];
};

export default function ClassifiedsPage() {
  const token = useRequireAuth();
  const [items, setItems] = useState<Classified[]>([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [type, setType] = useState<'SALE' | 'DONATION' | 'LOAN'>('SALE');

  const loadData = useCallback(async () => {
    if (!token) return;
    const response = await apiFetch<ClassifiedResponse>('/classifieds', undefined, token);
    setItems(response.data);
  }, [token]);

  useEffect(() => {
    void loadData();
  }, [loadData]);

  async function handleCreate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!token) return;

    await apiFetch('/classifieds', {
      method: 'POST',
      body: JSON.stringify({ title, description, type }),
    }, token);

    setTitle('');
    setDescription('');
    await loadData();
  }

  return (
    <AppShell title="Classifieds">
      <form className="mb-6 grid gap-3 rounded-xl border border-slate-200 p-4" onSubmit={handleCreate}>
        <input
          className="rounded-lg border border-slate-300 px-3 py-2"
          placeholder="Titulo"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
        />
        <textarea
          className="rounded-lg border border-slate-300 px-3 py-2"
          placeholder="Descricao"
          value={description}
          onChange={(event) => setDescription(event.target.value)}
        />
        <select
          className="rounded-lg border border-slate-300 px-3 py-2"
          value={type}
          onChange={(event) => setType(event.target.value as 'SALE' | 'DONATION' | 'LOAN')}
        >
          <option value="SALE">Venda</option>
          <option value="DONATION">Doacao</option>
          <option value="LOAN">Emprestimo</option>
        </select>
        <button className="rounded-lg bg-brand-500 px-4 py-2 font-medium text-white">Publicar classificado</button>
      </form>

      <div className="grid gap-3">
        {items.map((item) => (
          <article key={item.id} className="rounded-xl border border-slate-200 p-4">
            <h3 className="font-semibold">{item.title}</h3>
            <p className="text-slate-700">{item.description}</p>
            <p className="mt-1 text-xs uppercase text-slate-500">{item.type}</p>
          </article>
        ))}
      </div>
    </AppShell>
  );
}
