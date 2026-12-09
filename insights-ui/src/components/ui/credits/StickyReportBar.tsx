'use client';

import RegenerateButton from '@/components/ui/credits/RegenerateButton';
import { usePortalTheme } from '@/components/theme/use-portal-theme';
import { cn } from '@/lib/utils';
import { ClockIcon, XMarkIcon } from '@heroicons/react/24/outline';
import { cva } from 'class-variance-authority';
import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';

/**
 * Hidden: slid up out of view and `invisible`, so its buttons leave the tab
 * order and the accessibility tree. `visibility` is in the transition list so
 * it only flips after the slide-out finishes (and at once on the way in).
 */
const stickyReportBar = cva('fixed inset-x-0 top-0 z-[9] border-b border-border bg-surface shadow-lg transition-[transform,visibility] duration-300 ease-out', {
  variants: {
    visible: { true: 'visible translate-y-0', false: 'invisible -translate-y-full' },
  },
  defaultVariants: { visible: false },
});

export interface StickyReportBarProps {
  visible: boolean;
  /** Full sentence, shown from `sm` up, e.g. "This report was generated 74 days ago. …". */
  message: string;
  /** Phone version of the message, e.g. "Generated 74 days ago". */
  shortMessage: string;
  /** Button text from `sm` up. */
  actionLabel: string;
  /** Button text on phones. */
  shortActionLabel: string;
  onAction: () => void;
  loading?: boolean;
  /** Shows a close button; the caller decides how long the bar stays dismissed. */
  onDismiss?: () => void;
}

/**
 * Report-freshness bar pinned to the top of the viewport: "this report is N
 * days old" plus the action that regenerates it. The caller decides when it is
 * visible (once the site navbar has scrolled out of view, so it takes over the
 * top edge the navbar just left).
 *
 * Portaled into `<body>` for the same reason as `FloatingReportCta`: a
 * `position: fixed` element inside a transformed/filtered ancestor is anchored
 * to that ancestor instead of the viewport. Portaled DOM misses the
 * `ThemeProvider` palette, so `usePortalTheme` re-applies it.
 *
 * Stacking: `z-[9]`, below the shared `FullPageModal` (`z-10`) and every other
 * overlay, so any modal covers it. The site navbar is not sticky, so nothing
 * else competes for the top edge.
 */
export default function StickyReportBar({
  visible,
  message,
  shortMessage,
  actionLabel,
  shortActionLabel,
  onAction,
  loading,
  onDismiss,
}: StickyReportBarProps): React.JSX.Element | null {
  const portalThemeClass = usePortalTheme();
  // `document` only exists in the browser, so the portal is created after mount.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  if (!mounted) {
    return null;
  }

  return createPortal(
    <div role="region" aria-label="Report freshness" aria-hidden={!visible} className={cn(stickyReportBar({ visible }), portalThemeClass)}>
      <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-2.5 sm:px-8 lg:px-10">
        <ClockIcon className="h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
        <p className="min-w-0 flex-1 text-sm leading-snug">
          <span className="sm:hidden">{shortMessage}</span>
          <span className="hidden sm:inline">{message}</span>
        </p>
        <RegenerateButton
          onClick={onAction}
          loading={loading}
          className="px-3 py-1.5 sm:px-4 sm:py-2"
          label={
            <>
              <span className="sm:hidden">{shortActionLabel}</span>
              <span className="hidden sm:inline">{actionLabel}</span>
            </>
          }
        />
        {onDismiss && (
          <button
            type="button"
            onClick={onDismiss}
            aria-label="Dismiss"
            className="shrink-0 rounded-md p-1 text-muted transition-colors hover:bg-surface-2 hover:text-heading"
          >
            <XMarkIcon className="h-5 w-5" aria-hidden="true" />
          </button>
        )}
      </div>
    </div>,
    document.body
  );
}
