import {ABOUT_CONTENT} from '../data/siteContent';
import {BotanicalMark} from './BotanicalMark';

export function AboutSection() {
  return (
    <section
      id="sobre-mi"
      className="bg-rose-50/75 border-b border-hairline scroll-mt-20"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left column: Heading + factual credentials ledger */}
          <div className="lg:col-span-4 space-y-8">
            <div>
              <div className="flex items-center gap-2.5 mb-3">
                <BotanicalMark className="w-5 h-5 text-forest-700" />
                <span className="text-[12px] font-medium text-rose-700 tracking-wide">
                  Quién te asesora
                </span>
              </div>
              <h2
                className="font-display font-semibold text-forest-900 tracking-[-0.015em] leading-[1.1]"
                style={{fontSize: 'clamp(2rem, 3.2vw, 2.75rem)'}}
              >
                {ABOUT_CONTENT.heading}
              </h2>
            </div>

            <dl className="divide-y divide-rose-200/80 border-t border-b border-rose-200/80">
              {ABOUT_CONTENT.ledger.map((row) => (
                <div key={row.label} className="py-3.5 flex flex-col gap-0.5">
                  <dt className="text-[12px] text-rose-700 font-medium">{row.label}</dt>
                  <dd className="text-[14px] text-forest-900 font-medium">
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Right column: Full biography + hairline editorial quote */}
          <div className="lg:col-span-8 lg:pt-2">
            <div className="space-y-6 text-[16px] sm:text-[17px] leading-[1.8] text-ink max-w-[66ch]">
              {ABOUT_CONTENT.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <blockquote className="mt-10 py-7 border-t border-b border-rose-300/75 max-w-[64ch]">
              <p className="font-display italic text-[23px] sm:text-[26px] leading-[1.42] text-forest-900">
                “{ABOUT_CONTENT.quote}”
              </p>
              <footer className="mt-3 text-[13px] text-rose-700 font-medium">
                María José Álvarez · Contadora Auditora
              </footer>
            </blockquote>
          </div>
        </div>
      </div>
    </section>
  );
}
