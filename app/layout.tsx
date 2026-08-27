import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://jiangyubo4399.github.io'),
  title: 'Yubo Jiang — Researcher & Builder',
  description: 'Yubo Jiang is a VLM and LLM post-training researcher working on hallucination mitigation, reinforcement learning, agentic RL, and on-policy distillation.',
  openGraph: {
    title: 'Yubo Jiang — Researcher & Builder',
    description: 'VLM and LLM post-training for grounded, verifiable intelligence.',
    type: 'website',
    url: 'https://jiangyubo4399.github.io',
    images: [{ url: '/og-card.png', width: 1731, height: 909, alt: 'Yubo Jiang — Researcher, Builder, Curious Mind' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Yubo Jiang — Researcher & Builder',
    description: 'VLM and LLM post-training for grounded, verifiable intelligence.',
    images: ['/og-card.png'],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
