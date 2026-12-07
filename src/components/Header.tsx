import React from 'react';
import { Layers } from 'lucide-react';

interface HeaderProps {
  title: string;
}

export function Header({ title }: HeaderProps) {
  return (
    <header style={{ borderBottom: '1px solid #e2e8f0', background: '#ffffff', padding: '16px 24px' }}>
      <div style={{ maxWidth: 1080, margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontWeight: 700, fontSize: 18 }}>
          <Layers size={20} color="#2563eb" />
          <span>{title}</span>
        </div>
        <span style={{ fontSize: 13, color: '#64748b' }}>React + TypeScript Workspace</span>
      </div>
    </header>
  );
}
