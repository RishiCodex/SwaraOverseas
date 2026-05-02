import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import swaraLogo from '@/assets/swara-logo-new.webp';
import { cn } from '@/lib/utils';

export default function ChatPopup() {
  const [isVisible, setIsVisible] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);

  useEffect(() => {
    if (isDismissed) return;

    const timer = window.setInterval(() => {
      setIsVisible(true);
    }, 5000);

    return () => window.clearInterval(timer);
  }, [isDismissed]);

  if (!isVisible) return null;

  return (
    <div
      className={cn(
        'fixed z-[45] overflow-hidden rounded-2xl border border-border bg-white shadow-2xl',
        /* Mobile: align with floating buttons (left-3); cap width so nothing clips off the right edge */
        'left-3 right-auto w-[min(292px,calc(100vw-1.5rem))] bottom-[8.75rem]',
        /* Desktop / tablet: classic bottom-right chat card */
        'md:left-auto md:right-4 md:w-[292px] md:max-w-none md:bottom-12'
      )}
    >
      <div className="flex items-start justify-between bg-[#0E6B5D] px-4 py-3 text-white">
        <div className="flex items-start gap-3">
          <span className="mt-0.5 inline-flex h-9 w-9 items-center justify-center overflow-hidden rounded-full bg-white">
            <img src={swaraLogo} alt="Swara Overseas logo" className="h-7 w-7 object-contain" />
          </span>
          <div>
            <p className="text-lg font-semibold leading-tight">Swara Overseas</p>
            <p className="text-xs font-medium text-white/90">online</p>
          </div>
        </div>
        <button
          type="button"
          aria-label="Close chat popup"
          className="rounded-md p-1 text-white/90 transition hover:bg-white/10 hover:text-white"
          onClick={() => {
            setIsDismissed(true);
            setIsVisible(false);
          }}
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <div className="bg-[#F4F0EC] px-3 py-3">
        <div className="max-w-[218px] rounded-lg bg-white px-3 py-2 shadow-sm">
          <p className="text-sm font-semibold text-foreground">Swara Overseas</p>
          <p className="text-sm text-foreground">Hi,</p>
          <p className="text-sm text-foreground">How can I help you ?</p>
        </div>
      </div>

      <div className="bg-white px-4 pb-3 pt-2">
        <a
          href="https://wa.me/919099073700"
          target="_blank"
          rel="noreferrer"
          className="inline-flex h-11 w-full items-center justify-center rounded-full bg-[#40C351] text-base font-semibold text-white transition hover:bg-[#36b248]"
        >
          Chat with us
        </a>
      </div>
    </div>
  );
}
