import React, { useState } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

export function Home() {
  const [count, setCount] = useState(0);

  return (
    <main style={{ maxWidth: 1080, margin: '0 auto', padding: '48px 24px' }}>
      <section style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: 12, padding: 32 }}>
        <h1 style={{ margin: '0 0 12px', fontSize: 32, fontWeight: 700, letterSpacing: '-0.02em' }}>
          Live UI Project
        </h1>
        <p style={{ margin: '0 0 24px', color: '#475569', fontSize: 16, maxWidth: 640 }}>
          Ready for AI-driven development. Describe the features, pages, and design you want in the AI Builder panel.
        </p>

        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
          <button
            onClick={() => setCount((c) => c + 1)}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              background: '#0f172a',
              color: '#ffffff',
              border: 'none',
              borderRadius: 8,
              padding: '10px 18px',
              fontSize: 14,
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            <span>Interactive Counter: {count}</span>
            <ArrowRight size={16} />
          </button>

          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 13, color: '#16a34a' }}>
            <CheckCircle2 size={16} />
            Live sandbox active
          </span>
        </div>
      </section>
    </main>
  );
}
