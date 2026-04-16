'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { ReactNode } from 'react';
import { useAuthStore } from '@/store/auth-store';

const links = [
  { href: '/home', label: 'Home' },
  { href: '/conversations', label: 'Conversations' },
  { href: '/classifieds', label: 'Classifieds' },
  { href: '/services', label: 'Services' },
  { href: '/profile', label: 'Profile' },
];

export function AppShell({ title, children }: { title: string; children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { user, logout } = useAuthStore();

  return (
    <div className="mx-auto flex min-h-screen w-full max-w-5xl flex-col gap-6 p-4 md:p-8">
      <header className="rounded-2xl bg-brand-900 p-5 text-white shadow-lg">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-xl font-bold">{title}</h1>
            <p className="text-sm text-brand-100">{user ? `${user.name} • ${user.email}` : 'Nao autenticado'}</p>
          </div>
          <button
            className="rounded-md border border-brand-100 px-3 py-2 text-sm hover:bg-brand-700"
            onClick={() => {
              logout();
              router.push('/');
            }}
          >
            Sair
          </button>
        </div>
      </header>

      <nav className="grid grid-cols-2 gap-2 md:grid-cols-5">
        {links.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={`rounded-xl px-3 py-2 text-center text-sm font-medium ${
              pathname === item.href ? 'bg-brand-500 text-white' : 'bg-white text-brand-900 shadow'
            }`}
          >
            {item.label}
          </Link>
        ))}
      </nav>

      <main className="flex-1 rounded-2xl bg-white p-5 shadow">{children}</main>
    </div>
  );
}
