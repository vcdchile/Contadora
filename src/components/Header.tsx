import {useState} from 'react';
import {Menu, X} from 'lucide-react';
import {BRAND, NAV_LINKS, buildWhatsAppUrl} from '../data/siteContent';
import {LogoEmblem} from './LogoEmblem';

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 bg-canvas/95 backdrop-blur-md border-b border-hairline">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 h-[68px] flex items-center justify-between gap-8">
        {/* Zone 1: Brand mark & single-line wordmark */}
        <a
          href="#inicio"
          className="inline-flex items-center gap-3 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-700 rounded-full pr-1"
        >
          <LogoEmblem sizeClass="w-10 h-10" ringClass="ring-1 ring-rose-300" />
          <span className="font-display text-[22px] font-semibold tracking-tight text-forest-900 leading-none">
            {BRAND.shortName}
          </span>
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label="Navegación principal"
          className="hidden md:flex items-center gap-8 text-[14px] font-medium text-ink-muted"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 whitespace-nowrap shrink-0 hover:text-forest-900 transition-colors after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1px] after:w-0 after:bg-rose-500 hover:after:w-full after:transition-all after:duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-700 rounded"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Primary action */}
        <div className="hidden md:flex items-center shrink-0">
          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2.5 rounded-full bg-forest-800 text-white text-[13px] font-medium hover:bg-forest-900 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-forest-800"
          >
            Agendar asesoría
          </a>
        </div>

        {/* Mobile menu trigger */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'}
          className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-full text-forest-900 hover:bg-rose-100 transition-colors shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-800"
        >
          {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile navigation panel */}
      {menuOpen ? (
        <nav
          aria-label="Navegación móvil"
          className="md:hidden border-t border-hairline bg-canvas px-4 sm:px-6 py-4"
        >
          <div className="flex flex-col divide-y divide-hairline">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="py-3.5 text-[15px] font-medium text-forest-900 hover:text-rose-700 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>
          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMenuOpen(false)}
            className="mt-4 w-full inline-flex items-center justify-center px-5 py-3 rounded-full bg-forest-800 text-white text-[14px] font-medium hover:bg-forest-900 transition-colors"
          >
            Agendar asesoría por WhatsApp
          </a>
        </nav>
      ) : null}
    </header>
  );
}
