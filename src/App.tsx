import { useEffect, useState } from 'react';
import { CreatorView } from './components/CreatorView';
import { RecipientView } from './components/RecipientView';
import { decodeGift, GiftData } from './lib/types';

export default function App() {
  const [giftData, setGiftData] = useState<GiftData | null>(null);

  useEffect(() => {
    const checkHash = () => {
      const hash = window.location.hash;
      if (hash.startsWith('#gift=')) {
        const decoded = decodeGift(hash);
        setGiftData(decoded);
      } else {
        setGiftData(null);
      }
    };

    checkHash();
    window.addEventListener('hashchange', checkHash);
    return () => window.removeEventListener('hashchange', checkHash);
  }, []);

  return (
    <>
      {giftData ? (
        <RecipientView gift={giftData} />
      ) : (
        <div className="min-h-screen flex items-center justify-center p-4">
          <CreatorView />
        </div>
      )}
    </>
  );
}

