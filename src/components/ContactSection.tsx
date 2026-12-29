import {type FormEvent, useState} from 'react';
import {ArrowUpRight, Check, Copy, Phone} from 'lucide-react';
import {BRAND, SERVICE_GROUPS, buildWhatsAppUrl} from '../data/siteContent';
import {BotanicalMark} from './BotanicalMark';

interface FormState {
  name: string;
  business: string;
  service: string;
  message: string;
}

const INITIAL_FORM: FormState = {
  name: '',
  business: '',
  service: SERVICE_GROUPS[0].title,
  message: '',
};

export function ContactSection() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [error, setError] = useState<string | null>(null);
  const [preparedUrl, setPreparedUrl] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(BRAND.whatsappDisplay);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedName = form.name.trim();
    const trimmedMessage = form.message.trim();

    if (trimmedName.length < 2) {
      setError('Por favor ingresa tu nombre para personalizar tu mensaje.');
      return;
    }

    if (trimmedMessage.length < 8) {
      setError('Cuéntanos brevemente en qué te podemos ayudar.');
      return;
    }

    setError(null);
    const lines = [
      `Hola María José, soy ${trimmedName}.`,
      form.business.trim() ? `Negocio / Empresa: ${form.business.trim()}` : null,
      `Servicio de interés: ${form.service}`,
      `Consulta: ${trimmedMessage}`,
    ].filter(Boolean);

    setPreparedUrl(buildWhatsAppUrl(lines.join('\n')));
  };

  const handleReset = () => {
    setForm(INITIAL_FORM);
    setPreparedUrl(null);
    setError(null);
  };

  return (
    <section
      id="contacto"
      className="bg-canvas scroll-mt-20"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left column: Direct WhatsApp info */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <div className="flex items-center gap-2.5 mb-3">
                <BotanicalMark className="w-5 h-5 text-forest-700" />
                <span className="text-[12px] font-medium text-rose-700 tracking-wide">
                  Contacto directo
                </span>
              </div>
              <h2
                className="font-display font-semibold text-forest-900 tracking-[-0.015em] leading-[1.1] text-balance mb-4"
                style={{fontSize: 'clamp(2rem, 3.2vw, 2.75rem)'}}
              >
                Conversemos sobre tu negocio
              </h2>
              <p className="text-[15.5px] leading-[1.72] text-ink-muted max-w-[44ch]">
                Agenda una orientación contable, tributaria o laboral 100% online. Cada
                duda es escuchada de forma cercana y personalizada.
              </p>
            </div>

            <div className="border-t border-b border-hairline divide-y divide-hairline">
              <div className="py-5 flex items-center justify-between gap-4">
                <div className="space-y-1">
                  <span className="text-[12px] text-rose-700 font-medium block">
                    WhatsApp
                  </span>
                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 font-mono tabular-nums text-[17px] font-medium text-forest-900 hover:text-rose-700 transition-colors"
                  >
                    <Phone className="w-4 h-4 text-forest-700" />
                    <span>{BRAND.whatsappDisplay}</span>
                  </a>
                </div>

                <button
                  type="button"
                  onClick={() => void handleCopyPhone()}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-hairline text-[12px] font-medium text-forest-900 hover:bg-rose-50 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-forest-700" />
                      <span>Copiado</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-ink-subtle" />
                      <span>Copiar</span>
                    </>
                  )}
                </button>
              </div>

              <div className="py-5 flex flex-col gap-1">
                <span className="text-[12px] text-rose-700 font-medium">
                  Modalidad de atención
                </span>
                <span className="text-[14.5px] text-forest-900 font-medium">
                  100% Online · Cobertura en todo Chile
                </span>
              </div>
            </div>

            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-forest-800 text-white text-[14px] font-medium hover:bg-forest-900 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-forest-800"
            >
              <span>Abrir chat en WhatsApp</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>

          {/* Right column: Minimalist inquiry builder sending via WhatsApp */}
          <div className="lg:col-span-7">
            <div className="bg-surface border border-hairline rounded-2xl p-7 sm:p-10">
              {preparedUrl ? (
                <div className="space-y-6 py-4">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-forest-100 text-forest-800">
                    <Check className="w-6 h-6" />
                  </div>

                  <div className="space-y-2">
                    <h3 className="font-display text-[28px] font-semibold text-forest-900 leading-tight">
                      Tu mensaje está listo para enviarse
                    </h3>
                    <p className="text-[15px] leading-[1.68] text-ink-muted max-w-[52ch]">
                      Haz clic en el botón a continuación para abrir WhatsApp con tu
                      consulta ya redactada y enviarla directamente a María José Álvarez.
                    </p>
                  </div>

                  <dl className="border-t border-b border-hairline divide-y divide-hairline text-[14px]">
                    <div className="py-3 flex justify-between gap-4">
                      <dt className="text-ink-subtle">Nombre</dt>
                      <dd className="text-forest-900 font-medium text-right">{form.name}</dd>
                    </div>
                    {form.business.trim() ? (
                      <div className="py-3 flex justify-between gap-4">
                        <dt className="text-ink-subtle">Negocio</dt>
                        <dd className="text-forest-900 font-medium text-right">
                          {form.business}
                        </dd>
                      </div>
                    ) : null}
                    <div className="py-3 flex justify-between gap-4">
                      <dt className="text-ink-subtle">Servicio</dt>
                      <dd className="text-forest-900 font-medium text-right">
                        {form.service}
                      </dd>
                    </div>
                  </dl>

                  <div className="flex flex-wrap items-center gap-4 pt-1">
                    <a
                      href={preparedUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-forest-800 text-white text-[14px] font-medium hover:bg-forest-900 transition-colors whitespace-nowrap shrink-0"
                    >
                      <span>Enviar por WhatsApp</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="text-[13.5px] font-medium text-ink-muted hover:text-forest-900 underline underline-offset-4 cursor-pointer"
                    >
                      Redactar otra consulta
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="pb-4 border-b border-hairline">
                    <h3 className="font-display text-[26px] font-semibold text-forest-900 leading-tight">
                      Prepara tu consulta
                    </h3>
                    <p className="text-[13.5px] text-ink-muted mt-1">
                      Completa los datos y generaremos tu mensaje listo para WhatsApp.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="contact-name"
                        className="text-[13px] font-medium text-forest-900"
                      >
                        Nombre completo
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm((prev) => ({...prev, name: e.target.value}))}
                        placeholder="Ej. Carolina Soto"
                        className="w-full px-4 py-2.5 rounded-lg border border-hairline bg-canvas text-[14.5px] text-ink placeholder:text-ink-subtle/70 focus:outline-none focus:border-forest-700 focus:ring-1 focus:ring-forest-700"
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="contact-business"
                        className="text-[13px] font-medium text-forest-900"
                      >
                        Empresa o rubro (opcional)
                      </label>
                      <input
                        id="contact-business"
                        type="text"
                        value={form.business}
                        onChange={(e) =>
                          setForm((prev) => ({...prev, business: e.target.value}))
                        }
                        placeholder="Ej. Transporte, pyme, independiente"
                        className="w-full px-4 py-2.5 rounded-lg border border-hairline bg-canvas text-[14.5px] text-ink placeholder:text-ink-subtle/70 focus:outline-none focus:border-forest-700 focus:ring-1 focus:ring-forest-700"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="contact-service"
                      className="text-[13px] font-medium text-forest-900"
                    >
                      Servicio de interés
                    </label>
                    <select
                      id="contact-service"
                      value={form.service}
                      onChange={(e) =>
                        setForm((prev) => ({...prev, service: e.target.value}))
                      }
                      className="w-full px-4 py-2.5 rounded-lg border border-hairline bg-canvas text-[14.5px] text-ink focus:outline-none focus:border-forest-700 focus:ring-1 focus:ring-forest-700"
                    >
                      {SERVICE_GROUPS.map((group) => (
                        <option key={group.id} value={group.title}>
                          {group.title}
                        </option>
                      ))}
                      <option value="Consulta general">Consulta general</option>
                    </select>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="contact-message"
                      className="text-[13px] font-medium text-forest-900"
                    >
                      ¿En qué te podemos ayudar?
                    </label>
                    <textarea
                      id="contact-message"
                      required
                      rows={4}
                      value={form.message}
                      onChange={(e) =>
                        setForm((prev) => ({...prev, message: e.target.value}))
                      }
                      placeholder="Cuéntanos brevemente tu situación o qué trámite necesitas resolver…"
                      className="w-full px-4 py-3 rounded-lg border border-hairline bg-canvas text-[14.5px] text-ink placeholder:text-ink-subtle/70 focus:outline-none focus:border-forest-700 focus:ring-1 focus:ring-forest-700 resize-y"
                    />
                  </div>

                  {error ? (
                    <p role="alert" className="text-[13px] font-medium text-rose-700">
                      {error}
                    </p>
                  ) : null}

                  <button
                    type="submit"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full bg-forest-800 text-white text-[14px] font-medium hover:bg-forest-900 transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-forest-800"
                  >
                    <span>Continuar hacia WhatsApp</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
