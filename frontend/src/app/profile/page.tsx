'use client';

import { useEffect, useState } from 'react';
import { AppShell } from '@/components/app-shell';
import { useRequireAuth } from '@/components/require-auth';
import { apiFetch } from '@/lib/api';
import { useAuthStore } from '@/store/auth-store';

type Condo = {
  id: string;
  name: string;
  createdAt: string;
};

export default function ProfilePage() {
  const token = useRequireAuth();
  const user = useAuthStore((state) => state.user);
  const [condo, setCondo] = useState<Condo | null>(null);

  useEffect(() => {
    if (!token) return;
    apiFetch<Condo>('/condo', undefined, token)
      .then(setCondo)
      .catch(() => setCondo(null));
  }, [token]);

  return (
    <AppShell title="Profile">
      <div className="space-y-3">
        <p>
          <strong>Nome:</strong> {user?.name}
        </p>
        <p>
          <strong>Email:</strong> {user?.email}
        </p>
        <p>
          <strong>Papel:</strong> {user?.role}
        </p>
        <p>
          <strong>Condominio:</strong> {condo?.name || 'Carregando...'}
        </p>
      </div>
    </AppShell>
  );
}
