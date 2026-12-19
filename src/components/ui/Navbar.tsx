'use client';

import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS, type NavItem } from '@/lib/constants';
import { scrollState } from '@/lib/scrollState';
import { TRANSLATIONS } from '@/lib/translations';
import { useShowcaseStore } from '@/store/useShowcaseStore';

/**
 * Sleek transparent / frosted top navbar matching the Dark Matte Graphite
 * quiet-luxury reference image with minimalist EN / TH toggle.
 */
export function Navbar() {
  const locale = useShowcaseStore((state) => state.locale);
  const toggleLocale = useShowcaseStore((state) => state.toggleLocale);
  const activeSection = useShowcaseStore((state) => state.activeSection);
  const setActiveSection = useShowcaseStore((state) => state.setActiveSection);
  const setPreOrderOpen = useShowcaseStore((state) => state.setPreOrderOpen);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const t = TRANSLATIONS[locale].nav;
  const isThai = locale === 'th';

  const handleNavClick = (item: NavItem) => {
    setMobileMenuOpen(false);
    setActiveSection(item.id);

    if (scrollState.scrollTo) {
      scrollState.scrollTo(item.href);
      return;
    }

    const target = document.querySelector(item.href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-white/[0.06] bg-[#151618]/52 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-6 sm:px-10 lg:px-14">
        {/* Left Wordmark */}
        <button
          type="button"
          onClick={() => handleNavClick(NAV_ITEMS[0])}
          className="text-left text-[17px] font-semibold tracking-[0.06em] text-[#F1F5F9] transition-opacity hover:opacity-80"
        >
          AERO-9
        </button>

        {/* Centered Muted Navigation Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-7 md:flex"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            const linkTone = isActive
              ? 'text-[#F1F5F9]'
              : 'text-[#94A3B8] hover:text-[#F1F5F9]';
            const linkType = isThai
              ? 'text-[13px] font-normal leading-relaxed tracking-normal'
              : 'text-[12.5px] font-normal tracking-[0.02em]';

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item)}
                className={`relative py-1 transition-colors duration-200 ${linkTone} ${linkType}`}
              >
                {t[item.id]}
              </button>
            );
          })}
        </nav>

        {/* Right Actions: Minimalist EN / TH switcher + Hairline Pre-Order */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={toggleLocale}
            aria-label={isThai ? 'Switch language to English' : 'สลับภาษาเป็นภาษาไทย'}
            className="inline-flex items-center gap-1.5 rounded-[3px] border border-white/18 bg-transparent px-2.5 py-1.5 font-mono text-[10.5px] tracking-[0.08em] transition-all duration-200 hover:border-white/45 hover:bg-white/[0.05]"
          >
            <span className={locale === 'en' ? 'text-[#F1F5F9]' : 'text-[#94A3B8]/55'}>
              EN
            </span>
            <span className="text-white/25">/</span>
            <span className={locale === 'th' ? 'text-[#F1F5F9]' : 'text-[#94A3B8]/55'}>
              TH
            </span>
          </button>

          <button
            type="button"
            onClick={() => setPreOrderOpen(true)}
            className={`hidden rounded-[3px] border border-white/25 bg-transparent px-4 py-1.5 text-[#F1F5F9] transition-all duration-200 hover:border-white/55 hover:bg-white/[0.06] hover:shadow-[0_0_20px_rgba(241,245,249,0.08)] sm:inline-block ${
              isThai
                ? 'text-[12px] font-normal leading-relaxed tracking-normal'
                : 'text-[12px] font-normal tracking-[0.03em]'
            }`}
          >
            {t.preOrder}
          </button>

          <button
            type="button"
            aria-label={mobileMenuOpen ? t.closeMenu : t.openMenu}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="flex h-9 w-9 items-center justify-center rounded-[3px] border border-white/15 bg-[#1A1C20]/70 text-[#F1F5F9] md:hidden"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen ? (
        <div className="border-t border-white/[0.08] bg-[#151618]/94 px-6 py-4 backdrop-blur-xl md:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile Navigation">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item)}
                  className={`rounded-sm px-3 py-2 text-left text-sm transition-colors ${
                    isThai ? 'leading-relaxed tracking-normal' : ''
                  } ${
                    isActive
                      ? 'bg-white/[0.08] text-[#F1F5F9]'
                      : 'text-[#94A3B8] hover:bg-white/[0.04] hover:text-[#F1F5F9]'
                  }`}
                >
                  {t[item.id]}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                setPreOrderOpen(true);
              }}
              className={`mt-2 rounded-[3px] border border-white/25 px-3 py-2 text-center text-xs text-[#F1F5F9] sm:hidden ${
                isThai ? 'leading-relaxed tracking-normal' : 'tracking-[0.04em]'
              }`}
            >
              {t.preOrder}
            </button>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
