'use client';

import { FormEvent, useCallback, useEffect, useState } from 'react';
import { AppShell } from '@/components/app-shell';
import { useRequireAuth } from '@/components/require-auth';
import { apiFetch } from '@/lib/api';

type Service = {
  id: string;
  title: string;
  description: string;
  category: string;
  contact: string;
};

export default function ServicesPage() {
  const token = useRequireAuth();
  const [items, setItems] = useState<Service[]>([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('geral');
  const [contact, setContact] = useState('');

  const loadData = useCallback(async () => {
    if (!token) return;
    const response = await apiFetch<Service[]>('/services', undefined, token);
    setItems(response);
  }, [token]);

  useEffect(() => {
    void loadData();
  }, [loadData]);

  async function handleCreate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!token) return;

    await apiFetch('/services', {
      method: 'POST',
      body: JSON.stringify({ title, description, category, contact }),
    }, token);

    setTitle('');
    setDescription('');
    setCategory('geral');
    setContact('');
    await loadData();
  }

  return (
    <AppShell title="Services">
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
        <input
          className="rounded-lg border border-slate-300 px-3 py-2"
          placeholder="Categoria"
          value={category}
          onChange={(event) => setCategory(event.target.value)}
        />
        <input
          className="rounded-lg border border-slate-300 px-3 py-2"
          placeholder="Contato"
          value={contact}
          onChange={(event) => setContact(event.target.value)}
        />
        <button className="rounded-lg bg-brand-500 px-4 py-2 font-medium text-white">Publicar servico</button>
      </form>

      <div className="grid gap-3">
        {items.map((item) => (
          <article key={item.id} className="rounded-xl border border-slate-200 p-4">
            <h3 className="font-semibold">{item.title}</h3>
            <p className="text-slate-700">{item.description}</p>
            <p className="text-sm text-slate-500">{item.category}</p>
            <p className="text-sm font-medium text-brand-700">{item.contact}</p>
          </article>
        ))}
      </div>
    </AppShell>
  );
}
