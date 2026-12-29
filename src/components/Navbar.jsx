import { useEffect, useState } from 'react';
import { Menu, X, ExternalLink } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { BrandLogo } from './BrandLogo';

export function Navbar() {
  const [activeId, setActiveId] = useState('home');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = siteConfig.navLinks.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.25, 0.5] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 w-full transition-all duration-200 ${
        scrolled
          ? 'bg-white border-b border-[#102D46]/10 shadow-sm'
          : 'bg-white/95 border-b border-[#102D46]/5'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 sm:gap-6 px-3 sm:px-6 lg:px-8 h-16">
        {/* Official Brand Logo */}
        <a
          href="#home"
          className="flex min-w-0 items-center group focus:outline-none"
          aria-label="PERISTAL by CuraSense Medical Home"
        >
          <BrandLogo />
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden xl:flex items-center gap-1" aria-label="Primary Navigation">
          {siteConfig.navLinks.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`whitespace-nowrap rounded-lg px-2.5 py-1.5 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-[#147D83]/10 text-[#147D83]'
                    : 'text-slate-600 hover:text-[#102D46] hover:bg-slate-100/70'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Desktop Simulation Quick Action */}
        <div className="hidden xl:flex shrink-0 items-center gap-3">
          <a
            href={siteConfig.simulationUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex whitespace-nowrap items-center gap-1.5 rounded-lg bg-[#0F2942] px-3.5 py-2 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-[#0F7B78]"
          >
            Live Simulation
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Mobile / Tablet Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="xl:hidden shrink-0 inline-flex items-center justify-center rounded-lg p-2 text-[#102D46] hover:bg-slate-100 border border-[#102D46]/10"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile / Tablet Navigation Drawer */}
      {mobileOpen && (
        <div className="xl:hidden max-h-[calc(100vh-4rem)] overflow-y-auto border-t border-[#102D46]/10 bg-white px-4 py-4 shadow-lg">
          <nav className="flex flex-col gap-1" aria-label="Mobile Navigation">
            {siteConfig.navLinks.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={handleLinkClick}
                  className={`rounded-lg px-3 py-2 text-sm font-medium ${
                    isActive
                      ? 'bg-[#147D83]/10 text-[#147D83]'
                      : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <a
              href={siteConfig.simulationUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleLinkClick}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-lg bg-[#102D46] px-4 py-2.5 text-sm font-semibold text-white"
            >
              Explore Live Simulation
              <ExternalLink className="h-4 w-4" />
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
