import { badgeTone } from '@/components/ui/badges/badgeTone';
import { cn } from '@/lib/utils';
import { cva, type VariantProps } from 'class-variance-authority';
import React from 'react';

/**
 * A short boxed notice in one of the badge tones — e.g. a "this data may be out
 * of date" warning above a calculator result. Color comes from `badgeTone`
 * (with its light-mode `badge-tone-*` hook); the box only adds shape and spacing.
 * Compose `Text` / `TextLink` inside it.
 */
const noticeCallout = cva('rounded-lg px-3 py-2 text-sm', {
  variants: {
    tone: {
      warning: badgeTone({ tone: 'warning' }),
      /** Blocking notices, e.g. "Import prohibited" on the tariff calculator. */
      danger: badgeTone({ tone: 'danger' }),
      info: badgeTone({ tone: 'info' }),
      neutral: badgeTone({ tone: 'neutral' }),
      success: badgeTone({ tone: 'success' }),
    },
  },
  defaultVariants: { tone: 'info' },
});

export type NoticeCalloutProps = VariantProps<typeof noticeCallout> & {
  children: React.ReactNode;
  /**
   * Warnings and dangers are `role="alert"` by default, so a screen reader reads
   * them out the moment they appear. Pass `false` for a notice that is simply
   * part of the page when it loads, so it doesn't cut off the page title.
   */
  announce?: boolean;
  className?: string;
};

export default function NoticeCallout({ tone, children, announce = true, className }: NoticeCalloutProps): React.JSX.Element {
  const urgent = tone === 'warning' || tone === 'danger';
  return (
    <div role={urgent && announce ? 'alert' : 'status'} className={cn(noticeCallout({ tone }), className)}>
      {children}
    </div>
  );
}
