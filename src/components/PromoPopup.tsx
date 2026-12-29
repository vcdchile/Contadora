import {useEffect, useState} from 'react';
import {ArrowUpRight, X} from 'lucide-react';
import {BRAND, buildWhatsAppUrl} from '../data/siteContent';
import {LogoEmblem} from './LogoEmblem';

const STORAGE_KEY = 'mj_delivery_promo_last_shown';
const TWELVE_HOURS_MS = 12 * 60 * 60 * 1000;

interface DeliveryApp {
  name: string;
  logoSrc: string;
  maxHeightClass: string;
  accentColor: string;
}

const DELIVERY_APPS: DeliveryApp[] = [
  {
    name: 'PedidosYa',
    logoSrc: './assets/delivery/pedidosya.svg',
    maxHeightClass: 'max-h-[26px]',
    accentColor: '#fa0050',
  },
  {
    name: 'Uber Eats',
    logoSrc: './assets/delivery/ubereats.svg',
    maxHeightClass: 'max-h-[21px]',
    accentColor: '#06c167',
  },
  {
    name: 'Rappi',
    logoSrc: './assets/delivery/rappi.svg',
    maxHeightClass: 'max-h-[30px]',
    accentColor: '#ff441f',
  },
];

function shouldShowPromo(): boolean {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return true;
    }
    const lastShown = Number(raw);
    if (!Number.isFinite(lastShown) || lastShown <= 0) {
      return true;
    }
    return Date.now() - lastShown >= TWELVE_HOURS_MS;
  } catch {
    return true;
  }
}

function recordPromoShown(): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, String(Date.now()));
  } catch {
    // Ignore storage quota or privacy-mode errors
  }
}

export function PromoPopup() {
  const [open, setOpen] = useState(false);
  const [failedLogos, setFailedLogos] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!shouldShowPromo()) {
      return;
    }
    const timer = window.setTimeout(() => {
      setOpen(true);
      recordPromoShown();
    }, 180);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!open) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  if (!open) {
    return null;
  }

  const promoWhatsAppUrl = buildWhatsAppUrl(
    'Hola María José, vi el aviso de PRECIO ESPECIAL para inicio de actividades y activación en PedidosYa, Uber Eats y Rappi. ¿Me podrías dar más información?',
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="promo-popup-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
    >
      {/* Backdrop */}
      <div
        onClick={() => setOpen(false)}
        aria-hidden="true"
        className="absolute inset-0 bg-forest-950/65 backdrop-blur-[3px] animate-promo-fade"
      />

      {/* Modal card */}
      <div className="relative z-10 w-full max-w-[560px] rounded-[24px] overflow-hidden bg-canvas border border-rose-200 shadow-[0_28px_64px_-16px_rgba(27,42,33,0.48)] animate-promo-pop">
        {/* Top brand band */}
        <div className="bg-forest-900 text-rose-50 px-6 sm:px-8 py-5 flex items-center justify-between gap-4 border-b border-forest-800">
          <div className="flex items-center gap-3 min-w-0">
            <LogoEmblem sizeClass="w-10 h-10" ringClass="ring-1 ring-rose-300/70" />
            <div className="min-w-0">
              <p className="font-display text-[20px] font-semibold text-white leading-none truncate">
                {BRAND.fullName}
              </p>
              <p className="text-[12px] text-rose-200/90 mt-1 truncate">
                Asesoría contable y tributaria online
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Cerrar aviso promocional"
            className="w-10 h-10 rounded-full inline-flex items-center justify-center text-rose-100 hover:text-white hover:bg-forest-800 transition-colors cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-300"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Highlight strip */}
        <div className="bg-rose-100 border-b border-rose-200 px-6 sm:px-8 py-2.5 flex items-center justify-center gap-2 text-center">
          <span className="text-[13px] font-bold tracking-[0.14em] text-forest-900">
            PRECIO ESPECIAL
          </span>
          <span aria-hidden="true" className="text-rose-600">
            ·
          </span>
          <span className="text-[12.5px] font-medium text-rose-700">
            Emprendedores y locales de comida
          </span>
        </div>

        {/* Body */}
        <div className="px-6 sm:px-8 py-7 sm:py-8 text-center">
          <h2
            id="promo-popup-title"
            className="font-display font-semibold text-forest-900 text-[30px] sm:text-[34px] leading-[1.1] tracking-[-0.015em] text-balance mb-3"
          >
            Inicio de actividades y activación en aplicaciones de delivery
          </h2>

          <p className="text-[15px] leading-[1.65] text-ink-muted max-w-[44ch] mx-auto mb-7">
            Te ayudamos a formalizar tu negocio ante el SII y activar tu cuenta con todo al
            día para vender en las principales plataformas:
          </p>

          {/* Delivery app logos */}
          <div className="grid grid-cols-3 gap-3 mb-7">
            {DELIVERY_APPS.map((app) => (
              <div
                key={app.name}
                className="bg-white border border-hairline rounded-xl h-[74px] px-3 flex items-center justify-center shadow-[0_2px_10px_-4px_rgba(35,55,43,0.08)]"
                title={app.name}
              >
                {failedLogos[app.name] ? (
                  <span
                    className="text-[14px] font-bold tracking-tight"
                    style={{color: app.accentColor}}
                  >
                    {app.name}
                  </span>
                ) : (
                  <img
                    src={app.logoSrc}
                    alt={`Logo de ${app.name}`}
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFailedLogos((prev) => ({...prev, [app.name]: true}))
                    }
                    className={`${app.maxHeightClass} w-auto max-w-full object-contain select-none`}
                  />
                )}
              </div>
            ))}
          </div>

          {/* Actions */}
          <div className="flex flex-col items-center gap-3">
            <a
              href={promoWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-forest-800 text-white text-[14.5px] font-medium hover:bg-forest-900 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-forest-800"
            >
              <span>Consultar precio especial por WhatsApp</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>

            <button
              type="button"
              onClick={() => setOpen(false)}
              className="py-1.5 text-[13px] font-medium text-ink-subtle hover:text-forest-900 transition-colors cursor-pointer"
            >
              Continuar viendo el sitio
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
