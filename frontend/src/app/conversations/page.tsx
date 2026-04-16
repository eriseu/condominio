'use client';

import { AppShell } from '@/components/app-shell';
import { useRequireAuth } from '@/components/require-auth';

export default function ConversationsPage() {
  useRequireAuth();

  return (
    <AppShell title="Conversations">
      <p className="text-slate-700">Canal organizado para comunicacao interna do condominio.</p>
      <p className="mt-3 text-sm text-slate-500">
        MVP atual: comunicacao via feed e comentarios. Conversas em tempo real ficam para proxima fase.
      </p>
    </AppShell>
  );
}
