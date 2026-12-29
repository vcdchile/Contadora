import {useState} from 'react';
import {ArrowUpRight, Check} from 'lucide-react';
import {
  SERVICE_GROUPS,
  type ServiceGroup,
  buildWhatsAppUrl,
} from '../data/siteContent';

type FilterId = 'all' | ServiceGroup['id'];

const FILTER_OPTIONS: Array<{id: FilterId; label: string}> = [
  {id: 'all', label: 'Todos los servicios'},
  ...SERVICE_GROUPS.map((group) => ({
    id: group.id,
    label: group.shortLabel,
  })),
];

const DESKTOP_SPAN: Record<ServiceGroup['id'], string> = {
  contabilidad: 'lg:col-span-7',
  transporte: 'lg:col-span-5',
  rrhh: 'lg:col-span-6',
  formalizacion: 'lg:col-span-6',
};

export function ServicesSection() {
  const [activeFilter, setActiveFilter] = useState<FilterId>('all');

  const visibleGroups =
    activeFilter === 'all'
      ? SERVICE_GROUPS
      : SERVICE_GROUPS.filter((group) => group.id === activeFilter);

  return (
    <section
      id="servicios"
      className="bg-rose-50/45 border-b border-hairline scroll-mt-20"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <div className="max-w-xl">
            <p className="text-[12px] font-medium text-rose-700 tracking-wide mb-3">
              Áreas de asesoría
            </p>
            <h2
              className="font-display font-semibold text-forest-900 tracking-[-0.015em] leading-[1.1] text-balance mb-3"
              style={{fontSize: 'clamp(2rem, 3.2vw, 2.75rem)'}}
            >
              Nuestros servicios
            </h2>
            <p className="text-[15.5px] leading-[1.68] text-ink-muted">
              Soluciones contables, tributarias y laborales diseñadas para emprendedores,
              profesionales, empresas de transporte y pymes en todo Chile.
            </p>
          </div>

          {/* Interactive filter segmented control */}
          <div
            role="tablist"
            aria-label="Filtrar áreas de servicio"
            className="flex flex-wrap items-center gap-1 p-1 rounded-xl bg-white border border-hairline self-start lg:self-auto"
          >
            {FILTER_OPTIONS.map((option) => {
              const isSelected = activeFilter === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveFilter(option.id)}
                  className={`px-3.5 py-2 text-[13px] font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-800 ${
                    isSelected
                      ? 'bg-forest-800 text-white'
                      : 'text-ink-muted hover:text-forest-900 hover:bg-rose-50'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {visibleGroups.map((group) => {
            const isDark = Boolean(group.featuredDark);
            const colSpan =
              activeFilter === 'all' ? DESKTOP_SPAN[group.id] : 'lg:col-span-12';

            return (
              <article
                key={group.id}
                className={`${colSpan} rounded-2xl p-8 sm:p-9 flex flex-col justify-between transition-colors ${
                  isDark
                    ? 'bg-forest-800 text-rose-50'
                    : 'bg-surface border border-hairline text-ink'
                }`}
              >
                <div>
                  <div
                    className={`flex items-baseline justify-between gap-4 pb-5 mb-6 border-b ${
                      isDark ? 'border-forest-700' : 'border-hairline'
                    }`}
                  >
                    <h3
                      className={`font-display text-[26px] sm:text-[29px] font-semibold leading-[1.15] ${
                        isDark ? 'text-white' : 'text-forest-900'
                      }`}
                    >
                      {group.index}. {group.title}
                    </h3>
                  </div>

                  <p
                    className={`text-[14.5px] leading-[1.68] mb-6 max-w-[58ch] ${
                      isDark ? 'text-rose-100/85' : 'text-ink-muted'
                    }`}
                  >
                    {group.description}
                  </p>

                  <ul
                    className={`grid grid-cols-1 ${
                      group.items.length >= 6 &&
                      (group.id === 'contabilidad' || activeFilter !== 'all')
                        ? 'sm:grid-cols-2 sm:gap-x-8'
                        : ''
                    } gap-y-3`}
                  >
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-[14.5px] leading-[1.55]"
                      >
                        <Check
                          className={`w-4 h-4 mt-1 shrink-0 ${
                            isDark ? 'text-rose-300' : 'text-forest-700'
                          }`}
                          strokeWidth={2}
                        />
                        <span className={isDark ? 'text-white/95' : 'text-ink'}>
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div
                  className={`mt-8 pt-5 border-t flex items-center justify-between gap-4 ${
                    isDark ? 'border-forest-700' : 'border-hairline'
                  }`}
                >
                  <span
                    className={`text-[12px] ${
                      isDark ? 'text-rose-200/80' : 'text-ink-subtle'
                    }`}
                  >
                    {group.items.length} prestaciones incluidas
                  </span>

                  <a
                    href={buildWhatsAppUrl(group.whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-1.5 text-[13.5px] font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 rounded ${
                      isDark
                        ? 'text-rose-200 hover:text-white focus-visible:ring-rose-300'
                        : 'text-forest-800 hover:text-rose-700 focus-visible:ring-forest-800'
                    }`}
                  >
                    <span>Consultar por WhatsApp</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
