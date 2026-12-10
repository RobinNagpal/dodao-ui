import { cn } from '@/lib/utils';
import React from 'react';

/**
 * Plain bulleted list for running text (legal pages, explainers). Items inherit
 * the body tone and relaxed leading so they read like the paragraphs around them.
 */
export function BulletList({ children, className }: { children: React.ReactNode; className?: string }): React.JSX.Element {
  return <ul className={cn('list-disc space-y-2 pl-6 text-base leading-relaxed text-body marker:text-muted', className)}>{children}</ul>;
}

export function BulletListItem({ children, className }: { children: React.ReactNode; className?: string }): React.JSX.Element {
  return <li className={cn('pl-1', className)}>{children}</li>;
}
