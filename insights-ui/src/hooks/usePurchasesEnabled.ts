import type { PurchasesEnabledResponse } from '@/types/credits';
import { KoalaGainsSpaceId } from '@/types/koalaGainsConstants';
import getBaseUrl from '@dodao/web-core/utils/api/getBaseURL';
import { useEffect, useState } from 'react';

/** How long one answer is reused before asking the server again. */
const CACHE_MS = 5 * 60 * 1000;

/** A slow origin must not leave the navbar waiting; past this the answer is "off". */
const REQUEST_TIMEOUT_MS = 10 * 1000;

/**
 * A plain GET, not a Server Action: action ids change with every build, so a page
 * CloudFront cached before a deploy would call an id that no longer exists, and an
 * action fired on mount holds up the router's action queue (navigation) while pending.
 */
async function fetchPurchaseState(): Promise<PurchasesEnabledResponse> {
  const response = await fetch(`${getBaseUrl()}/api/${KoalaGainsSpaceId}/users/credits/purchases-enabled`, {
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
  });
  if (!response.ok) throw new Error(`purchases-enabled: ${response.status}`);
  const body = (await response.json()) as PurchasesEnabledResponse;
  return { enabled: body.enabled === true, checkoutReady: body.checkoutReady === true };
}

const UNREADABLE: PurchasesEnabledResponse = { enabled: false, checkoutReady: false };

let cached: { value: Promise<PurchasesEnabledResponse>; at: number } | null = null;

/**
 * The buying state, shared across the page: the navbar, the regenerate control
 * and the pack picker all ask, but the server is asked once per few minutes.
 * Failing to read it counts as "off", so nothing offers a purchase that would fail.
 */
function loadPurchaseState(forceRefresh = false): Promise<PurchasesEnabledResponse> {
  if (!cached || forceRefresh || Date.now() - cached.at > CACHE_MS) {
    const value = fetchPurchaseState().catch(() => {
      // Don't keep a failed read for the full cache window; the next caller asks again.
      if (cached?.value === value) cached = null;
      return UNREADABLE;
    });
    cached = { value, at: Date.now() };
  }
  return cached.value;
}

/**
 * Whether a checkout can really be opened: the admin switch is on AND the
 * Stripe keys are set. The pack picker uses it to choose between opening
 * checkout and its "buying is paused" modal (which records purchase interest).
 */
export async function loadCheckoutReady(forceRefresh = false): Promise<boolean> {
  return (await loadPurchaseState(forceRefresh)).checkoutReady;
}

function usePurchaseStateField(field: keyof PurchasesEnabledResponse, enabled: boolean): boolean | null {
  const [value, setValue] = useState<boolean | null>(null);

  useEffect(() => {
    if (!enabled) return;
    let active = true;
    void loadPurchaseState().then((state) => {
      if (active) setValue(state[field]);
    });
    return () => {
      active = false;
    };
  }, [enabled, field]);

  return enabled ? value : null;
}

/**
 * The admin buying switch (App Settings → Payments). Decides whether the buy
 * entry points — navbar "Buy Credits" pill, sticky "Get the latest analysis"
 * bar — are shown. Still true while the Stripe keys are missing: those entry
 * points then lead to the "paused" modal, which records purchase interest.
 * `null` while loading (or while `enabled` is false).
 */
export function usePurchasesEnabled(enabled = true): boolean | null {
  return usePurchaseStateField('enabled', enabled);
}

/** Switch on and Stripe configured (see `loadCheckoutReady`). `null` while loading (or while `enabled` is false). */
export function useCheckoutReady(enabled = true): boolean | null {
  return usePurchaseStateField('checkoutReady', enabled);
}
