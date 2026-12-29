import {PURPOSE_CONTENT} from '../data/siteContent';
import {BotanicalMark} from './BotanicalMark';

export function PurposeSection() {
  return (
    <section
      id="proposito"
      className="bg-canvas border-b border-hairline scroll-mt-20"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
        <div className="max-w-2xl mb-14">
          <p className="text-[12px] font-medium text-rose-700 tracking-wide mb-3">
            Nuestro propósito
          </p>
          <h2
            className="font-display font-semibold text-forest-900 tracking-[-0.015em] leading-[1.12] text-balance"
            style={{fontSize: 'clamp(2rem, 3.2vw, 2.75rem)'}}
          >
            Cercanía, orden y visión estratégica para tu negocio
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-stretch">
          {/* Misión */}
          <article className="bg-surface border border-hairline rounded-2xl p-8 sm:p-10 lg:p-12 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-4 pb-6 mb-7 border-b border-hairline">
                <h3 className="font-display text-[32px] font-semibold text-forest-900 leading-none">
                  {PURPOSE_CONTENT.mission.index}. {PURPOSE_CONTENT.mission.title}
                </h3>
                <BotanicalMark className="w-6 h-6 text-rose-500 shrink-0" />
              </div>

              <div className="space-y-5 text-[15.5px] sm:text-[16px] leading-[1.78] text-ink-muted">
                {PURPOSE_CONTENT.mission.paragraphs.map((text, idx) => (
                  <p key={idx}>{text}</p>
                ))}
              </div>
            </div>
          </article>

          {/* Visión */}
          <article className="bg-forest-900 text-rose-50 rounded-2xl p-8 sm:p-10 lg:p-12 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-4 pb-6 mb-7 border-b border-forest-700">
                <h3 className="font-display text-[32px] font-semibold text-white leading-none">
                  {PURPOSE_CONTENT.vision.index}. {PURPOSE_CONTENT.vision.title}
                </h3>
                <BotanicalMark className="w-6 h-6 text-rose-300 shrink-0" />
              </div>

              <div className="space-y-5 text-[15.5px] sm:text-[16px] leading-[1.78] text-rose-50/90">
                {PURPOSE_CONTENT.vision.paragraphs.map((text, idx) => (
                  <p key={idx}>{text}</p>
                ))}
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
