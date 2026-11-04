# Wdrożenie na Cloudflare i przeniesienie domeny

Strona jest statyczna: Cloudflare serwuje gotowe pliki z `dist/` jako Worker z plikami statycznymi.
Kod Workera (`worker/`) uruchamia się tylko dla `/api/*`, czyli przy wysłaniu formularza kontaktowego
(tak jak w movealab: formularz → Worker → webhook n8n). Plan darmowy wystarcza: żądania do plików
statycznych nie mają limitu, a formularz mieści się w 100 000 wywołań Workera dziennie z dużym zapasem.

Domena `medytuj.app` zostaje zarejestrowana w nazwa.pl i tam ją dalej opłacasz. Zmieniasz tylko
serwery DNS na Cloudflare.

**Kolejność kroków ma znaczenie.** Najgroźniejsze pułapki to DNSSEC (krok 5) i poczta (kroki 2 i 9).

## Stan wyjściowy (sprawdzony 3.11.2026)

| Rekord | Wartość | Co to znaczy |
| --- | --- | --- |
| NS | `ns1/ns2/ns3.nazwa.pl` (TTL 3 h) | DNS w nazwa.pl |
| A `medytuj.app`, A `www`, A `*` | `85.128.128.104` | strona parkingowa nazwa.pl; strony Base44 tu nie ma |
| MX | `10 medytuj.app.` | wskazuje ten sam serwer parkingowy |
| TXT | `v=spf1 mx a ~all` | SPF |
| CAA | `letsencrypt.org`, `certum.pl` | kto może wystawić certyfikat |
| DS | obecny (TTL 30 min) | **DNSSEC włączony** |

Serwer `85.128.128.104` nie ma otwartych portów pocztowych (465, 587, 993). Skrzynka `info@medytuj.app`
najpewniej nie istnieje, a maile na ten adres nie dochodzą. Krok 2 to potwierdza.

## Krok 1. Sprawdź projekt lokalnie

```bash
cd medytuj
nvm use            # Node 22
npm ci
npm run lint && npm run typecheck
npm run preview    # build + lokalny runtime Cloudflare na http://localhost:8787
```

W podglądzie działają nagłówki z `public/_headers` i przekierowania z `public/_redirects`, tak jak
na produkcji. Przejrzyj stronę główną, `/Regulamin`, `/PolitykaPrywatnosci` i `/usuwanie-konta`, potem zatrzymaj podgląd (Ctrl+C).

## Krok 2. Sprawdź pocztę `info@medytuj.app`

1. Z prywatnej skrzynki (np. Gmail) wyślij maila na `info@medytuj.app`.
2. Zajrzyj do panelu nazwa.pl: czy przy domenie jest usługa poczty i skrzynka `info`?

- **Mail wrócił z błędem albo w panelu nie ma poczty** (najbardziej prawdopodobne): wariant A w kroku 9,
  czyli darmowe przekierowanie Cloudflare Email Routing na Twoją skrzynkę.
- **Skrzynka w nazwa.pl istnieje i mail doszedł**: wariant B w kroku 9. Zanotuj z panelu nazwa.pl adres serwera
  poczty (nazwa hosta albo IP) i zalecany rekord SPF.

Ten adres musi działać: podajesz go w regulaminie, polityce prywatności, na stronie usuwania konta
(żądania usunięcia danych z RODO) i w komunikacie o nieudanej wysyłce formularza kontaktowego.

## Krok 3. Dodaj domenę do Cloudflare

1. [dash.cloudflare.com](https://dash.cloudflare.com) → **Add a domain** (albo „Onboard a domain”).
2. Wpisz `medytuj.app`, zostaw opcję skanowania rekordów DNS, dalej.
3. Wybierz plan **Free**.
4. Cloudflare pokaże zaimportowane rekordy (krok 4) i na końcu **dwa serwery nazw**, np. `ada.ns.cloudflare.com`
   i `bob.ns.cloudflare.com`. Zapisz je. **Jeszcze nie wpisuj ich w nazwa.pl.**

Jeśli kreator ostrzeże, że domena ma włączony DNSSEC, to dobrze, że widzi. Wyłączasz go w kroku 5.

## Krok 4. Wyczyść rekordy DNS w Cloudflare

Domena → **DNS → Records**. Wszystko, co Cloudflare zaimportował z nazwa.pl, dotyczy parkingu albo nieistniejącej
poczty. Usuń:

| Typ | Nazwa | Wartość |
| --- | --- | --- |
| A | `medytuj.app` | `85.128.128.104` |
| A | `www` | `85.128.128.104` |
| A | `*` | `85.128.128.104` |
| MX | `medytuj.app` | `medytuj.app` |
| TXT | `medytuj.app` | `v=spf1 mx a ~all` |
| CAA | `medytuj.app` | wszystkie cztery |

Dlaczego:

- `medytuj.app` i `www` założy sam `wrangler deploy` w kroku 7. Zostawione stare rekordy zatrzymają wdrożenie
  komunikatem o istniejącym rekordzie.
- `*` kierował każdą subdomenę na parking nazwa.pl. Subdomeny, których używasz, dodaj jako osobne rekordy,
  zanim zmienisz serwery nazw (krok 6). Inaczej przestaną działać.
- `n8n` działa na serwerze w DigitalOcean. Dodaj rekord **A**, nazwa `n8n`, wartość: adres IPv4 dropletu
  (DigitalOcean → **Droplets**), **Proxy status: DNS only** (szara chmurka). Jeśli droplet ma IPv6, dodaj też
  rekord **AAAA**. Przy DNS only ruch idzie prosto na serwer, jak dotąd, a serwer sam odnawia certyfikat
  Let's Encrypt. Przez proxy Cloudflare (pomarańczowa chmurka) na darmowym planie przejdą tylko odpowiedzi
  do 100 sekund i pliki do 100 MB, a SSL/TLS musi być w trybie **Full (strict)**.
- Rekordy CAA pozwalały wystawiać certyfikaty tylko Let's Encrypt i Certum. Domena `.app` działa wyłącznie po HTTPS,
  więc Cloudflare musi wystawić swój certyfikat. Bez rekordów CAA nic go nie blokuje.
- MX i SPF ustawisz od nowa w kroku 9. W wariancie B możesz je od razu dodać tutaj według danych z nazwa.pl,
  wtedy poczta nie ma przerwy.

Lista rekordów może zostać pusta. To normalne.

## Krok 5. DNSSEC w nazwa.pl

Domena ma DNSSEC podpisany kluczami nazwa.pl. W panelu nazwa.pl **nie ma osobnego wyłącznika**: DNSSEC należy
do pakietu „Bezpieczna domena” (DNSSEC, DNS Anycast, SPF, DKIM, DMARC), który wyłącza się sam przy zmianie
delegacji na zewnętrzne serwery DNS w kroku 6
([pomoc nazwa.pl](https://www.nazwa.pl/pomoc/baza-wiedzy/zmiana-delegacji-domeny/)).

Ryzyko: resolwery, które zapamiętały stary rekord DS (do 30 minut), mogą przez ten czas nie widzieć domeny.
Dziś pod `medytuj.app` jest parking, a poczta nie działa, więc taka przerwa niczego nie psuje. Wybierz:

- **Prościej (zalecane teraz):** pomiń ten krok i od razu zrób krok 6.
- **Bez żadnej przerwy:** napisz do obsługi nazwa.pl z prośbą o wyłączenie DNSSEC (usunięcie rekordu DS)
  dla `medytuj.app` bez zmiany serwerów DNS. Gdy poniższe polecenie zwróci pusty wynik, odczekaj 30 minut i zrób krok 6.

  ```bash
  dig +short DS medytuj.app @ns-tld1.charlestonroadregistry.com
  ```

## Krok 6. Zmień serwery nazw w nazwa.pl

1. Zaloguj się do Panelu Klienta nazwa.pl (z kodem jednorazowym z maila albo SMS-a).
2. **Usługi → Domeny** → przy `medytuj.app` kliknij **konfiguruj**.
3. Zakładka **Zewnętrzne serwery DNS**. W polach **Serwer DNS** wpisz dwa serwery Cloudflare z kroku 3
   (drugie pole dodajesz ikoną **+**, jeśli go nie ma).
4. Kliknij **ZMIEŃ** na dole strony i potwierdź ostrzeżenie o wyłączeniu pakietu „Bezpieczna domena”.
5. W Cloudflare na stronie domeny kliknij **Check nameservers**. Status zmieni się na **Active**,
   dostaniesz też maila. nazwa.pl podaje do 24 h, zwykle trwa to krócej.
6. Sprawdzenie z terminala (oba polecenia):

   ```bash
   dig +short NS medytuj.app @ns-tld1.charlestonroadregistry.com   # mają być serwery *.ns.cloudflare.com
   dig +short DS medytuj.app @ns-tld1.charlestonroadregistry.com   # ma być pusto (DNSSEC nazwa.pl wyłączony)
   ```

Część internetu będzie jeszcze przez około 3 godziny pytać stare serwery nazwa.pl. Pokażą wtedy stary parking,
nic się nie zepsuje.

## Krok 7. Wdróż stronę

Dopiero gdy domena ma status **Active**.

```bash
npx wrangler login     # otwiera przeglądarkę, zaloguj się na konto Cloudflare z domeną
npx wrangler whoami    # sprawdź, że to właściwe konto
npm run deploy         # build + wdrożenie
```

Wrangler utworzy Workera `medytuj`, wgra pliki z `dist/` i podepnie domeny `medytuj.app` i `www.medytuj.app`
razem z rekordami DNS i certyfikatem. Certyfikat bywa gotowy po kilku minutach, do tego czasu przeglądarka
może pokazywać błąd połączenia.

Jeśli wdrożenie zgłosi, że rekord dla `medytuj.app` albo `www.medytuj.app` już istnieje, usuń go w DNS → Records
i uruchom `npm run deploy` jeszcze raz.

## Krok 8. Przekieruj www na medytuj.app

Panel Cloudflare → `medytuj.app` → **Rules → Redirect Rules** → **Create rule**
(najprościej z szablonu „Redirect from WWW to root”):

- nazwa: `www na medytuj.app`,
- warunek: **Hostname** equals `www.medytuj.app`,
- typ: **Dynamic**, wyrażenie `concat("https://medytuj.app", http.request.uri.path)`,
- kod: **301**, zaznacz **Preserve query string**,
- **Deploy**.

## Krok 9. Poczta `info@medytuj.app`

### Wariant A: przekierowanie na Twoją skrzynkę (Cloudflare Email Routing, za darmo)

1. Panel Cloudflare → `medytuj.app` → **Email → Email Routing** → **Get started**.
2. Adres: `info`, akcja **Send to an email**, cel: Twoja skrzynka (np. Gmail).
3. Cloudflare wyśle na tę skrzynkę mail weryfikacyjny. Kliknij link.
4. Cloudflare zaproponuje rekordy MX i SPF. Kliknij **Add records and enable**.
5. Wyślij testowego maila na `info@medytuj.app` z innej skrzynki. Powinien przyjść do Twojej.

Email Routing tylko odbiera i przekazuje pocztę. Odpowiesz z własnego adresu. Wysyłanie jako `info@medytuj.app`
wymaga osobnej usługi (np. Google Workspace, Zoho Mail albo poczty w nazwa.pl).

### Wariant C: skrzynka w cyberfolks (wybrany 4.11.2026)

Skrzynka `info@medytuj.app` jest w cyberfolks, tak jak poczta movealab.pl. Rekordy wzorowane na movealab.pl.
Adres IP serwera i klucz DKIM bierzesz z panelu cyberfolks (DirectAdmin → domena `medytuj.app` →
**Zarządzanie DNS**). Ten panel tylko podpowiada rekordy. Strefę medytuj.app obsługuje Cloudflare, więc wpisujesz je tam.
Jeśli w panelu nie ma rekordu `x._domainkey`, włącz najpierw DKIM dla domeny (DirectAdmin → **E-mail** → DKIM).

Panel Cloudflare → `medytuj.app` → **DNS → Records** → **Add record**:

| Typ | Nazwa | Wartość | Uwagi |
| --- | --- | --- | --- |
| A | `mail` | IP serwera z panelu cyberfolks | **Proxy status: DNS only** (szara chmurka). Przez proxy poczta nie przejdzie |
| MX | `@` | `mail.medytuj.app` | priorytet 10 |
| TXT | `@` | `v=spf1 mx include:_spf.cyberfolks.pl ~all` | SPF |
| TXT | `x._domainkey` | `v=DKIM1; k=rsa; p=…` z panelu cyberfolks | DKIM, wklej całą wartość |
| TXT | `_dmarc` | `v=DMARC1; p=none; sp=none` | DMARC, jak w movealab.pl |

SPF różni się od movealab.pl na dwa sposoby:

- bez `a`: adres medytuj.app prowadzi do Cloudflare, który nie wysyła poczty;
- `~all` zamiast `-all`: jeśli coś jeszcze wysyła maile jako `@medytuj.app` (np. backend aplikacji mobilnej
  albo newsletter), nie odbije się twardo. Gdy upewnisz się, że wysyła tylko cyberfolks, zmień na `-all`.

Cloudflare Email Routing (wariant A) zostaw wyłączony. Ustawia własne rekordy MX, które zabrałyby pocztę skrzynce w cyberfolks.

Sprawdzenie po kilku minutach:

```bash
dig +short MX medytuj.app                    # 10 mail.medytuj.app.
dig +short A mail.medytuj.app                # IP serwera cyberfolks, nie adres Cloudflare
dig +short TXT medytuj.app                   # rekord SPF
dig +short TXT x._domainkey.medytuj.app      # klucz DKIM
dig +short TXT _dmarc.medytuj.app            # DMARC
```

Potem wyślij maila z Gmaila na `info@medytuj.app` i odpowiedz na niego z webmaila cyberfolks.
W Gmailu przy odpowiedzi: **⋮ → Pokaż oryginał**. SPF, DKIM i DMARC mają mieć wynik **PASS**.

### Wariant B: skrzynka w nazwa.pl

W DNS → Records dodaj rekordy z panelu nazwa.pl:

- A `mail` → adres IP serwera poczty z panelu, **DNS only** (szara chmurka),
- MX `medytuj.app` → `mail.medytuj.app`, priorytet 10 (albo nazwa hosta poczty podana przez nazwa.pl),
- TXT `medytuj.app` → rekord SPF zalecany przez nazwa.pl,
- jeśli nazwa.pl daje DKIM: TXT `<selektor>._domainkey`.

**MX nie może wskazywać `medytuj.app`.** Domena główna prowadzi teraz do Cloudflare, który poczty nie odbiera.

W obu wariantach możesz dodać TXT `_dmarc` o wartości `v=DMARC1; p=none`.

## Krok 10. DNSSEC w Cloudflare (opcjonalnie)

Strona działa bez DNSSEC. Włączenie go w Cloudflare przywraca zabezpieczenie, które domena miała w nazwa.pl.

Zrób to dopiero, gdy strefa w Cloudflare ma status **Active**, a strona działa (krok 11).

1. Panel Cloudflare → `medytuj.app` → **DNS → Settings → DNSSEC** → **Enable DNSSEC**.
2. Cloudflare pokaże dane rekordu DS: Key Tag, Algorithm (13), Digest Type (2), Digest, a niżej Public Key.
3. Rekord DS musi trafić do rejestru przez rejestratora, czyli nazwa.pl. Pomoc nazwa.pl nie opisuje pola na rekord DS
   dla domen na zewnętrznych serwerach DNS. Zakładka **Ustawienia Zaawansowane** ma tylko CAA, SPF, DKIM, DMARC
   i dodatkowe rekordy. Rekordu DS nie dodawaj też w zakładce DNS w Cloudflare, bo tam nic nie da.
   Jeśli w **Usługi → Domeny → konfiguruj** nie ma zakładki DNSSEC, wyślij dane do obsługi nazwa.pl:
   formularz na [nazwa.pl/kontakt](https://www.nazwa.pl/kontakt/), `kontakt@nazwa.pl` albo 22 454 48 10.
   Wartości skopiuj z Cloudflare, nie przepisuj ręcznie. Błąd w rekordzie DS wyłącza domenę.

   ```text
   Temat: Dodanie rekordu DS (DNSSEC) dla domeny medytuj.app

   Dzień dobry,

   domena medytuj.app jest zarejestrowana w nazwa.pl i korzysta z serwerów DNS Cloudflare,
   na których jest już włączony DNSSEC. Proszę o dodanie w rejestrze takiego rekordu DS:

   Key Tag: <z Cloudflare>
   Algorithm: 13 (ECDSA P-256 SHA-256)
   Digest Type: 2 (SHA-256)
   Digest: <z Cloudflare>

   Gdyby rejestr wymagał klucza zamiast rekordu DS:
   Flags: 257, Protocol: 3, Algorithm: 13, Public Key: <z Cloudflare>

   Pozdrawiam
   ```

4. Gdy nazwa.pl potwierdzi, sprawdź rekord w rejestrze. Wynik ma się zgadzać z danymi z Cloudflare:

   ```bash
   dig +short DS medytuj.app @ns-tld1.charlestonroadregistry.com
   ```

5. Po kilku godzinach Cloudflare pokaże status **Success**.

Jeśli kiedyś zechcesz wyłączyć DNSSEC albo zmienić serwery DNS, najpierw poproś nazwa.pl o usunięcie rekordu DS,
odczekaj godzinę i dopiero wtedy wyłącz DNSSEC w Cloudflare. Odwrotna kolejność wyłącza domenę.

## Krok 11. Testy

```bash
# strona i nagłówki bezpieczeństwa
curl -sI https://medytuj.app/ | head -15

# podstrony: 200
for p in Regulamin PolitykaPrywatnosci usuwanie-konta; do
  curl -s -o /dev/null -w "$p %{http_code}\n" "https://medytuj.app/$p"
done

# adres z regulaminu: 301 na /PolitykaPrywatnosci
curl -sI https://medytuj.app/polityka-prywatnosci | head -3

# endpoint formularza żyje: bez nagłówka Origin ma odpowiedzieć 403 {"ok":false,"error":"forbidden"}
curl -s -w " %{http_code}\n" -X POST https://medytuj.app/api/contact -H 'Content-Type: application/json' -d '{}'

# www: 301 na https://medytuj.app/
curl -sI https://www.medytuj.app/ | head -3

# certyfikat
echo | openssl s_client -connect medytuj.app:443 -servername medytuj.app 2>/dev/null | openssl x509 -noout -issuer -dates
```

W przeglądarce otwórz stronę, przewiń ją całą i zajrzyj do DevTools → Console. Nie powinno być błędów CSP.
Sprawdź podgląd linku, np. w [debugerze Facebooka](https://developers.facebook.com/tools/debug/) (obrazek z `og-img.png`).

## Krok 12. Sprzątanie po starym hostingu

- **App Store Connect i Google Play Console**: sprawdź adresy polityki prywatności i usuwania konta.
  Działają `https://medytuj.app/polityka-prywatnosci`, `https://medytuj.app/PolitykaPrywatnosci`
  i `https://medytuj.app/usuwanie-konta`.
- **Base44**: odłącz domenę, jeśli była tam podpięta, a aplikację usuń, gdy wszystko działa.
- **Vercel**: jeśli był tam projekt tej strony, usuń go.
- **`BACKEND_API_KEY`**: stary kod wysyłał ten klucz do `api.medytuj.app`, a wartość leżała w ustawieniach Base44
  i Vercela. Jeśli otwiera cokolwiek w backendzie aplikacji mobilnej, wygeneruj nowy.

## Formularz kontaktowy

Sekcja „Kontakt” nad stopką wysyła zgłoszenie na `POST /api/contact`. Worker sprawdza je i przekazuje
do webhooka n8n z tokenem w nagłówku. Adres i token webhooka są sekretami Workera, przeglądarka ich nie widzi.
Dopóki ich nie ustawisz, formularz pokazuje komunikat o błędzie, a w logach Workera pojawia się
`contact: brak zmiennych środowiskowych`.

### Workflow w n8n

Gotowy workflow: [`n8n/formularz-kontaktowy.json`](../n8n/formularz-kontaktowy.json). Zapisuje zgłoszenie w tabeli
„MedytujApp - Formularz”, wysyła powiadomienie na `info@medytuj.app`, potwierdzenie do osoby z formularza
i odpowiada `{"status":"ok"}`. Oba maile wychodzą z `info@medytuj.app` przez SMTP cyberfolks.

Wklej go dopiero wtedy, gdy rekordy pocztowe z kroku 9 (wariant C) dają PASS. Bez SPF i DKIM maile z medytuj.app
trafią do spamu albo zostaną odrzucone. Po wklejeniu wybierz poświadczenie SMTP w obu węzłach mailowych
(„Notify admin” i „Send email”). Plik celowo go nie zawiera, bo n8n nadaje poświadczeniu identyfikator dopiero przy tworzeniu.

Poświadczenie SMTP w n8n (**Credentials → Add credential → SMTP**), dane z panelu cyberfolks dla skrzynki:
użytkownik `info@medytuj.app`, hasło skrzynki, host serwera poczty, port **465**, **SSL/TLS** włączone.

Potwierdzenie dla nadawcy nie zawiera nic z formularza, nawet imienia: idzie na adres wpisany przez kogokolwiek,
więc treść od użytkownika pozwoliłaby rozsyłać przez nie spam. Ma też ustawione „continue on error”,
żeby nieudane potwierdzenie nie zamieniło przyjętego zgłoszenia w błąd na stronie.

Nie eksportuj workflow z przypiętymi danymi (pinData): zawierają nagłówek z tokenem i dane osoby z formularza.

1. Węzeł **Webhook**: metoda **POST**, **Authentication: Header Auth**. W poświadczeniu podaj nazwę nagłówka
   `Authorization` i jako wartość sam token, bez `Bearer`. Token wygenerujesz poleceniem `openssl rand -hex 32`.
2. n8n ma odpowiedzieć dopiero po wysłaniu maila. Wtedy błąd w workflow wraca do formularza jako komunikat
   o nieudanej wysyłce. Masz dwa sposoby:
   - **Respond: Using 'Respond to Webhook' Node** i węzeł **Respond to Webhook** na samym końcu, po mailach
     (tak jak w movealab, odpowiedź `{"status":"ok"}`),
   - albo **Respond: When Last Node Finishes**.

   Worker uznaje za sukces każdą odpowiedź 2xx. Przy **Immediately** formularz pokaże sukces nawet wtedy,
   gdy mail nie wyjdzie.
3. Węzeł wysyłki maila (Send Email przez SMTP albo Gmail):
   - nadawca: stały adres serwisu, nigdy adres z formularza (inaczej mail nie przejdzie SPF i DMARC),
   - **Reply-To**: `{{ $json.body.replyTo }}`, żeby „Odpowiedz” trafiało do osoby z formularza,
   - temat: `{{ $json.body.subject }}`,
   - treść HTML tylko z pól `html.*`, np. `{{ $json.body.html.message }}`. Worker już je escapuje.
     Surowe `message` czy `name` w szablonie HTML pozwoliłyby wstrzyknąć do maila kod z formularza.
4. Workflow musi być **aktywny**. Do Workera wpisujesz adres produkcyjny (`/webhook/…`), nie testowy (`/webhook-test/…`).

Gdy między Webhookiem a mailem są inne węzły, zamiast `$json.body` użyj `$('Webhook').item.json.body`.

Co dostaje webhook:

```json
{
  "formId": "contact",
  "submissionId": "0f8c…-uuid",
  "submittedAt": "2026-11-04T12:00:00.000Z",
  "name": "Anna Kowalska",
  "email": "anna@example.com",
  "phone": "",
  "message": "Treść wiadomości\nz końcami linii",
  "consent": true,
  "consentText": "Zgadzam się na przetwarzanie moich danych z formularza, żeby otrzymać odpowiedź na wiadomość.",
  "subject": "Wiadomość ze strony medytuj.app: Anna Kowalska",
  "replyTo": "anna@example.com",
  "html": {
    "name": "Anna Kowalska",
    "email": "anna@example.com",
    "phone": "",
    "message": "Treść wiadomości<br>z końcami linii"
  }
}
```

`submissionId` jest stałe dla jednej wiadomości, także gdy ktoś po błędzie kliknie „Wyślij” ponownie.
Jeśli zapisujesz zgłoszenia (arkusz, CRM), możesz po nim odsiać duplikaty.

Zgoda przy formularzu jest obowiązkowa: bez zaznaczenia Worker odrzuca zgłoszenie. `consentText` to treść zgody
w chwili wysłania (stała `CONTACT_CONSENT_TEXT` w `src/lib/contact-form.js`). Jeśli zapisujesz zgłoszenia,
zachowaj ją razem z `submittedAt` jako dowód zgody.

### Sekrety w Cloudflare

Wartości trzymasz lokalnie w `.dev.vars` (wzór w `.dev.vars.example`, plik jest w `.gitignore`). Token wygenerujesz
poleceniem `openssl rand -hex 32`. Do Cloudflare wgrywasz je prosto z pliku, bez kopiowania tokenu przez schowek:

```bash
grep '^CONTACT_WEBHOOK_URL=' .dev.vars | cut -d= -f2- | npx wrangler secret put CONTACT_WEBHOOK_URL
grep '^CONTACT_WEBHOOK_TOKEN=' .dev.vars | cut -d= -f2- | npx wrangler secret put CONTACT_WEBHOOK_TOKEN
npx wrangler secret list   # same nazwy, bez wartości
```

Sekret działa od razu, bez ponownego wdrożenia. Jeśli w n8n nagłówek nazywa się inaczej niż `Authorization`,
ustaw też `CONTACT_WEBHOOK_HEADER`.

Limit wysyłek (`ratelimits`) i logi (`observability`) zakłada `npm run deploy` na podstawie `wrangler.jsonc`.
W panelu Cloudflare nie trzeba ich ustawiać.

### Test lokalny

```bash
cp .dev.vars.example .dev.vars   # uzupełnij adres i token
npm run preview                  # http://localhost:8787, formularz na dole strony
```

W `npm run dev` (sam Vite) endpointu nie ma, więc formularz zawsze pokaże błąd.

### Zabezpieczenia

- Worker sprawdza każde pole tym samym schematem co przeglądarka (`src/lib/contact-form.js`), odrzuca pola
  spoza listy i ciało większe niż 16 KB.
- Imię i nazwisko przyjmuje tylko litery, spacje, kropkę, myślnik i apostrof. Pola jednoliniowe nie mogą
  zawierać końców linii, więc nie da się nimi dopisać odbiorców w nagłówkach maila.
- Przyjmuje tylko JSON z nagłówkiem `Origin` tej samej domeny, czyli nie z formularza na cudzej stronie.
- Limit 3 wysyłek na minutę z jednego adresu IP (`ratelimits` w `wrangler.jsonc`).
- Pole-pułapka (honeypot) i minimalny czas wypełnienia (3 s). Botowi Worker odpowiada sukcesem,
  ale nic nie przekazuje do n8n.
- Przeglądarka blokuje drugie wysłanie tej samej wiadomości (podwójne kliknięcie, Enter) i wyłącza przycisk
  do końca wysyłki.

### Gdy formularz pokazuje błąd

Logi: panel Cloudflare → **Workers & Pages** → `medytuj` → **Logs** (albo `npx wrangler tail`).

| Wpis w logach | Przyczyna |
| --- | --- |
| `brak zmiennych środowiskowych` | brak sekretu `CONTACT_WEBHOOK_URL` lub `CONTACT_WEBHOOK_TOKEN` |
| `webhook odpowiedział 403` | token albo nazwa nagłówka nie zgadza się z Header Auth w n8n |
| `webhook odpowiedział 404` | workflow nieaktywny albo adres testowy `/webhook-test/` zamiast `/webhook/` |
| `webhook odpowiedział 500` | błąd w workflow, np. wysyłki maila. Szczegóły w n8n → **Executions** |
| `nie udało się połączyć z webhookiem` | zły adres, n8n nie działa albo odpowiada dłużej niż 10 s |

## Kolejne wdrożenia

```bash
npm run deploy
```

Powrót do poprzedniej wersji: `npx wrangler rollback` albo panel → **Workers & Pages** → `medytuj` → **Deployments**.

## Gdy coś nie działa

| Objaw | Przyczyna i naprawa |
| --- | --- |
| Domena nie odpowiada wcale, `dig medytuj.app` daje `SERVFAIL` | DNSSEC: stary DS z nazwa.pl wciąż w rejestrze albo w pamięci resolwerów. Sprawdź `dig +short DS medytuj.app @ns-tld1.charlestonroadregistry.com`. Jeśli rekord nadal tam jest godzinę po zmianie delegacji, poproś obsługę nazwa.pl o jego usunięcie. |
| `npm run deploy`: rekord już istnieje | Usuń A/AAAA/CNAME dla `medytuj.app` lub `www` w DNS → Records. |
| `npm run deploy`: strefa nie znaleziona | Domena nie jest jeszcze **Active** albo `wrangler login` zalogował na inne konto (`npx wrangler whoami`). |
| Błąd certyfikatu zaraz po wdrożeniu | Certyfikat jeszcze się wystawia. Poczekaj kilkanaście minut. |
| Element strony nie ładuje się, w konsoli błąd CSP | Nowy zewnętrzny zasób. Dopisz jego domenę w `public/_headers` i wdróż ponownie. |
| Maile na `info@` nie dochodzą | Krok 9: MX nie może wskazywać `medytuj.app`, a rekord A `mail` musi być **DNS only**. |
| Maile z formularza lądują w spamie | Krok 9, wariant C: sprawdź SPF i DKIM w „Pokaż oryginał” w Gmailu. Nadawca w n8n musi być `info@medytuj.app` i wysyłać przez SMTP tej skrzynki. |
