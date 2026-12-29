import {useMemo, useState} from 'react';
import {ArrowLeftRight, ChevronDown, ChevronUp, RefreshCw} from 'lucide-react';
import {
  formatCLP,
  formatDecimal,
  useChileIndicators,
} from '../hooks/useChileIndicators';

export function IndicatorsBar() {
  const {indicators, updatedAt, loading, error, refresh} = useChileIndicators();
  const [expanded, setExpanded] = useState(false);
  const [selectedCode, setSelectedCode] = useState<string>('uf');
  const [direction, setDirection] = useState<'toClp' | 'fromClp'>('toClp');
  const [amountInput, setAmountInput] = useState<string>('1');

  const convertible = useMemo(
    () => indicators.filter((item) => item.convertible),
    [indicators],
  );

  const activeCurrency = useMemo(
    () => convertible.find((item) => item.code === selectedCode) ?? convertible[0],
    [convertible, selectedCode],
  );

  const parsedAmount = useMemo(() => {
    const normalized = amountInput.replace(/\./g, '').replace(',', '.').trim();
    const n = Number(normalized);
    return Number.isFinite(n) && n >= 0 ? n : 0;
  }, [amountInput]);

  const conversionResult = useMemo(() => {
    if (!activeCurrency || activeCurrency.rawValue <= 0) {
      return '—';
    }
    if (direction === 'toClp') {
      return formatCLP(parsedAmount * activeCurrency.rawValue);
    }
    return `${formatDecimal(parsedAmount / activeCurrency.rawValue, 4)} ${activeCurrency.label}`;
  }, [activeCurrency, direction, parsedAmount]);

  const handleIndicatorClick = (code: string, isConvertible: boolean) => {
    if (isConvertible) {
      setSelectedCode(code);
    }
    setExpanded(true);
  };

  return (
    <section
      aria-label="Índices financieros actualizados de Chile"
      className="bg-forest-900 text-rose-50 border-b border-forest-800"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3 min-h-[42px] py-1.5">
          <div className="hidden sm:flex items-center gap-2 shrink-0 pr-3 border-r border-forest-700/80 text-[11px] font-medium tracking-wide text-rose-200 whitespace-nowrap">
            <span>Índices de Chile</span>
            {updatedAt ? (
              <>
                <span aria-hidden="true" className="text-forest-600">
                  ·
                </span>
                <span className="font-mono text-rose-100/85 tabular-nums">{updatedAt}</span>
              </>
            ) : null}
          </div>

          <div className="flex-1 min-w-0 overflow-x-auto no-scrollbar">
            {loading ? (
              <div className="flex items-center gap-5 text-[12px] text-rose-100/75 whitespace-nowrap">
                <span>Cargando indicadores financieros de Chile…</span>
              </div>
            ) : error ? (
              <div className="flex items-center gap-3 text-[12px] text-rose-200 whitespace-nowrap">
                <span>{error}</span>
                <button
                  type="button"
                  onClick={() => void refresh()}
                  className="inline-flex items-center gap-1 underline underline-offset-2 text-white hover:text-rose-200 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <RefreshCw className="w-3 h-3" />
                  <span>Reintentar</span>
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-5 whitespace-nowrap">
                {indicators.map((item) => (
                  <button
                    key={item.code}
                    type="button"
                    onClick={() => handleIndicatorClick(item.code, item.convertible)}
                    className="inline-flex items-baseline gap-1.5 text-[12px] hover:text-white transition-colors cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-rose-300 rounded px-0.5"
                    title={`${item.fullName}${item.formattedDate ? ` (${item.formattedDate})` : ''}`}
                  >
                    <span className="text-rose-200/90 font-medium">{item.label}</span>
                    <span className="font-mono tabular-nums text-white font-medium">
                      {item.formattedValue}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="flex items-center gap-2 shrink-0 pl-2 border-l border-forest-700/80">
            <button
              type="button"
              onClick={() => void refresh()}
              aria-label="Actualizar índices financieros"
              className="p-1.5 text-rose-200 hover:text-white transition-colors rounded cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-rose-300"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
            </button>
            <button
              type="button"
              onClick={() => setExpanded((prev) => !prev)}
              aria-expanded={expanded}
              className="inline-flex items-center gap-1 text-[12px] font-medium text-rose-100 hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer py-1 px-1.5 rounded focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-rose-300"
            >
              <span className="hidden md:inline">Detalle y conversor</span>
              <span className="md:hidden">Ver todo</span>
              {expanded ? (
                <ChevronUp className="w-3.5 h-3.5" />
              ) : (
                <ChevronDown className="w-3.5 h-3.5" />
              )}
            </button>
          </div>
        </div>
      </div>

      {expanded ? (
        <div className="border-t border-forest-800 bg-forest-950/95">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-6">
            {error ? (
              <div className="flex flex-wrap items-center justify-between gap-4 py-2 text-sm text-rose-100">
                <span>{error}</span>
                <button
                  type="button"
                  onClick={() => void refresh()}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-md border border-rose-300/40 text-xs font-medium text-white hover:bg-forest-800 transition-colors cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Intentar nuevamente</span>
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-8">
                  <div className="flex items-baseline justify-between gap-4 mb-4">
                    <h2 className="font-display text-xl text-white font-medium">
                      Indicadores económicos de Chile
                    </h2>
                    <span className="text-[12px] text-rose-200/80 whitespace-nowrap">
                      Fuente: mindicador.cl (datos Banco Central)
                    </span>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-x-6 gap-y-4">
                    {indicators.map((item) => (
                      <div
                        key={item.code}
                        className="border-t border-forest-800 pt-2.5 flex flex-col gap-0.5"
                      >
                        <span className="text-[11px] text-rose-200/85 truncate" title={item.fullName}>
                          {item.label}
                        </span>
                        <span className="font-mono tabular-nums text-[15px] font-medium text-white">
                          {item.formattedValue}
                        </span>
                        <span className="text-[11px] text-rose-100/55 truncate">
                          {item.formattedDate || item.unit}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-4 lg:border-l lg:border-forest-800 lg:pl-8">
                  <h3 className="font-display text-xl text-white font-medium mb-1">
                    Conversor rápido
                  </h3>
                  <p className="text-[12px] text-rose-100/75 mb-4">
                    Calcula equivalencias en pesos chilenos con el valor del día.
                  </p>

                  {activeCurrency ? (
                    <div className="space-y-3">
                      <div className="flex flex-wrap gap-1.5" role="group" aria-label="Unidad">
                        {convertible.map((item) => (
                          <button
                            key={item.code}
                            type="button"
                            onClick={() => setSelectedCode(item.code)}
                            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                              activeCurrency.code === item.code
                                ? 'bg-rose-200 text-forest-950'
                                : 'bg-forest-900 text-rose-100 hover:bg-forest-800'
                            }`}
                          >
                            {item.label}
                          </button>
                        ))}
                      </div>

                      <div className="flex items-center gap-2">
                        <label htmlFor="indicator-amount" className="sr-only">
                          Monto a convertir
                        </label>
                        <input
                          id="indicator-amount"
                          type="text"
                          inputMode="decimal"
                          value={amountInput}
                          onChange={(e) => setAmountInput(e.target.value)}
                          placeholder="0"
                          className="w-full px-3 py-2 rounded-md bg-forest-900 border border-forest-700 text-white font-mono tabular-nums text-sm placeholder:text-rose-100/40 focus:outline-none focus:border-rose-300"
                        />
                        <button
                          type="button"
                          onClick={() =>
                            setDirection((prev) => (prev === 'toClp' ? 'fromClp' : 'toClp'))
                          }
                          aria-label="Invertir dirección de conversión"
                          title="Invertir conversión"
                          className="p-2.5 rounded-md border border-forest-700 bg-forest-900 text-rose-100 hover:text-white hover:border-rose-300 transition-colors cursor-pointer shrink-0"
                        >
                          <ArrowLeftRight className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="pt-2 border-t border-forest-800 flex items-baseline justify-between gap-3">
                        <span className="text-[12px] text-rose-200/80">
                          {direction === 'toClp'
                            ? `${parsedAmount} ${activeCurrency.label} en CLP`
                            : `${formatCLP(parsedAmount)} en ${activeCurrency.label}`}
                        </span>
                        <span className="font-mono tabular-nums text-base font-medium text-white">
                          {conversionResult}
                        </span>
                      </div>
                    </div>
                  ) : null}
                </div>
              </div>
            )}
          </div>
        </div>
      ) : null}
    </section>
  );
}
