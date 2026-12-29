import {ArrowDownRight, ArrowUpRight} from 'lucide-react';
import {BRAND, HERO_CONTENT, buildWhatsAppUrl} from '../data/siteContent';
import {BotanicalMark} from './BotanicalMark';
import {LogoEmblem} from './LogoEmblem';

export function HeroSection() {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-canvas border-b border-hairline"
    >
      {/* Subtle ambient blush warmth derived from logo ring */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-[-10%] w-[540px] h-[540px] rounded-full bg-rose-100/70 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-[-8%] w-[380px] h-[380px] rounded-full bg-forest-100/55 blur-3xl"
      />

      <div className="relative max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Editorial copy column */}
          <div className="lg:col-span-7 flex flex-col items-start">
            <p className="text-[13px] font-medium text-rose-700 tracking-wide mb-5">
              {HERO_CONTENT.kicker}
            </p>

            <h1
              className="font-display font-semibold text-forest-900 tracking-[-0.02em] leading-[1.06] text-balance max-w-[14ch] mb-6"
              style={{fontSize: 'clamp(2.75rem, 5vw, 4.35rem)'}}
            >
              {HERO_CONTENT.title}
            </h1>

            <p className="text-[17px] sm:text-[18px] leading-[1.68] text-ink-muted max-w-[50ch] mb-9">
              {HERO_CONTENT.subtitle}
            </p>

            <div className="flex flex-wrap items-center gap-5 mb-12">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-forest-800 text-white text-[14px] font-medium hover:bg-forest-900 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-forest-800"
              >
                <span>Conversemos por WhatsApp</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>

              <a
                href="#servicios"
                className="inline-flex items-center gap-1.5 py-2 text-[14px] font-medium text-forest-900 border-b border-rose-300 hover:border-forest-800 transition-colors whitespace-nowrap shrink-0"
              >
                <span>Explorar servicios</span>
                <ArrowDownRight className="w-4 h-4 text-rose-600" />
              </a>
            </div>

            <dl className="w-full max-w-[540px] pt-7 border-t border-hairline grid grid-cols-3 gap-6">
              {HERO_CONTENT.facts.map((fact) => (
                <div key={fact.label}>
                  <dt className="text-[12px] text-ink-subtle mb-1">{fact.label}</dt>
                  <dd className="font-display text-[20px] sm:text-[22px] font-semibold text-forest-900 leading-tight">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Architectural brand emblem showcase */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="w-full max-w-[400px] rounded-t-[180px] rounded-b-[24px] bg-rose-50 border border-rose-200 px-8 pt-10 pb-9 flex flex-col items-center text-center relative">
              <BotanicalMark className="w-7 h-7 text-forest-700/70 absolute top-7 right-7" />

              <div className="p-2.5 rounded-full border border-rose-300/80 bg-white mb-7">
                <LogoEmblem
                  sizeClass="w-52 h-52 sm:w-60 sm:h-60"
                  ringClass="ring-1 ring-rose-200/70"
                  alt="MJ Tu Contadora Online — María José Álvarez"
                />
              </div>

              <div className="space-y-1.5">
                <p className="font-display text-[24px] font-semibold text-forest-900 leading-tight">
                  {BRAND.owner}
                </p>
                <p className="text-[13px] text-rose-700 font-medium">
                  Contadora Auditora
                </p>
                <p className="text-[12px] text-ink-subtle pt-1 font-mono tabular-nums">
                  {BRAND.whatsappDisplay}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
