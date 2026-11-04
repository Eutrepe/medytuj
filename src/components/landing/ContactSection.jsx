import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { AlertCircle, CheckCircle2, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { createPageUrl } from '@/utils';
import { CONTACT_CONSENT_TEXT, CONTACT_ENDPOINT, CONTACT_LIMITS, contactSchema } from '@/lib/contact-form';
import AnimatedAura from './AnimatedAura';

/** @typedef {'name' | 'email' | 'phone' | 'message' | 'consent'} ContactField */
/** @typedef {{ name: string, email: string, phone: string, message: string, consent: boolean }} ContactValues */

/** @type {ContactValues} */
const EMPTY_VALUES = { name: '', email: '', phone: '', message: '', consent: false };
const FIELD_NAMES = /** @type {ContactField[]} */ (Object.keys(EMPTY_VALUES));

// Worker czeka na n8n do 10 sekund, więc przeglądarka daje mu chwilę zapasu.
const REQUEST_TIMEOUT_MS = 20_000;

const ERROR_MESSAGES = {
  validation: 'Popraw zaznaczone pola i wyślij jeszcze raz.',
  'rate-limit': 'Wysłano kilka wiadomości w krótkim czasie. Odczekaj minutę i spróbuj ponownie.',
  offline: 'Brak połączenia z internetem. Sprawdź je i spróbuj ponownie.',
};

const labelClass = 'block text-sm font-medium text-[#2d2038]';
// 16 px w polach, bo przy mniejszej czcionce Safari na iOS przybliża stronę po kliknięciu w pole.
const inputClass =
  'block w-full h-12 rounded-xl border border-[#f7b7d6]/60 bg-white px-4 text-base font-light text-[#2d2038] placeholder:text-[#424242]/35 transition-colors focus-visible:outline-none focus-visible:border-[#f46da0] focus-visible:ring-2 focus-visible:ring-[#f46da0]/30 disabled:opacity-60';
const invalidClass = 'border-red-400 focus-visible:border-red-500 focus-visible:ring-red-300/50';

/**
 * @param {{ fields: ContactValues, website: string, elapsedMs: number, submissionId: string }} payload
 * @returns {Promise<{ ok: boolean, error: string, fields: Record<string, string> }>}
 */
async function sendContact(payload) {
  const response = await fetch(CONTACT_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
  });
  const data = await response.json().catch(() => null);

  if (response.ok && data?.ok === true) return { ok: true, error: '', fields: {} };
  return { ok: false, error: data?.error ?? 'request-failed', fields: data?.fields ?? {} };
}

/** @param {{ id: string, message?: string }} props */
function FieldError({ id, message }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-2 text-sm text-red-600">
      {message}
    </p>
  );
}

export default function ContactSection() {
  const [status, setStatus] = useState(/** @type {'idle' | 'sending' | 'success' | 'error'} */ ('idle'));
  const [errorCode, setErrorCode] = useState('');
  const sendingRef = useRef(false);
  const startedAtRef = useRef(0);
  const submissionIdRef = useRef('');
  const honeypotRef = useRef(/** @type {HTMLInputElement | null} */ (null));
  const successRef = useRef(/** @type {HTMLDivElement | null} */ (null));

  const {
    register,
    handleSubmit,
    reset,
    setError,
    setFocus,
    watch,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(contactSchema),
    defaultValues: EMPTY_VALUES,
    mode: 'onTouched',
  });

  const startNewMessage = () => {
    startedAtRef.current = performance.now();
    submissionIdRef.current = crypto.randomUUID();
  };

  useEffect(startNewMessage, []);

  useEffect(() => {
    if (status === 'success') successRef.current?.focus();
  }, [status]);

  /** @param {ContactValues} fields */
  const onSubmit = async (fields) => {
    // Blokada w ref, a nie w stanie: stan zmienia się dopiero po renderze, więc drugie szybkie
    // kliknięcie albo Enter zdążyłyby wysłać tę samą wiadomość drugi raz.
    if (sendingRef.current) return;
    sendingRef.current = true;
    setStatus('sending');
    setErrorCode('');

    try {
      const result = await sendContact({
        fields,
        website: honeypotRef.current?.value ?? '',
        elapsedMs: Math.round(performance.now() - startedAtRef.current),
        submissionId: submissionIdRef.current,
      });

      if (result.ok) {
        reset(EMPTY_VALUES);
        setStatus('success');
        return;
      }

      for (const name of FIELD_NAMES) {
        const message = result.fields[name];
        if (message) setError(name, { type: 'server', message });
      }
      setErrorCode(result.error);
      setStatus('error');
    } catch {
      setErrorCode(navigator.onLine === false ? 'offline' : 'request-failed');
      setStatus('error');
    } finally {
      sendingRef.current = false;
    }
  };

  const writeAnother = () => {
    startNewMessage();
    setStatus('idle');
    requestAnimationFrame(() => setFocus('name'));
  };

  const isSending = status === 'sending' || isSubmitting;
  const messageLength = watch('message')?.length ?? 0;

  /** @param {ContactField} name */
  const fieldA11y = (name) => ({
    'aria-invalid': errors[name] ? true : undefined,
    'aria-describedby': errors[name] ? `contact-${name}-error` : undefined,
  });

  return (
    <section
      id="kontakt"
      className="relative py-28 md:py-36 overflow-hidden"
      style={{ background: 'linear-gradient(170deg, #fff 0%, #fff5fb 55%, #f5f0ff 100%)' }}
    >
      <AnimatedAura
        className="top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2"
        color="#f7b7d6"
        size={700}
        opacity={0.06}
        duration={10}
        delay={0}
      />

      <div className="relative z-10 max-w-2xl mx-auto px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
          viewport={{ once: true, margin: '-15% 0px -15% 0px' }}
        >
          <div className="text-center mb-12">
            <p className="text-[#f46da0] text-sm font-medium tracking-widest uppercase mb-6">Kontakt</p>
            <h2
              className="text-4xl md:text-5xl font-light text-[#2d2038] mb-6 leading-[1.12]"
              style={{ fontFamily: "'DM Serif Display', serif", letterSpacing: '-0.02em' }}
            >
              Masz pytanie?<br />
              <em className="italic text-[#f46da0]">Napisz do nas.</em>
            </h2>
            <p className="text-[17px] text-[#424242]/55 font-light leading-relaxed max-w-md mx-auto">
              Pytaj o aplikację, subskrypcję albo współpracę. Odpiszemy na adres e-mail, który podasz w formularzu.
            </p>
          </div>

          <div className="rounded-3xl border border-[#f7b7d6]/30 bg-white/85 p-6 sm:p-10 shadow-xl shadow-[#f7b7d6]/10 backdrop-blur">
            {status === 'success' ? (
              <motion.div
                ref={successRef}
                tabIndex={-1}
                role="status"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.4 }}
                className="py-6 text-center rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f46da0]/40"
              >
                <CheckCircle2 className="w-12 h-12 mx-auto mb-5 text-[#f46da0]" strokeWidth={1.5} aria-hidden="true" />
                <h3
                  className="text-2xl md:text-3xl text-[#2d2038] mb-3"
                  style={{ fontFamily: "'DM Serif Display', serif" }}
                >
                  Dziękujemy, wiadomość dotarła
                </h3>
                <p className="text-[#424242]/60 font-light leading-relaxed mb-8 max-w-sm mx-auto">
                  Odpiszemy na podany adres e-mail.
                </p>
                <button
                  type="button"
                  onClick={writeAnother}
                  className="text-sm font-medium text-[#f46da0] rounded-full px-4 py-2 hover:bg-[#f46da0]/5 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f46da0]/40"
                >
                  Wyślij kolejną wiadomość
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} noValidate aria-busy={isSending} className="relative space-y-6">
                <div>
                  <label htmlFor="contact-name" className={cn(labelClass, 'mb-2')}>
                    Imię i nazwisko
                  </label>
                  <input
                    id="contact-name"
                    autoComplete="name"
                    maxLength={CONTACT_LIMITS.nameMax}
                    placeholder="Anna Kowalska"
                    className={cn(inputClass, errors.name && invalidClass)}
                    {...fieldA11y('name')}
                    {...register('name')}
                  />
                  <FieldError id="contact-name-error" message={errors.name?.message} />
                </div>

                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-email" className={cn(labelClass, 'mb-2')}>
                      E-mail
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      inputMode="email"
                      autoComplete="email"
                      maxLength={CONTACT_LIMITS.emailMax}
                      placeholder="anna@example.com"
                      className={cn(inputClass, errors.email && invalidClass)}
                      {...fieldA11y('email')}
                      {...register('email')}
                    />
                    <FieldError id="contact-email-error" message={errors.email?.message} />
                  </div>

                  <div>
                    <label htmlFor="contact-phone" className={cn(labelClass, 'mb-2')}>
                      Telefon <span className="font-light text-[#424242]/50">(opcjonalnie)</span>
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      maxLength={CONTACT_LIMITS.phoneMax}
                      placeholder="+48 600 000 000"
                      className={cn(inputClass, errors.phone && invalidClass)}
                      {...fieldA11y('phone')}
                      {...register('phone')}
                    />
                    <FieldError id="contact-phone-error" message={errors.phone?.message} />
                  </div>
                </div>

                <div>
                  <div className="flex items-baseline justify-between gap-4 mb-2">
                    <label htmlFor="contact-message" className={labelClass}>
                      Wiadomość
                    </label>
                    <span className="text-xs font-light text-[#424242]/40 tabular-nums" aria-hidden="true">
                      {messageLength}/{CONTACT_LIMITS.messageMax}
                    </span>
                  </div>
                  <textarea
                    id="contact-message"
                    rows={6}
                    maxLength={CONTACT_LIMITS.messageMax}
                    placeholder="W czym możemy pomóc?"
                    className={cn(inputClass, 'h-auto min-h-[160px] py-3 resize-y', errors.message && invalidClass)}
                    {...fieldA11y('message')}
                    {...register('message')}
                  />
                  <FieldError id="contact-message-error" message={errors.message?.message} />
                </div>

                <div>
                  <div className="flex items-start gap-3">
                    <input
                      id="contact-consent"
                      type="checkbox"
                      className={cn(
                        'mt-0.5 h-5 w-5 shrink-0 cursor-pointer rounded accent-[#f46da0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f46da0]/40 focus-visible:ring-offset-2',
                        errors.consent && 'outline outline-2 outline-offset-1 outline-red-400',
                      )}
                      {...fieldA11y('consent')}
                      {...register('consent')}
                    />
                    <label htmlFor="contact-consent" className="cursor-pointer text-sm font-light leading-relaxed text-[#424242]/70">
                      {CONTACT_CONSENT_TEXT} Zasady opisuje{' '}
                      {/* Nowa karta, żeby wpisana wiadomość nie przepadła. */}
                      <a
                        href={createPageUrl('PolitykaPrywatnosci')}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline underline-offset-2 hover:text-[#f46da0]"
                      >
                        polityka prywatności
                      </a>
                      .
                    </label>
                  </div>
                  <FieldError id="contact-consent-error" message={errors.consent?.message} />
                </div>

                {/* Pole-pułapka na boty: ukryte przed ludźmi i czytnikami ekranu, poza kolejnością tab. */}
                <div className="absolute -left-[9999px] top-0 h-px w-px overflow-hidden" aria-hidden="true">
                  <label htmlFor="contact-website">Strona internetowa</label>
                  <input ref={honeypotRef} id="contact-website" name="website" type="text" tabIndex={-1} autoComplete="off" defaultValue="" />
                </div>

                {status === 'error' && (
                  <div role="alert" className="flex gap-3 rounded-2xl border border-red-200 bg-red-50/80 px-4 py-3 text-sm text-red-700">
                    <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
                    <p>
                      {Object.hasOwn(ERROR_MESSAGES, errorCode) ? ERROR_MESSAGES[errorCode] : (
                        <>
                          Nie udało się wysłać wiadomości. Spróbuj ponownie za chwilę albo napisz na{' '}
                          <a href="mailto:info@medytuj.app" className="font-medium underline underline-offset-2">
                            info@medytuj.app
                          </a>
                          .
                        </>
                      )}
                    </p>
                  </div>
                )}

                <div className="flex justify-center pt-2">
                  <button
                    type="submit"
                    disabled={isSending}
                    className="inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-[#f46da0] text-white text-sm font-medium rounded-full shadow-sm shadow-[#f46da0]/30 hover:bg-[#e55a8f] transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f46da0] focus-visible:ring-offset-2"
                  >
                    {isSending && <Loader2 className="w-4 h-4 animate-spin motion-reduce:animate-none" aria-hidden="true" />}
                    {isSending ? 'Wysyłamy…' : 'Wyślij wiadomość'}
                  </button>
                </div>
              </form>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
