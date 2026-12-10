import type { Metadata } from 'next';
import { Mail } from 'lucide-react';
import { MobileShowcase } from '@/components/mobile-showcase';
import { mobileGames } from '@/lib/mobile-games';

export const dynamic = 'force-static';

// Unlisted page shared directly with publishers: not linked from the homepage, not indexed.
export const metadata: Metadata = {
  title: 'Mobile Games | Doğukan Soysal',
  description: 'Gameplay reels of mobile games by Doğukan Soysal.',
  robots: { index: false, follow: false },
};

export default function MobilePage() {
  return (
    <main className="mobile-page">
      <header className="mobile-header">
        <p className="monogram">
          DS<span>.</span>
        </p>
        <div>
          <h1>
            Mobile Games<span className="accent">.</span>
          </h1>
          <p>{mobileGames.length} titles · gameplay</p>
        </div>
      </header>
      <MobileShowcase />
      <footer className="mobile-footer">
        <a href="mailto:dogukansoysal97@gmail.com">
          <Mail aria-hidden="true" size={16} /> dogukansoysal97@gmail.com
        </a>
        <span>Doğukan Soysal © {new Date().getFullYear()}</span>
      </footer>
    </main>
  );
}
