'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { FiArrowRight, FiChevronDown, FiMenu, FiX } from 'react-icons/fi';
import { HeaderData, NavLink } from '@/types/templates.types';

interface HeaderProps {
  data?: HeaderData;
}

export function Header({ data }: HeaderProps) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const navRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        setOpenDropdown(null);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onClickOutside);
    };
  }, []);

  if (!data) return null;

  const isLinkActive = (link: NavLink) => {
    if (link.href === '/') return pathname === '/';
    if (pathname === link.href || pathname.startsWith(`${link.href}/`)) return true;
    return link.children?.some(
      (child) => pathname === child.href || pathname.startsWith(`${child.href}/`)
    ) ?? false;
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 w-full bg-[var(--color-primary-deep)] border-b border-white/15 transition-shadow duration-300 ${
          scrolled ? 'shadow-xl' : 'shadow-md'
        }`}
      >
        <div className="max-w-[1280px] mx-auto px-4 lg:px-8 h-24 lg:h-28 flex items-center justify-between gap-4">
          <Link href="/" className="shrink-0 flex items-center" aria-label={data.logoAlt}>
            <Image
              src={data.logo}
              alt={data.logoAlt}
              width={380}
              height={96}
              priority
              unoptimized
              className="h-16 sm:h-20 lg:h-[94px] w-auto object-contain"
            />
          </Link>

          <nav ref={navRef} aria-label={data.logoAlt} className="hidden xl:flex items-center gap-1">
            {data.navLinks.map((link) => {
              const active = isLinkActive(link);
              const hasChildren = Boolean(link.children && link.children.length > 0);
              const isOpen = openDropdown === link.id;

              if (!hasChildren) {
                return (
                  <Link
                    key={link.id}
                    href={link.href}
                    className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
                      active
                        ? 'text-[var(--color-accent)] bg-white/10'
                        : 'text-white/90 hover:text-white hover:bg-white/10'
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              }

              return (
                <div
                  key={link.id}
                  className="relative"
                  onMouseEnter={() => setOpenDropdown(link.id)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <button
                    type="button"
                    onClick={() => setOpenDropdown(isOpen ? null : link.id)}
                    aria-expanded={isOpen}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap cursor-pointer ${
                      active
                        ? 'text-[var(--color-accent)] bg-white/10'
                        : 'text-white/90 hover:text-white hover:bg-white/10'
                    }`}
                  >
                    <span>{link.label}</span>
                    <FiChevronDown
                      className={`w-3.5 h-3.5 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="absolute left-0 top-full pt-2 w-60 z-50">
                      <div className="rounded-xl bg-[var(--color-primary-deep)] border border-white/15 shadow-2xl py-2">
                        {link.children?.map((child) => {
                          const childActive =
                            pathname === child.href || pathname.startsWith(`${child.href}/`);
                          return (
                            <Link
                              key={child.id}
                              href={child.href}
                              onClick={() => setOpenDropdown(null)}
                              className={`block px-4 py-2 text-sm transition-colors ${
                                childActive
                                  ? 'text-[var(--color-accent)] bg-white/10 font-semibold'
                                  : 'text-white/85 hover:text-white hover:bg-white/10'
                              }`}
                            >
                              {child.label}
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href={data.ctaHref}
              className="hidden sm:inline-flex items-center gap-2 whitespace-nowrap rounded-lg bg-[var(--color-accent)] hover:opacity-90 px-5 py-2.5 text-sm font-semibold text-white shadow-md transition-all"
            >
              <span>{data.ctaLabel}</span>
              <FiArrowRight className="w-4 h-4" />
            </Link>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label={data.openMenuLabel}
              className="xl:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              <FiMenu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div className="fixed inset-0 z-[60] flex justify-end">
          <div
            className="fixed inset-0 bg-black/70 backdrop-blur-sm"
            onClick={() => setMenuOpen(false)}
            aria-hidden="true"
          />
          <nav
            aria-label={data.logoAlt}
            className="relative z-10 w-full max-w-xs h-full bg-[var(--color-primary-deep)] border-l border-white/15 p-6 flex flex-col justify-between shadow-2xl overflow-y-auto"
          >
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-white/10">
                <Image
                  src={data.logo}
                  alt={data.logoAlt}
                  width={220}
                  height={52}
                  unoptimized
                  className="h-11 w-auto object-contain"
                />
                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  aria-label={data.closeMenuLabel}
                  className="w-9 h-9 rounded-full bg-white/10 hover:bg-[var(--color-primary)] text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <FiX className="w-5 h-5" />
                </button>
              </div>

              <ul className="mt-6 space-y-1.5">
                {data.navLinks.map((link) => {
                  const active = isLinkActive(link);
                  const hasChildren = Boolean(link.children && link.children.length > 0);
                  const expanded = mobileExpanded === link.id;

                  if (!hasChildren) {
                    return (
                      <li key={link.id}>
                        <Link
                          href={link.href}
                          onClick={() => setMenuOpen(false)}
                          className={`block rounded-lg px-4 py-2.5 text-base font-medium transition-colors ${
                            active
                              ? 'bg-[var(--color-primary)] text-white'
                              : 'text-white/90 hover:text-white hover:bg-white/10'
                          }`}
                        >
                          {link.label}
                        </Link>
                      </li>
                    );
                  }

                  return (
                    <li key={link.id}>
                      <button
                        type="button"
                        onClick={() => setMobileExpanded(expanded ? null : link.id)}
                        aria-expanded={expanded}
                        className={`w-full flex items-center justify-between rounded-lg px-4 py-2.5 text-base font-medium transition-colors cursor-pointer ${
                          active
                            ? 'bg-[var(--color-primary)] text-white'
                            : 'text-white/90 hover:text-white hover:bg-white/10'
                        }`}
                      >
                        <span>{link.label}</span>
                        <FiChevronDown
                          className={`w-4 h-4 transition-transform duration-200 ${
                            expanded ? 'rotate-180' : ''
                          }`}
                        />
                      </button>

                      {expanded && (
                        <ul className="mt-1 ml-3 pl-3 border-l border-white/15 space-y-1">
                          {link.children?.map((child) => (
                            <li key={child.id}>
                              <Link
                                href={child.href}
                                onClick={() => setMenuOpen(false)}
                                className="block rounded-md px-3 py-1.5 text-sm text-white/80 hover:text-white hover:bg-white/10 transition-colors"
                              >
                                {child.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>

            <Link
              href={data.ctaHref}
              onClick={() => setMenuOpen(false)}
              className="mt-6 w-full inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[var(--color-accent)] hover:opacity-90 px-6 py-3 text-sm font-semibold text-white shadow-lg transition-all"
            >
              <span>{data.ctaLabel}</span>
              <FiArrowRight className="w-4 h-4" />
            </Link>
          </nav>
        </div>
      )}
    </>
  );
}
