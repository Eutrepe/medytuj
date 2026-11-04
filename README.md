# Medytuj: strona medytuj.app

Strona aplikacji Medytuj. React 18 + Vite + Tailwind, wdrażana na Cloudflare Workers jako strona statyczna
z jednym endpointem `POST /api/contact` dla formularza kontaktowego (przekazuje zgłoszenia do n8n).

Projekt powstał w Base44, ale nie ma już z nim żadnego powiązania.

## Uruchomienie lokalne

```bash
nvm use
npm ci
npm run dev        # http://localhost:5173
```

| Komenda | Co robi |
| --- | --- |
| `npm run dev` | serwer deweloperski Vite |
| `npm run build` | build do `dist/` |
| `npm run preview` | build i podgląd w lokalnym runtime Cloudflare (http://localhost:8787), z nagłówkami, przekierowaniami i formularzem kontaktowym |
| `npm run deploy` | build i wdrożenie na Cloudflare |
| `npm run lint` / `npm run typecheck` | ESLint / TypeScript (sprawdzanie JS) |

## Struktura

| Ścieżka | Zawartość |
| --- | --- |
| `src/` | strona (React Router, strony w `src/pages.config.js`) |
| `public/` | pliki serwowane bez zmian: obrazki, ikony, `_headers` (CSP, cache), `_redirects` |
| `worker/` | Worker z endpointem `/api/contact`: walidacja, ochrona przed spamem, przekazanie do webhooka n8n |
| `n8n/` | eksport workflow n8n dla formularza (bez przypiętych danych testowych, bo zawierają token i dane osobowe) |
| `src/lib/contact-form.js` | reguły pól formularza kontaktowego, wspólne dla przeglądarki i Workera |
| `wrangler.jsonc` | konfiguracja Cloudflare: nazwa Workera, domeny, katalog z plikami, limit wysyłek formularza |
| `.dev.vars.example` | wzór zmiennych Workera do lokalnego testu formularza (kopiujesz jako `.dev.vars`) |

## Wdrożenie

Pełna instrukcja z przeniesieniem domeny z nazwa.pl: [docs/deploy.md](docs/deploy.md).
Podłączenie formularza do n8n: [docs/deploy.md, „Formularz kontaktowy”](docs/deploy.md#formularz-kontaktowy).
