'use client';

import SearchBar from '@/components/core/SearchBar';
import { UserProfile } from '@/components/core/UserProfile/UserProfile';
import MobileTopNav from '@/components/core/TopNav/MobileTopNav';
import CreditsNavLink from '@/components/ui/credits/CreditsNavLink';
import { usePageTheme } from '@/components/theme/page-theme-context';
import { useCreditBalance } from '@/hooks/useCreditBalance';
import { usePurchasesEnabled } from '@/hooks/usePurchasesEnabled';
import { IndustryWithSubIndustriesAndCounts } from '@/types/ticker-typesv1';
import { useFetchData } from '@dodao/web-core/ui/hooks/fetch/useFetchData';
import getBaseUrl from '@dodao/web-core/utils/api/getBaseURL';
import { PopoverGroup } from '@headlessui/react';
import { Bars3Icon } from '@heroicons/react/24/outline';
import Image from 'next/image';
import KoalaGainsLogo from '@/components/ui/KoalaGainsLogo';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import dynamic from 'next/dynamic';
import { useState } from 'react';
import { useSession } from 'next-auth/react';
import { SITE_TOP_NAV_ID } from '@/components/core/TopNav/topNavId';

const LoginPopup = dynamic(() => import('@/components/login/login-popup').then((m) => ({ default: m.LoginPopup })), { ssr: false });

export interface NavItem {
  name: string;
  href: string;
}

const navItems: NavItem[] = [
  { name: 'Stock Reports', href: '/stocks' },
  { name: 'ETF Reports', href: '/etfs' },
  { name: 'Tariff Reports', href: '/tariff-reports' },
  { name: 'Top Gainers & Losers', href: '/daily-top-movers' },
];

export default function TopNav() {
  const { data: session, status: sessionStatus } = useSession();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isLoginPopupOpen, setIsLoginPopupOpen] = useState(false);
  const pathname = usePathname() ?? ''; // <-- safe for null
  // The navbar themes itself by toggling its own `.dark` class rather than by
  // token swap: it already ships full `… bg-bg` variants, so
  // flipping the `.dark` ancestor is all that's needed. It reads the app-wide
  // theme from the global provider it now renders inside.
  const navTheme = usePageTheme();
  const isStocksRoute = pathname.startsWith('/stocks');
  const isEtfsRoute = pathname.startsWith('/etfs');
  const isReportRoute = isStocksRoute || isEtfsRoute;
  // Report regeneration (the only thing credits buy) lives on these pages, so
  // only they show the balance. Nothing renders until it loads: no spinner.
  const credits = useCreditBalance(Boolean(session) && isReportRoute);
  // Signed-out visitors get a "Buy Credits" pill in the same slot, so the
  // feature is discoverable before logging in. Gated on `unauthenticated`
  // rather than `!session` so it doesn't flash while the session is loading.
  // Hidden while an admin has buying switched off: it would lead nowhere. With the
  // switch on but the Stripe keys missing it stays; buying then shows the "paused" modal.
  const signedOutOnReport = isReportRoute && sessionStatus === 'unauthenticated';
  const purchasesEnabled = usePurchasesEnabled(signedOutOnReport);
  const showBuyCreditsPrompt = signedOutOnReport && purchasesEnabled === true;
  const openLoginPopup = () => setIsLoginPopupOpen(true);

  // Lazily fetch industries: only when the mobile menu is actually opened on a
  // /stocks route. Firing from the click handler (instead of a useEffect that
  // reacts to `mobileMenuOpen`) avoids re-firing during render churn — see
  // useFetchData's setLoading(false)→setData(...) gap.
  const {
    data: industries,
    loading: industriesLoading,
    reFetchData: fetchIndustries,
  } = useFetchData<IndustryWithSubIndustriesAndCounts[]>(`${getBaseUrl()}/api/industries`, { skipInitialFetch: true }, 'Failed to load industries');

  const openMobileMenu = () => {
    setMobileMenuOpen(true);
    if (isStocksRoute && !industries && !industriesLoading) {
      fetchIndustries();
    }
  };

  // Wrap the header in a parent that carries `.dark` only in dark mode, so in
  // light mode the header renders its existing light variants instead of being
  // force-darkened.
  return (
    <div className={navTheme === 'dark' ? 'dark' : ''}>
      {/* The id is how the report pages' sticky freshness bar knows the navbar has scrolled away. */}
      <header id={SITE_TOP_NAV_ID} className="bg-bg">
        <nav aria-label="Global" className="mx-auto flex max-w-7xl items-center justify-between p-4 lg:px-6">
          <div className="flex lg:flex-1">
            <Link href="/" className="-m-1.5 p-1.5 shrink-0" aria-label="KoalaGains home">
              <span className="sr-only">KoalaGains</span>

              {/* Mobile: app icon, Desktop: full logo */}
              <Image alt="KoalaGains icon" src="/images/android-icon-512x512.png" className="h-8 w-auto sm:hidden" width={32} height={32} />
              <KoalaGainsLogo className="hidden sm:block" />
            </Link>
            {/* Search only where the main nav links are hidden, so the two never collide. */}
            {(isStocksRoute || isEtfsRoute) && (
              <div className="hidden ml-4 lg:block lg:w-auto lg:min-w-[24rem]">
                <div className="max-w-full lg:max-w-none">
                  <SearchBar placeholder={isEtfsRoute ? 'Search ETFs...' : 'Search stocks...'} variant="navbar" kind={isEtfsRoute ? 'etfs' : 'stocks'} />
                </div>
              </div>
            )}
          </div>

          <div className="flex lg:hidden">
            <button type="button" onClick={openMobileMenu} className="-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-muted">
              <span className="sr-only">Open main menu</span>
              <Bars3Icon aria-hidden="true" className="size-6" />
            </button>
          </div>

          <div className="hidden lg:flex lg:flex-none gap-x-2 lg:justify-end">
            <div className="flex gap-6 items-center">
              {credits !== undefined && <CreditsNavLink credits={credits} />}
              {showBuyCreditsPrompt && <CreditsNavLink onBuyCreditsClick={openLoginPopup} />}
              {isStocksRoute && session && (
                <PopoverGroup className="flex gap-x-6">
                  <Link href="/favourites" className="whitespace-nowrap text-sm/6 font-semibold text-heading hover:text-link">
                    My Favourite Stocks
                  </Link>
                </PopoverGroup>
              )}
              {isEtfsRoute && session && (
                <PopoverGroup className="flex gap-x-6">
                  <Link href="/etf-favourites" className="whitespace-nowrap text-sm/6 font-semibold text-heading hover:text-link">
                    My Favourite ETFs
                  </Link>
                </PopoverGroup>
              )}
              {!isStocksRoute && !isEtfsRoute && (
                <div className="hidden lg:flex lg:gap-x-6">
                  {navItems.map((item) => (
                    <Link key={item.name} href={item.href} className="whitespace-nowrap text-sm/6 font-semibold text-heading hover:text-link">
                      {item.name}
                    </Link>
                  ))}
                </div>
              )}
              {/* Fixed-width slot so swapping "Log in" for the avatar doesn't move the links. */}
              <div className="flex w-12 justify-end">
                <UserProfile />
              </div>
            </div>
          </div>
        </nav>

        <MobileTopNav
          mobileMenuOpen={mobileMenuOpen}
          setMobileMenuOpen={setMobileMenuOpen}
          industries={industries}
          industriesLoading={industriesLoading}
          navItems={navItems}
          isLoggedIn={Boolean(session)}
          credits={credits}
          showBuyCreditsPrompt={showBuyCreditsPrompt}
          onBuyCreditsClick={openLoginPopup}
        />

        {showBuyCreditsPrompt && <LoginPopup open={isLoginPopupOpen} onClose={() => setIsLoginPopupOpen(false)} />}
      </header>
    </div>
  );
}
