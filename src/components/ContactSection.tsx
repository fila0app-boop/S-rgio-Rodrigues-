import { useState, type FormEvent } from 'react';
import { Check, Copy, Mail, Phone, Send } from 'lucide-react';
import { CONTACT_INFO } from '../data/portfolioData';
import { Reveal } from './Reveal';
import { SafeImage } from './SafeImage';

type ServiceOption =
  | 'Mestre de Cerimónias'
  | 'Apresentador de Gala / Evento'
  | 'Locução / Campanha Institucional'
  | 'Formação & Oratória';

const SERVICE_OPTIONS: ServiceOption[] = [
  'Mestre de Cerimónias',
  'Apresentador de Gala / Evento',
  'Locução / Campanha Institucional',
  'Formação & Oratória',
];

export function ContactSection() {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [service, setService] = useState<ServiceOption>('Mestre de Cerimónias');
  const [organizer, setOrganizer] = useState('');
  const [eventDate, setEventDate] = useState('');
  const [location, setLocation] = useState('');
  const [notes, setNotes] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [briefCopied, setBriefCopied] = useState(false);

  const handleCopy = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      // Fallback ignored if clipboard permissions are restricted
    }
  };

  const buildBriefText = () => {
    const lines = [
      `Pedido de Disponibilidade — ${service}`,
      `Entidade / Solicitante: ${organizer.trim()}`,
      eventDate.trim() ? `Data prevista: ${eventDate.trim()}` : null,
      location.trim() ? `Local: ${location.trim()}` : null,
      notes.trim() ? `Detalhes do evento:\n${notes.trim()}` : null,
    ].filter(Boolean);
    return lines.join('\n');
  };

  const handleSubmitEmail = (e: FormEvent) => {
    e.preventDefault();
    if (!organizer.trim()) {
      setErrorMsg('Por favor indique o seu nome ou a instituição organizadora.');
      return;
    }
    setErrorMsg('');
    const subject = encodeURIComponent(
      `Convite: ${service} — ${organizer.trim()}`
    );
    const body = encodeURIComponent(buildBriefText());
    window.location.href = `mailto:${CONTACT_INFO.email}?subject=${subject}&body=${body}`;
  };

  const handleCopyBrief = async () => {
    if (!organizer.trim()) {
      setErrorMsg('Por favor indique o seu nome ou a instituição organizadora.');
      return;
    }
    setErrorMsg('');
    try {
      await navigator.clipboard.writeText(buildBriefText());
      setBriefCopied(true);
      window.setTimeout(() => setBriefCopied(false), 2500);
    } catch {
      setErrorMsg('Não foi possível copiar automaticamente. Utilize o envio por e-mail.');
    }
  };

  return (
    <section
      id="contacto"
      className="scroll-mt-16 bg-[#000068] text-[#F4F1EA] py-16 sm:py-20 lg:py-28"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Left Column: Monochrome Stage Portrait & Direct Coordinates */}
          <Reveal className="lg:col-span-5 flex flex-col justify-between space-y-7 sm:space-y-8">
            <div className="space-y-4">
              <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#C6A364]">
                Contacto Directo & Contratação
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl font-normal leading-[1.06] text-[#F4F1EA]">
                Vamos dar voz ao seu próximo evento.
              </h2>
            </div>

            {/* Monochrome Portrait matching PDF slide 9 */}
            <div className="relative aspect-[4/3] sm:aspect-[16/11] lg:aspect-[4/4] rounded-xl overflow-hidden border border-[#C6A364]/40 bg-[#000050] shadow-lg shadow-black/20">
              <SafeImage
                src="/assets/portfolio/contact-portrait-bw.jpg"
                alt="Sérgio Rodrigues em palco ao microfone junto à Bandeira de Angola"
                fallbackTitle="Sérgio Rodrigues em Palco"
                className="w-full h-full object-cover object-top"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-4 top-4 h-px bg-[#C6A364]/60"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-4 bottom-4 h-px bg-[#C6A364]/60"
              />
            </div>

            {/* Direct Contact Rows with One-Click Copy */}
            <div className="space-y-1 pt-2 border-t border-white/15">
              <div className="flex items-center justify-between gap-4 py-2 border-b border-white/10">
                <a
                  href={CONTACT_INFO.phoneHref}
                  className="min-h-[44px] inline-flex items-center gap-3 text-sm sm:text-base text-[#F4F1EA] hover:text-[#C6A364] transition-colors tabular-nums"
                >
                  <Phone className="w-4 h-4 text-[#C6A364] shrink-0" />
                  <span>{CONTACT_INFO.phoneDisplay}</span>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy('phone', CONTACT_INFO.phoneDisplay)}
                  aria-label="Copiar número de telemóvel"
                  className="min-h-[40px] px-2.5 inline-flex items-center gap-1.5 text-xs text-[#F4F1EA]/75 hover:text-[#C6A364] transition-colors whitespace-nowrap rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A364]"
                >
                  {copiedKey === 'phone' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#C6A364]" />
                      <span className="text-[#C6A364]">Copiado</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copiar</span>
                    </>
                  )}
                </button>
              </div>

              <div className="flex items-center justify-between gap-4 py-2 border-b border-white/10">
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="min-h-[44px] inline-flex items-center gap-3 text-sm sm:text-base text-[#F4F1EA] hover:text-[#C6A364] transition-colors truncate"
                >
                  <Mail className="w-4 h-4 text-[#C6A364] shrink-0" />
                  <span className="truncate">{CONTACT_INFO.email}</span>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy('email', CONTACT_INFO.email)}
                  aria-label="Copiar endereço de e-mail"
                  className="min-h-[40px] px-2.5 inline-flex items-center gap-1.5 text-xs text-[#F4F1EA]/75 hover:text-[#C6A364] transition-colors whitespace-nowrap shrink-0 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A364]"
                >
                  {copiedKey === 'email' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#C6A364]" />
                      <span className="text-[#C6A364]">Copiado</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copiar</span>
                    </>
                  )}
                </button>
              </div>

              <div className="flex items-center justify-between gap-4 py-2">
                <a
                  href={CONTACT_INFO.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="min-h-[44px] inline-flex items-center gap-3 text-sm sm:text-base text-[#F4F1EA] hover:text-[#C6A364] transition-colors"
                >
                  <span className="font-mono text-xs text-[#C6A364] w-4 text-center">
                    IG
                  </span>
                  <span>{CONTACT_INFO.instagramHandle}</span>
                </a>
                <button
                  type="button"
                  onClick={() =>
                    handleCopy('instagram', CONTACT_INFO.instagramHandle)
                  }
                  aria-label="Copiar perfil do Instagram"
                  className="min-h-[40px] px-2.5 inline-flex items-center gap-1.5 text-xs text-[#F4F1EA]/75 hover:text-[#C6A364] transition-colors whitespace-nowrap rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A364]"
                >
                  {copiedKey === 'instagram' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#C6A364]" />
                      <span className="text-[#C6A364]">Copiado</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copiar</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </Reveal>

          {/* Right Column: Interactive Event Brief Composer */}
          <Reveal
            delay={0.08}
            className="lg:col-span-7 bg-[#000050] border border-white/15 rounded-2xl p-5 sm:p-8 lg:p-10 flex flex-col justify-between shadow-lg shadow-black/20"
          >
            <form onSubmit={handleSubmitEmail} className="space-y-6" noValidate>
              <div className="space-y-2 pb-4 border-b border-white/15">
                <h3 className="font-serif text-3xl font-normal text-[#F4F1EA]">
                  Pedido de Disponibilidade
                </h3>
                <p className="text-sm text-[#F4F1EA]/75">
                  Indique o enquadramento do seu evento para preparar o convite formal ou
                  agendar uma conversa directa.
                </p>
              </div>

              {/* Service Selector */}
              <div className="space-y-2.5">
                <span className="block text-xs font-medium uppercase tracking-wider text-[#C6A364]">
                  Tipo de Actuação
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {SERVICE_OPTIONS.map((option) => {
                    const selected = service === option;
                    return (
                      <button
                        key={option}
                        type="button"
                        onClick={() => setService(option)}
                        aria-pressed={selected}
                        className={`min-h-[44px] px-4 py-3 text-left text-xs sm:text-sm font-medium rounded-lg border transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A364] ${
                          selected
                            ? 'bg-[#C6A364] text-[#111110] border-[#C6A364]'
                            : 'bg-[#000068]/75 text-[#F4F1EA]/85 border-white/15 hover:border-[#C6A364]/60'
                        }`}
                      >
                        {option}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Institution / Organizer */}
              <div className="space-y-2">
                <label
                  htmlFor="organizer-input"
                  className="block text-xs font-medium uppercase tracking-wider text-[#F4F1EA]/80"
                >
                  Nome ou Instituição *
                </label>
                <input
                  id="organizer-input"
                  type="text"
                  value={organizer}
                  aria-invalid={Boolean(errorMsg)}
                  onChange={(e) => {
                    setOrganizer(e.target.value);
                    if (errorMsg) setErrorMsg('');
                  }}
                  placeholder="Ex.: Ministério, Empresa ou Comissão Organizadora"
                  className="w-full min-h-[46px] px-4 py-3 rounded-lg bg-[#000068] border border-white/20 text-sm text-[#F4F1EA] placeholder:text-[#F4F1EA]/40 focus:outline-none focus:border-[#C6A364] focus:ring-1 focus:ring-[#C6A364]"
                />
              </div>

              {/* Date & Location */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label
                    htmlFor="date-input"
                    className="block text-xs font-medium uppercase tracking-wider text-[#F4F1EA]/80"
                  >
                    Data Prevista
                  </label>
                  <input
                    id="date-input"
                    type="date"
                    value={eventDate}
                    onChange={(e) => setEventDate(e.target.value)}
                    className="w-full min-h-[46px] px-4 py-3 rounded-lg bg-[#000068] border border-white/20 text-sm text-[#F4F1EA] [color-scheme:dark] focus:outline-none focus:border-[#C6A364] focus:ring-1 focus:ring-[#C6A364]"
                  />
                </div>
                <div className="space-y-2">
                  <label
                    htmlFor="location-input"
                    className="block text-xs font-medium uppercase tracking-wider text-[#F4F1EA]/80"
                  >
                    Cidade / Local
                  </label>
                  <input
                    id="location-input"
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="Ex.: Luanda, Hotel Intercontinental"
                    className="w-full min-h-[46px] px-4 py-3 rounded-lg bg-[#000068] border border-white/20 text-sm text-[#F4F1EA] placeholder:text-[#F4F1EA]/40 focus:outline-none focus:border-[#C6A364] focus:ring-1 focus:ring-[#C6A364]"
                  />
                </div>
              </div>

              {/* Notes */}
              <div className="space-y-2">
                <label
                  htmlFor="notes-input"
                  className="block text-xs font-medium uppercase tracking-wider text-[#F4F1EA]/80"
                >
                  Enquadramento do Evento
                </label>
                <textarea
                  id="notes-input"
                  rows={4}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Descreva brevemente o formato da cerimónia, audiência esperada ou necessidades de protocolo..."
                  className="w-full px-4 py-3 rounded-lg bg-[#000068] border border-white/20 text-sm text-[#F4F1EA] placeholder:text-[#F4F1EA]/40 focus:outline-none focus:border-[#C6A364] focus:ring-1 focus:ring-[#C6A364] resize-y"
                />
              </div>

              {errorMsg && (
                <p role="alert" className="text-xs font-medium text-amber-300">
                  {errorMsg}
                </p>
              )}

              <div className="pt-2 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 sm:gap-4">
                <button
                  type="submit"
                  className="min-h-[46px] inline-flex items-center justify-center gap-2.5 px-6 py-3 text-sm font-semibold text-[#111110] bg-[#C6A364] hover:bg-[#d4b377] active:scale-[0.98] rounded-md transition-[background-color,transform] duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4F1EA]"
                >
                  <Send className="w-4 h-4" />
                  <span>Enviar Convite por E-mail</span>
                </button>

                <button
                  type="button"
                  onClick={handleCopyBrief}
                  className="min-h-[46px] inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium text-[#F4F1EA] border border-white/25 hover:border-[#C6A364] hover:text-[#C6A364] active:scale-[0.98] rounded-md transition-[border-color,color,transform] duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A364]"
                >
                  {briefCopied ? (
                    <>
                      <Check className="w-4 h-4 text-[#C6A364]" />
                      <span className="text-[#C6A364]">Resumo Copiado</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      <span>Copiar Resumo</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
