import {BRAND, NAV_LINKS, buildWhatsAppUrl} from '../data/siteContent';
import {LogoEmblem} from './LogoEmblem';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-forest-900 text-rose-50">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pb-10 border-b border-forest-800">
          <a href="#inicio" className="inline-flex items-center gap-3.5 shrink-0">
            <LogoEmblem sizeClass="w-12 h-12" ringClass="ring-1 ring-rose-300/60" />
            <div>
              <p className="font-display text-[22px] font-semibold text-white leading-tight">
                {BRAND.fullName}
              </p>
              <p className="text-[12.5px] text-rose-200/85">
                {BRAND.owner} · Contadora Auditora
              </p>
            </div>
          </a>

          <nav
            aria-label="Enlaces del pie de página"
            className="flex flex-wrap items-center gap-x-7 gap-y-3 text-[13.5px] text-rose-100/85"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hover:text-white transition-colors whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono tabular-nums text-rose-200 hover:text-white transition-colors whitespace-nowrap"
            >
              {BRAND.whatsappDisplay}
            </a>
          </nav>
        </div>

        <div className="pt-7 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-[12px] text-rose-200/75">
          <p>
            © {year} {BRAND.owner} — Asesoría contable, tributaria y laboral 100% online
            en Chile.
          </p>
          <p>
            Índices financieros vía{' '}
            <a
              href="https://mindicador.cl"
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-2 hover:text-white transition-colors"
            >
              mindicador.cl
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
