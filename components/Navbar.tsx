'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import React from 'react';

const navItems = [
  { href: '/', label: 'Home' },
  { href: '/game', label: 'Play' },
  { href: '/marketplace', label: 'Marketplace' },
  { href: '/admin', label: 'Admin' }
];

export function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-cyan-500/20 bg-slate-950/70 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-2">
          <span className="h-8 w-8 rounded-2xl bg-gradient-to-br from-cyan-400 to-fuchsia-500 shadow-cyan-400/60 shadow-md" />
          <div className="leading-tight">
            <div className="text-xs font-semibold tracking-[0.2em] text-cyan-400">EZZI WORLD</div>
            <div className="text-sm font-medium text-slate-50/90">War of Realms</div>
          </div>
        </Link>
        <nav className="flex items-center gap-3 text-xs sm:text-sm">
          {navItems.map(item => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-full px-3 py-1.5 transition ${
                  active
                    ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/60'
                    : 'text-slate-300 hover:text-cyan-200 hover:bg-slate-800/80'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
