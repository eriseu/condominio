'use client';

import { useEffect, useState } from 'react';
import { AppShell } from '@/components/app-shell';
import { useRequireAuth } from '@/components/require-auth';
import { apiFetch } from '@/lib/api';

type FeedResponse = {
  source: string;
  posts: Array<{
    id: string;
    title: string;
    content: string;
    author: { name: string };
    _count: { comments: number };
  }>;
  classifieds: Array<{
    id: string;
    title: string;
    type: string;
  }>;
};

export default function HomePage() {
  const token = useRequireAuth();
  const [feed, setFeed] = useState<FeedResponse | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!token) return;

    apiFetch<FeedResponse>('/feed', undefined, token)
      .then(setFeed)
      .catch((loadError) => setError(loadError instanceof Error ? loadError.message : 'Erro ao carregar feed'));
  }, [token]);

  return (
    <AppShell title="Feed do Condominio">
      {error ? <p className="text-red-600">{error}</p> : null}
      {!feed ? <p>Carregando feed...</p> : null}
      {feed ? (
        <div className="space-y-6">
          <div>
            <p className="mb-3 text-sm text-slate-500">Origem dos dados: {feed.source}</p>
            <h2 className="mb-3 text-lg font-bold">Posts recentes</h2>
            <div className="space-y-3">
              {feed.posts.map((post) => (
                <article key={post.id} className="rounded-xl border border-slate-200 p-4">
                  <h3 className="font-semibold text-brand-900">{post.title}</h3>
                  <p className="mt-1 text-slate-700">{post.content}</p>
                  <p className="mt-2 text-xs text-slate-500">
                    {post.author.name} • {post._count.comments} comentarios
                  </p>
                </article>
              ))}
            </div>
          </div>

          <div>
            <h2 className="mb-3 text-lg font-bold">Classificados em destaque</h2>
            <div className="grid gap-3 md:grid-cols-2">
              {feed.classifieds.map((item) => (
                <article key={item.id} className="rounded-xl border border-slate-200 p-4">
                  <h3 className="font-semibold">{item.title}</h3>
                  <p className="text-sm uppercase tracking-wide text-slate-500">{item.type}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      ) : null}
    </AppShell>
  );
}
