import { z } from 'zod';

// Reguły formularza kontaktowego, wspólne dla przeglądarki i Workera (worker/contact.js).
// Walidacja w przeglądarce to tylko wygoda: Worker sprawdza te same reguły jeszcze raz.
// Plik bundluje też wrangler, więc bez aliasu `@/` i bez odwołań do `window`.

export const CONTACT_ENDPOINT = '/api/contact';

export const CONTACT_LIMITS = {
  nameMax: 100,
  emailMax: 254,
  phoneMax: 20,
  messageMin: 10,
  messageMax: 3000,
};

// Treść zgody przy checkboksie. Worker przekazuje ją do n8n razem ze zgłoszeniem, żeby było wiadomo,
// na co dokładnie ktoś się zgodził. Po zmianie tekstu stare zgłoszenia zachowują poprzednią wersję.
export const CONTACT_CONSENT_TEXT =
  'Zgadzam się na przetwarzanie moich danych z formularza, żeby otrzymać odpowiedź na wiadomość.';
const CONSENT_REQUIRED = 'Zaznacz zgodę, żeby wysłać wiadomość.';

// Bot wysyła formularz zaraz po wczytaniu strony. Człowiek najpierw ją przewija i pisze.
export const MIN_FILL_TIME_MS = 3000;

// Znaki sterujące (poza tabulatorem i końcem linii) nie mają sensu w żadnym polu.
// eslint-disable-next-line no-control-regex
const CONTROL_CHARS = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g;

// Litery z dowolnego alfabetu, spacja, kropka, myślnik i apostrof. Cyfry ani znaki `<>"&` nie przejdą.
const NAME_PATTERN = /^[\p{L}\p{M}][\p{L}\p{M} .'’-]*$/u;
const PHONE_PATTERN = /^\+?[\d ()-]+$/;

// Pola jednoliniowe trafiają do nagłówków maila w n8n (Subject, Reply-To).
// Koniec linii pozwoliłby tam dopisać odbiorców, więc każdy biały znak zamieniamy na spację.
const toSingleLine = (value) => value.replace(CONTROL_CHARS, '').replace(/\s+/g, ' ').trim();

const toMultiLine = (value) => value.replace(/\r\n?/g, '\n').replace(CONTROL_CHARS, '').trim();

const digitCount = (value) => value.replace(/\D/g, '').length;

export const contactSchema = z
  .object({
    name: z
      .string()
      .transform(toSingleLine)
      .pipe(
        z
          .string()
          .min(2, 'Podaj imię i nazwisko.')
          .max(CONTACT_LIMITS.nameMax, `Imię i nazwisko może mieć najwyżej ${CONTACT_LIMITS.nameMax} znaków.`)
          .regex(NAME_PATTERN, 'Imię i nazwisko może zawierać tylko litery, spacje, myślnik i apostrof.'),
      ),
    email: z
      .string()
      .transform((value) => toSingleLine(value).toLowerCase())
      .pipe(
        z
          .string()
          .min(1, 'Podaj adres e-mail.')
          .max(CONTACT_LIMITS.emailMax, 'Adres e-mail jest za długi.')
          .email('Wpisz adres w formacie nazwa@domena.pl.'),
      ),
    phone: z
      .string()
      .transform(toSingleLine)
      .pipe(
        z
          .string()
          .max(CONTACT_LIMITS.phoneMax, 'Numer telefonu jest za długi.')
          .refine(
            (value) => value === '' || (PHONE_PATTERN.test(value) && digitCount(value) >= 9 && digitCount(value) <= 15),
            'Wpisz numer z 9–15 cyframi albo zostaw pole puste.',
          ),
      ),
    message: z
      .string()
      .transform(toMultiLine)
      .pipe(
        z
          .string()
          .min(CONTACT_LIMITS.messageMin, `Wiadomość musi mieć co najmniej ${CONTACT_LIMITS.messageMin} znaków.`)
          .max(CONTACT_LIMITS.messageMax, `Wiadomość może mieć najwyżej ${CONTACT_LIMITS.messageMax} znaków.`),
      ),
    consent: z
      .boolean({ required_error: CONSENT_REQUIRED, invalid_type_error: CONSENT_REQUIRED })
      .refine((value) => value === true, CONSENT_REQUIRED),
  })
  .strict();

// Całe ciało żądania do /api/contact. `.strict()` odrzuca każde pole spoza listy.
export const contactRequestSchema = z
  .object({
    fields: contactSchema,
    // Pole-pułapka: niewidoczne dla ludzi, boty wypełniają je same.
    website: z.string().max(200),
    elapsedMs: z.number().int().nonnegative(),
    // Stałe dla jednej wiadomości, także przy ponownej próbie po błędzie. n8n może po nim odsiać duplikaty.
    submissionId: z.string().uuid(),
  })
  .strict();
