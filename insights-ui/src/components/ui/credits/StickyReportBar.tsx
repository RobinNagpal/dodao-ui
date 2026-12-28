'use client';

import RegenerateButton from '@/components/ui/credits/RegenerateButton';
import { usePortalTheme } from '@/components/theme/use-portal-theme';
import { cn } from '@/lib/utils';
import { ClockIcon, XMarkIcon } from '@heroicons/react/24/outline';
import { cva } from 'class-variance-authority';
import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';

/** Where Headless UI (`Dialog`, so every `FullPageModal`) renders its portals. */
const HEADLESS_UI_PORTAL_ROOT_ID = 'headlessui-portal-root';

/**
 * Hidden: slid up out of view and `invisible`, so its buttons leave the tab
 * order and the accessibility tree. `visibility` is in the transition list so
 * it only flips after the slide-out finishes (and at once on the way in).
 */
const stickyReportBar = cva('fixed inset-x-0 top-0 z-10 border-b border-border bg-surface shadow-lg transition-[transform,visibility] duration-300 ease-out', {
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
 * Portaled to `<body>` for the same reason as `FloatingReportCta`: a
 * `position: fixed` element inside a transformed/filtered ancestor is anchored
 * to that ancestor instead of the viewport. Portaled DOM misses the
 * `ThemeProvider` palette, so `usePortalTheme` re-applies it.
 *
 * Stacking: the page itself has `relative z-10` elements (Favourite / Notes
 * buttons, the radar score, sticky table columns), and the shared
 * `FullPageModal` is `z-10` too, so no z-index alone can sit above the first
 * and below the second. The bar is therefore `z-10` as well and wins or loses
 * on DOM order, which decides between equal z-indexes: its container goes
 * after the page content (so it covers those elements as they scroll under
 * it) but before Headless UI's `#headlessui-portal-root`, where every modal
 * renders (so any modal still covers the bar). A root Headless UI creates
 * later is appended after it anyway. Overlays above `z-10` (drawers, toasts,
 * menus) cover it as usual.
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
  // `document` only exists in the browser, so the container is created after mount.
  const [container, setContainer] = useState<HTMLDivElement | null>(null);
  useEffect(() => {
    const element = document.createElement('div');
    // Before the modal root when it exists (`null` appends at the end); see the stacking note above.
    document.body.insertBefore(element, document.getElementById(HEADLESS_UI_PORTAL_ROOT_ID));
    setContainer(element);
    return () => element.remove();
  }, []);

  if (!container) {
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
    container
  );
}
