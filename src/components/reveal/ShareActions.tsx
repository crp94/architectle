'use client';

import { useState } from 'react';
import { t, type Locale } from '@/lib/i18n';
import { theme } from '@/lib/theme';
import { shareCard } from '@/lib/shareCard';
import type { GameBuilding } from '@/types/game';

/** Shows exactly what will be shared, with Share and Copy beside it. */
export function ShareActions({ text, building, locale }: { text: string; building: GameBuilding; locale: Locale }) {
  const [status, setStatus] = useState<'shareCopied' | 'shareCopyFailed' | 'shareImageFailed' | null>(null);

  async function copy() {
    try {
      // Also throws when the API is missing altogether.
      await navigator.clipboard.writeText(text);
      setStatus('shareCopied');
    } catch {
      setStatus('shareCopyFailed');
    }
  }

  async function share() {
    if (typeof navigator.share === 'function') {
      try {
        await navigator.share({ text });
        return;
      } catch (err) {
        // Closing the share sheet is a choice, not a failure.
        if ((err as { name?: string } | null)?.name === 'AbortError') return;
      }
    }
    await copy();
  }

  async function saveImage() {
    try {
      const url = URL.createObjectURL(await shareCard(building, text, locale));
      const link = document.createElement('a');
      link.href = url;
      link.download = 'architectle.png';
      link.click();
      // Some browsers read the file only after the click has returned.
      setTimeout(() => URL.revokeObjectURL(url), 60_000);
      setStatus(null);
    } catch {
      setStatus('shareImageFailed');
    }
  }

  const button = 'border border-ink px-5 py-3 text-sm font-medium text-ink';
  return (
    <div className="flex flex-col gap-3" style={{ fontFamily: theme.type.ui }}>
      <pre
        data-testid="reveal-share-preview"
        className="border-l-2 border-accent pl-3 text-sm leading-relaxed whitespace-pre-wrap [overflow-wrap:anywhere]"
        style={{ fontFamily: theme.type.ui }}
      >
        {text}
      </pre>
      <div className="flex flex-wrap items-center gap-2">
        <button type="button" data-testid="reveal-share" onClick={share} className={button}>{t(locale, 'shareButton')}</button>
        <button type="button" data-testid="reveal-copy" onClick={copy} className={button}>{t(locale, 'shareCopyButton')}</button>
        <button type="button" data-testid="reveal-save-image" onClick={saveImage} className={button}>{t(locale, 'shareImageButton')}</button>
        <span role="status" data-testid="reveal-share-status" className="text-sm">{status && t(locale, status)}</span>
      </div>
    </div>
  );
}
