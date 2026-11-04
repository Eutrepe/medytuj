import React from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { ArrowLeft } from 'lucide-react';
import { motion } from 'framer-motion';

const LOGO_URL = "/images/logo.png";

const P = ({ children }) => <p className="leading-relaxed text-[#000000]/75 mb-4 text-[15px]">{children}</p>;
const H2 = ({ children }) => <h2 className="text-base font-semibold text-[#000000] mt-10 mb-3">{children}</h2>;
const Sub = ({ children }) => <p className="text-[14px] font-medium text-[#000000]/60 mt-4 mb-1">{children}</p>;

export default function UsuwanieKonta() {
  return (
    <div className="min-h-screen bg-white">
      <header className="bg-white border-b border-[#f7b7d6]/20 sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link to={createPageUrl("Home")} className="flex items-center gap-3">
            <img src={LOGO_URL} alt="Medytuj" className="h-8 w-auto" />
            <span className="text-lg font-light text-[#000000]">Medytuj</span>
          </Link>
          <Link to={createPageUrl("Home")} className="flex items-center gap-2 text-[#000000]/60 hover:text-[#f46da0] transition-colors text-sm">
            <ArrowLeft className="w-4 h-4" />
            Wróć do strony głównej
          </Link>
        </div>
      </header>

      <motion.main
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-4xl mx-auto px-6 py-16"
      >
        <h1 className="text-3xl md:text-4xl font-light text-[#000000] mb-3" style={{ letterSpacing: '-0.02em' }}>
          Usuwanie konta w aplikacji Medytuj
        </h1>
        <p className="text-[15px] text-[#000000]/50 font-light mb-2">
          Szczegółowa instrukcja usunięcia konta oraz informacje o Twoich prawach wynikających z RODO i polskiego prawa ochrony danych osobowych.
        </p>
        <p className="text-[13px] text-[#000000]/35 font-light mb-10">Ostatnia aktualizacja: 12 marca 2026 r.</p>

        <P>Masz pełne prawo do usunięcia swojego konta i wszystkich powiązanych z nim danych osobowych w dowolnym momencie. Prawo to wynika z art. 17 Rozporządzenia Parlamentu Europejskiego i Rady (UE) 2016/679 (RODO), znanego jako „prawo do bycia zapomnianym", oraz z przepisów ustawy z dnia 10 maja 2018 r. o ochronie danych osobowych (Dz.U. 2018 poz. 1000 ze zm.).</P>

        <H2>I. Sposoby usunięcia konta</H2>
        <P>Udostępniamy dwie równoważne metody usunięcia konta. Obie prowadzą do tego samego rezultatu — trwałego usunięcia Twojego konta i powiązanych danych osobowych.</P>

        <Sub>Sposób 1 — Samodzielne usunięcie konta w aplikacji</Sub>
        <P>Najszybszy sposób usunięcia konta. Możesz to zrobić w kilku prostych krokach:</P>
        <ol className="list-decimal pl-6 space-y-2 text-[#000000]/75 text-[15px] mb-6">
          <li>Otwórz aplikację Medytuj na swoim urządzeniu mobilnym.</li>
          <li>Przejdź do zakładki „Profil" (dostępnej w dolnym menu aplikacji).</li>
          <li>Przewiń ekran na sam dół strony profilu.</li>
          <li>Naciśnij przycisk „Usuń konto".</li>
          <li>Potwierdź swoją decyzję w oknie potwierdzenia. Twoje konto wraz ze wszystkimi danymi zostanie trwale usunięte.</li>
        </ol>

        <Sub>Sposób 2 — Żądanie usunięcia konta drogą e-mailową</Sub>
        <P>Jeśli nie masz dostępu do aplikacji lub wolisz złożyć żądanie pisemnie, możesz to zrobić wysyłając wiadomość e-mail:</P>
        <ol className="list-decimal pl-6 space-y-2 text-[#000000]/75 text-[15px] mb-4">
          <li>Wyślij wiadomość e-mail na adres: <a href="mailto:info@medytuj.app" className="text-[#f46da0] hover:underline">info@medytuj.app</a></li>
          <li>W temacie wiadomości wpisz: „Żądanie usunięcia konta".</li>
          <li>W treści wiadomości podaj adres e-mail, na który zarejestrowane jest Twoje konto w aplikacji Medytuj, oraz wyraźne oświadczenie, że żądasz usunięcia konta i wszystkich powiązanych danych osobowych.</li>
        </ol>
        <P>Administrator — Justyna Goryluk — jest zobowiązany rozpatrzyć Twoje żądanie i udzielić odpowiedzi bez zbędnej zwłoki, nie później niż w terminie jednego miesiąca od otrzymania żądania (zgodnie z art. 12 ust. 3 RODO). W uzasadnionych przypadkach termin ten może zostać przedłużony o kolejne dwa miesiące, o czym zostaniesz poinformowany/a.</P>

        <div className="bg-[#fff8fb] border border-[#f7b7d6]/30 rounded-2xl p-5 my-6">
          <p className="text-sm font-semibold text-[#f46da0] mb-3">Wzór wiadomości e-mail:</p>
          <p className="text-sm text-[#000000]/60 mb-1 font-medium">Temat: Żądanie usunięcia konta</p>
          <p className="text-sm text-[#000000]/70 leading-relaxed whitespace-pre-line">{`Szanowni Państwo,
na podstawie art. 17 RODO niniejszym żądam usunięcia mojego konta w aplikacji Medytuj oraz wszystkich powiązanych z nim danych osobowych. Moje konto jest zarejestrowane na adres e-mail: [Twój adres e-mail].

Z poważaniem,
[Twoje imię i nazwisko]`}</p>
        </div>

        <P>Możesz również przesłać żądanie usunięcia konta listownie na adres siedziby Administratora: ul. Chmielna 2/31, 00-020 Warszawa.</P>

        <H2>II. Jakie dane zostaną usunięte</H2>
        <P>Wszystkie Twoje dane osobowe są usuwane natychmiast po usunięciu konta. Administrator nie przechowuje żadnych danych po realizacji żądania usunięcia — proces jest automatyczny i nieodwracalny.</P>
        <P>Po usunięciu konta Administrator natychmiast i trwale usunie następujące dane osobowe powiązane z Twoim kontem:</P>
        <ul className="list-disc pl-6 space-y-2 text-[#000000]/75 text-[15px] mb-4">
          <li>imię i nazwisko,</li>
          <li>adres e-mail podany przy rejestracji,</li>
          <li>numer telefonu (jeśli został podany),</li>
          <li>historię korzystania z aplikacji Medytuj (w tym dane o sesjach medytacyjnych),</li>
          <li>preferencje dotyczące personalizacji medytacji (tematyka, nastrój, cel praktyki),</li>
          <li>dane analityczne przypisane do Twojego konta (adres IP, identyfikator urządzenia, dane o lokalizacji),</li>
          <li>subskrypcję Newslettera (Twój adres e-mail zostanie usunięty z listy mailingowej).</li>
        </ul>
        <P>Treści rozmów prowadzonych w ramach czatu AI (z modelem Claude Haiku 4.5 firmy Anthropic, Inc.) oraz nagrania głosowe generowane przez ElevenLabs, Inc. są przekazywane w formie zanonimizowanej i usuwane automatycznie niezwłocznie po ich wygenerowaniu — nie podlegają one długoterminowemu przechowywaniu.</P>

        <H2>III. Skutki usunięcia konta</H2>
        <P>Usunięcie konta w aplikacji Medytuj jest nieodwracalne i wiąże się z następującymi konsekwencjami:</P>
        <ul className="list-disc pl-6 space-y-2 text-[#000000]/75 text-[15px] mb-4">
          <li>utrata dostępu do wszystkich medytacji, w tym medytacji spersonalizowanych,</li>
          <li>utrata historii sesji medytacyjnych i postępów,</li>
          <li>automatyczne anulowanie aktywnej subskrypcji (o ile obowiązuje),</li>
          <li>usunięcie adresu e-mail z listy subskrybentów Newslettera,</li>
          <li>brak możliwości odzyskania danych po ich trwałym usunięciu.</li>
        </ul>
        <div className="bg-[#fff8fb] border border-[#f7b7d6]/30 rounded-2xl p-5 my-4">
          <p className="text-sm font-semibold text-[#f46da0] mb-2">Ważne:</p>
          <p className="text-sm text-[#000000]/70 leading-relaxed">Jeżeli Twoja subskrypcja została opłacona przez Apple App Store lub Google Play Store, samo usunięcie konta w aplikacji Medytuj nie anuluje automatycznie płatności cyklicznej w sklepie z aplikacjami. Aby uniknąć dalszych obciążeń, musisz samodzielnie anulować subskrypcję w ustawieniach swojego konta Apple ID lub konta Google.</p>
        </div>

        <H2>IV. Twoje prawa wynikające z RODO</H2>
        <P>W związku z usuwaniem konta i przetwarzaniem Twoich danych osobowych przysługują Ci następujące prawa, wynikające bezpośrednio z RODO:</P>
        <ul className="list-disc pl-6 space-y-3 text-[#000000]/75 text-[15px] mb-4">
          <li><strong className="text-[#000000]">Prawo do usunięcia danych (art. 17 RODO)</strong> — prawo do żądania niezwłocznego usunięcia dotyczących Cię danych osobowych („prawo do bycia zapomnianym").</li>
          <li><strong className="text-[#000000]">Prawo dostępu do danych (art. 15 RODO)</strong> — przed usunięciem konta możesz zażądać informacji o tym, jakie Twoje dane są przetwarzane.</li>
          <li><strong className="text-[#000000]">Prawo do przenoszenia danych (art. 20 RODO)</strong> — masz prawo otrzymać swoje dane w ustrukturyzowanym, powszechnie używanym formacie nadającym się do odczytu maszynowego, zanim konto zostanie usunięte.</li>
          <li><strong className="text-[#000000]">Prawo do ograniczenia przetwarzania (art. 18 RODO)</strong> — możesz zażądać ograniczenia przetwarzania danych na czas rozpatrywania Twojego żądania.</li>
          <li><strong className="text-[#000000]">Prawo do złożenia skargi</strong> — jeżeli uważasz, że Twoje dane są przetwarzane niezgodnie z prawem, masz prawo złożyć skargę do Prezesa Urzędu Ochrony Danych Osobowych (PUODO), ul. Stawki 2, 00-193 Warszawa, strona internetowa: <a href="https://uodo.gov.pl" target="_blank" rel="noopener noreferrer" className="text-[#f46da0] hover:underline">uodo.gov.pl</a>.</li>
        </ul>

        <H2>V. Podstawa prawna</H2>
        <P>Prawo do usunięcia danych osobowych oraz obowiązki Administratora w tym zakresie wynikają z następujących aktów prawnych:</P>
        <ul className="list-disc pl-6 space-y-2 text-[#000000]/75 text-[15px] mb-4">
          <li>Rozporządzenie Parlamentu Europejskiego i Rady (UE) 2016/679 z dnia 27 kwietnia 2016 r. (RODO) — w szczególności art. 12, art. 15–20 oraz art. 17,</li>
          <li>Ustawa z dnia 10 maja 2018 r. o ochronie danych osobowych (Dz.U. 2018 poz. 1000 ze zm.),</li>
          <li>Ustawa z dnia 18 lipca 2002 r. o świadczeniu usług drogą elektroniczną (Dz.U. 2002 nr 144 poz. 1204 ze zm.),</li>
          <li>Ustawa z dnia 12 lipca 2024 r. – Prawo komunikacji elektronicznej (Dz.U. 2024 poz. 1221) — w zakresie komunikacji elektronicznej.</li>
        </ul>

        <H2>VI. Dane kontaktowe Administratora</H2>
        <ul className="space-y-2 text-[#000000]/75 text-[15px] mb-6">
          <li><strong className="text-[#000000]">Administrator danych osobowych:</strong> Justyna Goryluk</li>
          <li><strong className="text-[#000000]">Adres:</strong> ul. Chmielna 2/31, 00-020 Warszawa</li>
          <li><strong className="text-[#000000]">NIP:</strong> 6112706180</li>
          <li><strong className="text-[#000000]">REGON:</strong> 52631311100000</li>
          <li><strong className="text-[#000000]">E-mail:</strong> <a href="mailto:info@medytuj.app" className="text-[#f46da0] hover:underline">info@medytuj.app</a></li>
          <li><strong className="text-[#000000]">Strona internetowa:</strong> <a href="https://medytuj.app" target="_blank" rel="noopener noreferrer" className="text-[#f46da0] hover:underline">medytuj.app</a></li>
        </ul>
        <P>W przypadku jakichkolwiek pytań dotyczących usunięcia konta lub przetwarzania Twoich danych osobowych, skontaktuj się z nami pod adresem <a href="mailto:info@medytuj.app" className="text-[#f46da0] hover:underline">info@medytuj.app</a>. Odpowiemy na Twoje zapytanie bez zbędnej zwłoki, nie później niż w terminie jednego miesiąca.</P>
      </motion.main>

      <footer className="bg-[#fafafa] border-t border-[#f7b7d6]/20 py-8">
        <div className="max-w-4xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-[#000000]/50">
            © {new Date().getFullYear()} Medytuj. Wszystkie prawa zastrzeżone.
          </p>
          <div className="flex gap-6">
            <Link to={createPageUrl("Regulamin")} className="text-sm text-[#000000]/60 hover:text-[#f46da0] transition-colors">
              Regulamin
            </Link>
            <Link to={createPageUrl("PolitykaPrywatnosci")} className="text-sm text-[#000000]/60 hover:text-[#f46da0] transition-colors">
              Polityka prywatności
            </Link>
            <Link to="/usuwanie-konta" className="text-sm text-[#f46da0]">
              Usuwanie konta
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}