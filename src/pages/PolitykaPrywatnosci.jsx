import React from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { ArrowLeft } from 'lucide-react';
import { motion } from 'framer-motion';

const LOGO_URL = "/images/logo.png";

const P = ({ children }) => <p className="leading-relaxed text-[#000000]/75 mb-4 text-[15px]">{children}</p>;
const H2 = ({ children }) => <h2 className="text-base font-semibold text-[#000000] mt-10 mb-3">{children}</h2>;
const H3 = ({ children }) => <h3 className="font-semibold text-[#000000] mt-6 mb-2 text-[14px] uppercase tracking-wide">{children}</h3>;
const Sub = ({ children }) => <p className="text-[14px] font-medium text-[#000000]/60 mt-4 mb-1">{children}</p>;

export default function PolitykaPrywatnosci() {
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
        <h1 className="text-3xl md:text-4xl font-light text-[#000000] mb-10" style={{ letterSpacing: '-0.02em' }}>
          Polityka Prywatności
        </h1>

        <P>Drogi Użytkowniku!</P>
        <P>Przepisy prawa nakładają na nas obowiązek poinformowania Cię o tym, jak przetwarzamy Twoje dane osobowe. Wszystkie informacje zawarliśmy poniżej. Staraliśmy się zrobić to w jak najbardziej przystępny i zrozumiały sposób. Jeśli jednak masz jeszcze wątpliwości w tym temacie skontaktuj się z nami wysyłając wiadomość e-mail na adres: <a href="mailto:info@medytuj.app" className="text-[#f46da0] hover:underline">info@medytuj.app</a> lub list na adres: ul. Chmielna 2/31, 02-020 Warszawa.</P>
        <P>Pamiętaj, że w każdej chwili możesz usunąć wszystkie swoje dane z aplikacji Medytuj. Możesz to zrobić bezpośrednio w aplikacji w zakładce Profil (opcja „Usuń konto" znajduje się na samym dole) bądź też prosząc nas o to drogą mailową, wysyłając swoją prośbę na adres <a href="mailto:info@medytuj.app" className="text-[#f46da0] hover:underline">info@medytuj.app</a>.</P>
        <P>Rejestracja konta w aplikacji Medytuj jest równoznaczna z wyrażeniem zgody na otrzymywanie newslettera drogą elektroniczną na podany podczas rejestracji adres e-mail. Newsletter może zawierać treści edukacyjne, informacje dotyczące funkcjonowania aplikacji, nowości, a także materiały związane z uważnością, zdrowiem psychicznym i rozwojem osobistym. Użytkownik może w każdej chwili zrezygnować z otrzymywania newslettera, korzystając z linku rezygnacji znajdującego się w każdej wiadomości e-mail lub kontaktując się z Administratorem danych.</P>

        <H2>I. DEFINICJE</H2>
        <ul className="space-y-3 text-[#000000]/75 text-[15px] mb-6">
          <li><strong className="text-[#000000]">Administrator/My</strong> – Administratorem Twoich Danych osobowych jesteśmy my, czyli Justyna Goryluk, prowadząca działalność gospodarczą pod adresem ul. Chmielna 2/31, 02-020 Warszawa, NIP: 6112706180, REGON: 52631311100000;</li>
          <li><strong className="text-[#000000]">Aplikacja Medytuj</strong> – aplikacja Medytuj dostępna w [AppStore / Play Store], której właścicielem i twórcą jest Administrator;</li>
          <li><strong className="text-[#000000]">Dane osobowe/Dane</strong> – informacje identyfikujące Ciebie lub sprawiające, że posiadając te informacje można Ciebie bezpośrednio lub pośrednio zidentyfikować, np. Twoje imię i nazwisko, numer telefonu, adres e-mail;</li>
          <li><strong className="text-[#000000]">Newsletter</strong> – usługa polegająca na przesyłaniu przez nas na podany przez Ciebie adres poczty elektronicznej (e-mail) wiadomości zawierających informacje dotyczące podejmowanych przez nas działań. Informacje mogą zawierać treści promocyjne lub handlowe;</li>
          <li><strong className="text-[#000000]">Państwa Trzecie</strong> – zdefiniowane w pkt. V Polityki Prywatności;</li>
          <li><strong className="text-[#000000]">Polityka</strong> – ten dokument, czyli Polityka Prywatności;</li>
          <li><strong className="text-[#000000]">Regulamin</strong> – regulamin świadczenia przez nas usług drogą elektroniczną, który jest zamieszczony na naszej stronie internetowej: https://medytuj.app;</li>
          <li><strong className="text-[#000000]">RODO</strong> – akt prawny ustanawiający jednolite zasady przetwarzania danych osobowych w całej Unii Europejskiej, którego dokładny tytuł brzmi: Rozporządzenie Parlamentu Europejskiego i Rady (UE) 2016/679 z dnia 27 kwietnia 2016 r. w sprawie ochrony osób fizycznych w związku z przetwarzaniem danych osobowych i w sprawie swobodnego przepływu takich danych oraz uchylenia dyrektywy 95/46/WE (ogólne rozporządzenie o ochronie danych);</li>
          <li><strong className="text-[#000000]">Strona</strong> – strona internetowa, którą prowadzimy pod adresem: https://medytuj.app oraz Aplikacja Medytuj, która zawiera tę samą treść co nasza strona.</li>
        </ul>

        <H2>II. JAKIE DANE OSOBOWE ZBIERAMY</H2>
        <P>Większość Twoich danych osobowych, które posiadamy, mamy bezpośrednio od Ciebie – podajesz je nam, kiedy wykupujesz subskrypcję naszych medytacji, zapisujesz się na Newsletter, przeglądasz naszą Stronę lub przekazujesz nam korespondując z nami.</P>
        <P>Przetwarzamy Twoje następujące dane: imię i nazwisko, adres e-mail, numer telefonu. W wyjątkowych przypadkach, jeśli za subskrypcję płacisz tradycyjnym przelewem, uzyskujemy dostęp do Twojego numeru konta oraz adresu zamieszkania.</P>
        <P>Dodatkowo możemy zbierać informacje o tym, jak korzystasz z Internetu, jak często i jak długo korzystasz z Aplikacji Medytuj, jak korzystasz z naszych profili na serwisach społecznościowych, w tym Twój adres IP, dane o lokalizacji, identyfikator Twojego urządzenia, na którym masz zainstalowaną Aplikację Medytuj. Dane te możemy łączyć z innymi Twoimi danymi, które posiadamy, przede wszystkim w celu analiz i tworzenia statystyk na nasze wewnętrzne potrzeby, wsparcia obsługi klienta, ulepszania naszych usług oraz w celach marketingowych.</P>

        <H2>III. PRZETWARZANIE DANYCH OSOBOWYCH</H2>
        <P>Przetwarzamy Twoje Dane osobowe, kiedy jesteś z nami w interakcji – wykupujesz subskrypcję naszych medytacji, wchodzisz na naszą Stronę czy piszesz do nas. W tym punkcie Polityki zebraliśmy informacje o wszystkich sytuacjach, w których przetwarzamy Twoje dane. Dla każdej sytuacji wskazujemy, jaki jest nasz cel przetwarzania, jaka jest podstawa prawna, a także informujemy Cię, jak długo Twoje dane będą u nas.</P>
        <P>W ramach przetwarzania Twoich Danych osobowych możemy podejmować wobec nich następujące czynności: zbieranie, utrwalanie, organizowanie, przechowywanie, przeglądanie, wyświetlanie, wykorzystywanie, przesyłanie, udostępnianie, łączenie, ograniczanie, usuwanie oraz niszczenie.</P>

        <H3>a) GDY KONTAKTUJESZ SIĘ Z NAMI E-MAILOWO LUB PRZEZ ZAKŁADKĘ KONTAKT</H3>
        <Sub>Cele i podstawa prawna przetwarzania Twoich Danych osobowych:</Sub>
        <P>Kiedy kontaktujesz się z nami e-mailowo lub przez zakładkę „kontakt" przetwarzamy Twoje Dane osobowe, które wpisujesz do formularza. Robimy to, aby odpowiedzieć na Twoje zapytanie. Podstawą prawną przetwarzania jest niezbędność przetwarzania do wykonania umowy – świadczenia usługi zgodnie z Regulaminem (art. 6 ust. 1 lit b) RODO), a usługą jest w tym przypadku umożliwienie Ci kontaktu z nami przez naszą Stronę.</P>
        <P>Przetwarzamy Twoje Dane osobowe również w celu ewentualnej obrony przed roszczeniami na podstawie naszego uzasadnionego interesu (art. 6 ust. 1 lit. f) RODO). Polega on na obronie naszych praw. Dzieje się tak w sytuacji, gdybyś w związku z naszą odpowiedzią skierował do nas zarzuty lub roszczenia.</P>
        <P>Jeśli kontaktujesz się z nami w sprawie niezwiązanej ze świadczonymi przez nas usługami, podstawą prawną przetwarzania Twoich Danych osobowych jest nasz uzasadniony interes (art. 6 ust. 1 lit. f) RODO). Polega on na prowadzeniu z Tobą korespondencji. W takim przypadku przetwarzamy tylko Dane osobowe istotne dla sprawy, której dotyczy korespondencja.</P>
        <Sub>Dobrowolność podania Danych i konsekwencje ich niepodania:</Sub>
        <P>Podanie przez Ciebie Danych osobowych jest dobrowolne i nie jest wymogiem ustawowym, umownym ani warunkiem zawarcia umowy. Jednak niepodanie niektórych Danych osobowych (np. adresu e-mail) może uniemożliwić lub mocno utrudnić nam kontakt z Tobą i odpowiedź na Twoje pytanie.</P>
        <Sub>Okres przechowywania Danych osobowych:</Sub>
        <P>Twoje Dane osobowe będą przetwarzane przez czas niezbędny do udzielenia odpowiedzi, a po tym okresie przez czas wymagany przepisami (tj. przez okres określony przepisami dotyczącymi przedawnienia roszczeń).</P>

        <H3>b) GDY JESTEŚ NASZYM KLIENTEM – KORZYSTASZ Z NASZYCH MEDYTACJI</H3>
        <Sub>Cele i podstawa prawna przetwarzania Twoich Danych osobowych:</Sub>
        <P>Jeżeli jesteś naszym klientem przetwarzamy Twoje Dane osobowe w celu zawarcia i wykonania umowy oraz w celu porozumiewania się z Tobą. Przetwarzanie Twoich Danych osobowych jest niezbędne do wykonania umowy, której stroną jesteś lub do podjęcia działań na Twoje żądanie przed zawarciem umowy (m.in. 6 ust. 1 lit. b) RODO), m.in. jeśli piszesz do nas, aby o coś zapytać zanim zdecydujesz się na subskrypcję.</P>
        <P>Poza tym przetwarzamy Twoje Dane osobowe również w celu:</P>
        <ul className="list-disc pl-6 space-y-2 text-[#000000]/75 text-[15px] mb-4">
          <li>inicjowania kontaktu i utrzymywania relacji – na podstawie m.in. 6 ust. 1 lit. f) RODO (przetwarzanie jest niezbędne do celów wynikających z realizowanych przez nas prawnie uzasadnionych interesów, polegających m.in. na budowaniu portfolio klientów i udoskonalaniu naszych usług);</li>
          <li>wypełniania ciążących na nas obowiązków prawnych (w tym w celu realizowania przez nas obowiązków podatkowych i prowadzenia rachunkowości, rozpatrywania reklamacji) – na podstawie art. 6 ust. 1 lit. c) RODO;</li>
          <li>ustalania, dochodzenia lub obrony przed ewentualnymi roszczeniami – na podstawie art. 6 ust. 1 lit. f) RODO (przetwarzanie jest niezbędne do celów wynikających z realizowanych przez nas prawnie uzasadnionych interesów, polegających na obronie naszych praw).</li>
        </ul>
        <Sub>Dobrowolność podania Danych i konsekwencje ich niepodania:</Sub>
        <P>Podanie przez Ciebie Danych osobowych jest wymogiem umownym oraz warunkiem zawarcia i wykonania umowy i jest dobrowolne. Konsekwencją niepodania Danych osobowych jest brak możliwości zawarcia umowy.</P>
        <Sub>Okres przechowywania Danych osobowych:</Sub>
        <P>Twoje Dane osobowe będą przez nas przetwarzane przez czas trwania umowy (przez okres subskrypcji), a po jej zakończeniu – przez okres wymagany przepisami (w tym przez okres określony przepisami dotyczącymi przedawnienia roszczeń).</P>

        <H3>c) GDY ZAPISAŁAŚ / ZAPISAŁEŚ SIĘ NA NEWSLETTER</H3>
        <Sub>Cele i podstawa prawna przetwarzania Twoich danych osobowych:</Sub>
        <P>Przetwarzamy Twoje dane osobowe w celu przesyłania Ci naszego Newslettera. Podstawą prawną przetwarzania jest w tym przypadku jego niezbędność do wykonania umowy, której stałeś się stroną (art. 6 ust. 1 lit. b) RODO) w momencie, kiedy zapisałeś/łaś się na Newsletter i zaakceptowałeś/aś Regulamin.</P>
        <P>System, który obsługuje Newsletter zapamiętuje Twój adres IP, z którego korzystałeś zapisując się do Newslettera. Ponadto określa Twoją przybliżoną lokalizację i śledzi w jaki sposób postępujesz z wysyłanymi do Ciebie wiadomościami, np. które wiadomości otworzyłeś/łaś, w których kliknęłaś/eś w linki itp. W celu lepszego zarządzania Newsletterem możemy przetwarzać te Dane, aby dostosowywać Newsletter do Twoich indywidualnych potrzeb związanych z naszymi medytacjami. Takie profilowanie nie skutkuje podejmowaniem decyzji wywołującej skutki prawne ani nie wpływa na Ciebie w podobnie istotny sposób.</P>
        <P>W każdej chwili możesz wypisać się z Newslettera klikając w link podany w każdym e-mailu: „tutaj możesz się niezawodnie wypisać".</P>
        <Sub>Dobrowolność podania Danych i konsekwencje ich niepodania:</Sub>
        <P>Podanie przez Ciebie Danych osobowych, a w szczególności Twojego adresu e-mail, jest warunkiem zawarcia umowy. Jeśli go nie podasz uniemożliwi nam to wysyłanie Ci Newslettera.</P>
        <Sub>Okres przechowywania danych osobowych:</Sub>
        <P>Twoje Dane osobowe będą przetwarzane do momentu rezygnacji przez Ciebie z Newslettera lub do czasu, kiedy przestaniemy wysyłać Newsletter.</P>

        <H3>d) GDY KORZYSTASZ Z NASZYCH PROFILI NA PORTALACH SPOŁECZNOŚCIOWYCH (Facebook, Instagram, YouTube)</H3>
        <Sub>Cele i podstawa prawna przetwarzania Twoich Danych osobowych:</Sub>
        <P>Przetwarzamy Twoje Dane osobowe, które zostały ujawnione przez Ciebie na naszych profilach na Facebooku, Instagramie czy YouTube (np. imię i nazwisko, pseudonim, treść komentarza, reakcje na Stronę lub treści na niej zamieszczane – polubienia, obserwowanie i powiadomienia). Dane osobowe przetwarzamy w celu:</P>
        <ul className="list-disc pl-6 space-y-2 text-[#000000]/75 text-[15px] mb-4">
          <li>umożliwienia Ci aktywności na naszych profilach;</li>
          <li>aktywnego prowadzenia naszych profili, w tym udzielania odpowiedzi na Twoje komentarze, przekazywania informacji o naszych wydarzeniach, produktach lub promocjach;</li>
          <li>statystycznych i analitycznych;</li>
          <li>ewentualnej obrony przed roszczeniami.</li>
        </ul>
        <P>Podstawą przetwarzania Twoich Danych osobowych jest nasz uzasadniony interes (art. 6 ust. 1 lit. f) RODO). Polega on na prowadzeniu naszych profili na Facebooku, Instagramie czy YouTube, które pokazują naszą działalność, oferowane przez nas produkty oraz na obronie naszych praw.</P>
        <Sub>Dobrowolność podania Danych osobowych i konsekwencje ich niepodania:</Sub>
        <P>Podanie Danych osobowych jest dobrowolne i nie jest wymogiem ustawowym ani umownym.</P>
        <Sub>Okres przechowywania Danych osobowych:</Sub>
        <P>Twoje Dane osobowe będą przetwarzane zgodnie z postanowieniami wskazanymi w politykach prywatności poszczególnych portali społecznościowych. Wszystkie informacje znajdziesz pod poniższymi linkami:</P>
        <ul className="space-y-1 text-[15px] mb-4">
          <li><a href="https://www.facebook.com/privacy/explanation" target="_blank" rel="noopener noreferrer" className="text-[#f46da0] hover:underline">Facebook – https://www.facebook.com/privacy/explanation</a></li>
          <li><a href="https://help.instagram.com/519522125107875" target="_blank" rel="noopener noreferrer" className="text-[#f46da0] hover:underline">Instagram – https://help.instagram.com/519522125107875</a></li>
          <li><a href="https://www.youtube.com/t/terms_dataprocessing" target="_blank" rel="noopener noreferrer" className="text-[#f46da0] hover:underline">YouTube – https://www.youtube.com/t/terms_dataprocessing</a></li>
        </ul>
        <P>Na Stronie używamy wtyczek i przycisków udostępnianych przez portale społecznościowe: Facebook, Instagram, YouTube.</P>
        <P>Wchodząc na Stronę Twoja przeglądarka wysyła informację do portali o tym, że ją odwiedziłaś/eś. Wtyczki i przyciski są częścią portali społecznościowych, dlatego Twoje wejście powoduje, że przeglądarka wysyła informację o żądaniu pobrania zawartości danego portalu społecznościowego do Strony.</P>
        <P>Administratorzy serwisów mogą gromadzić informacje na Twój temat i wykorzystywać te informacje, aby dopasowywać do Ciebie warunki korzystania ze Strony. Mogą również wykorzystywać te informacje w swoich własnych celach, np. optymalizacja własnych działań, dopasowywania do Ciebie produktów czy usług.</P>
        <P>Nawet jak nie jesteś zalogowany na portalu społecznościowym, przeglądarka może wysyłać zestaw informacji do administratorów portali społecznościowych. Zestaw informacji jest ograniczony w porównaniu do tego co jest przekazywane, gdy jesteś zalogowany na portalach społecznościowych.</P>
        <P>Szczegółowe informacje znajdują się w regulaminach i politykach prywatności tych portali społecznościowych, do których linki wskazaliśmy powyżej.</P>

        <H3>e) GDY KORZYSTASZ Z MEDYTACJI PERSONALIZOWANYCH Z WYKORZYSTANIEM NARZĘDZI AI</H3>
        <Sub>Cele i podstawa prawna przetwarzania Twoich Danych osobowych:</Sub>
        <P>W ramach Aplikacji Medytuj oferujemy usługę tworzenia spersonalizowanych medytacji z wykorzystaniem narzędzi sztucznej inteligencji (AI). W tym celu przetwarzamy dane, które dobrowolnie udostępniasz nam podczas konfigurowania personalizacji, takie jak: preferencje dotyczące tematyki medytacji, aktualny nastrój, cel praktyki, imię oraz inne informacje wprowadzone przez Ciebie. Dane te są przekazywane do narzędzi AI w celu wygenerowania indywidualnie dostosowanych treści medytacyjnych.</P>
        <P>Podstawą prawną przetwarzania jest wykonanie umowy, której stroną jesteś (art. 6 ust. 1 lit. b) RODO). W zakresie, w jakim dobrowolnie przekazujesz informacje dotyczące stanu zdrowia psychicznego lub emocjonalnego, podstawą prawną przetwarzania jest Twoja wyraźna zgoda (art. 9 ust. 2 lit. a) RODO).</P>
        <P>Twoje dane mogą być przekazywane do zewnętrznych dostawców narzędzi AI (np. OpenAI lub innych podmiotów świadczących usługi generatywnej sztucznej inteligencji), z którymi Administrator zawarł stosowne umowy powierzenia przetwarzania danych lub umowy oparte na standardowych klauzulach umownych, zapewniające odpowiedni poziom ochrony Twoich danych osobowych zgodny z wymogami RODO.</P>
        <Sub>Dostawcy technologii AI – informacja o stosowanych modelach:</Sub>
        <P>Treść rozmów prowadzonych w ramach funkcji czatu jest przekazywana do następujących zewnętrznych dostawców technologii AI, z którymi Administrator zawarł stosowne umowy powierzenia przetwarzania danych lub umowy oparte na standardowych klauzulach umownych:</P>
        <ul className="list-disc pl-6 space-y-2 text-[#000000]/75 text-[15px] mb-4">
          <li><strong className="text-[#000000]">Anthropic, Inc.</strong> – model językowy Claude Haiku 4.5 – w celu prowadzenia konwersacji w chacie i generowania odpowiedzi,</li>
          <li><strong className="text-[#000000]">ElevenLabs, Inc.</strong> – w celu generowania głosowych nagrań Medytacji Spersonalizowanych.</li>
        </ul>
        <Sub>Anonimizacja i usuwanie danych z czatu:</Sub>
        <P>Treść prowadzonej przez Ciebie rozmowy (czatu) jest przekazywana do ww. dostawców wyłącznie w formie zanonimizowanej – bez Twojego imienia, nazwiska, adresu e-mail ani żadnych innych danych umożliwiających Twoją identyfikację. Dane te są automatycznie i trwale usuwane niezwłocznie po wygenerowaniu odpowiedzi lub nagrania medytacji i nie są przez nas trwale przechowywane ani archiwizowane w powiązaniu z Twoim profilem.</P>
        <Sub>Zasady korzystania z czatu – treści niedozwolone:</Sub>
        <P>Korzystając z funkcji czatu, jesteś zobowiązany do przestrzegania zasad określonych w Regulaminie. W szczególności zabronione jest wprowadzanie do czatu treści wulgarnych, obraźliwych lub obscenicznych, treści naruszających obowiązujące przepisy prawa (w tym treści nawołujących do nienawiści, promujących przemoc, naruszających dobra osobiste osób trzecich lub stanowiących jakiekolwiek inne naruszenie prawa), a także treści zagrażających bezpieczeństwu użytkowników lub osób trzecich. Szczegółowe zasady określa Regulamin.</P>
        <Sub>Monitorowanie konwersacji:</Sub>
        <P>Informujemy, że prowadzone rozmowy podlegają zautomatyzowanemu monitorowaniu agentycznemu pod kątem naruszeń Regulaminu oraz obowiązującego prawa. Monitorowanie odbywa się wyłącznie w sposób automatyczny i stanowi realizację ciążącego na nas prawnego obowiązku. Podstawą prawną przetwarzania danych w tym zakresie jest nasz prawnie uzasadniony interes (art. 6 ust. 1 lit. f) RODO) polegający na zapewnieniu bezpieczeństwa użytkowników oraz wypełnienie obowiązku prawnego (art. 6 ust. 1 lit. c) RODO). W przypadku wykrycia treści zabronionych zastrzegamy sobie prawo do zablokowania dostępu do Aplikacji, a w uzasadnionych przypadkach – w szczególności gdy istnieje ryzyko dla życia lub zdrowia – do zgłoszenia sprawy właściwym organom.</P>
        <div className="bg-[#fff8fb] border border-[#f7b7d6]/30 rounded-2xl p-5 my-4">
          <p className="text-sm font-semibold text-[#f46da0] mb-2">Ważna informacja – Disclaimer dotyczący treści generowanych przez AI:</p>
          <p className="text-sm text-[#000000]/70 leading-relaxed">Medytacje personalizowane tworzone w Aplikacji Medytuj są generowane z wykorzystaniem narzędzi sztucznej inteligencji i mają wyłącznie charakter relaksacyjny, edukacyjny oraz wspierający praktykę uważności (mindfulness). Nie stanowią one i nie zastępują porad medycznych, psychologicznych, psychiatrycznych ani terapeutycznych. Treści generowane przez AI mogą różnić się jakością i merytoryką od sesji prowadzonych przez certyfikowanych nauczycieli medytacji, psychologów lub terapeutów. W przypadku jakichkolwiek problemów ze zdrowiem – w szczególności zdrowiem psychicznym – zalecamy niezwłoczną konsultację z odpowiednim specjalistą. Administrator nie ponosi odpowiedzialności za skutki korzystania z medytacji generowanych przez AI w celach innych niż relaksacyjne i edukacyjne, ani za treści wygenerowane na podstawie informacji wprowadzonych przez Użytkownika.</p>
        </div>
        <Sub>Dobrowolność podania Danych i konsekwencje ich niepodania:</Sub>
        <P>Podanie danych w celu personalizacji medytacji jest całkowicie dobrowolne. Ich niepodanie skutkuje brakiem możliwości korzystania z funkcji medytacji personalizowanych, przy czym nadal możesz korzystać z pozostałych funkcji Aplikacji Medytuj, w tym z dostępnych medytacji niewymagających personalizacji.</P>
        <Sub>Okres przechowywania Danych osobowych:</Sub>
        <P>Dane przetwarzane w celu personalizacji medytacji będą przechowywane przez czas trwania Twojej subskrypcji, a po jej zakończeniu – przez okres wynikający z przepisów dotyczących przedawnienia roszczeń, chyba że wcześniej skorzystasz z prawa do usunięcia danych. Treść rozmów w chacie jest usuwana niezwłocznie po wygenerowaniu odpowiedzi lub nagrania i nie podlega długoterminowemu przechowywaniu.</P>

        <H2>IV. ODBIORCY DANYCH OSOBOWYCH</H2>
        <P>Przy prowadzeniu działalności korzystamy z usług różnych osób i firm. Podmioty te mogą mieć dostęp do Twoich Danych osobowych w określonych przypadkach, np. platforma, przez którą wysyłamy Newsletter ma dostęp do Twojego adresu e-mail; podmiot realizujący płatność ma dostęp do Twojego numeru karty kredytowej lub numeru konta (w zależności od tego, jaką opcję płatności wybierzesz); nasi zewnętrzni informatycy mogą mieć dostęp do korespondencji prowadzonej z Tobą. Jeśli tak jest, to podmioty te działają na podstawie naszego wyraźnego upoważnienia lub umowy, zapewniają ochronę Twoich Danych oraz są zobowiązane do nieujawniania ich nikomu innemu.</P>
        <P>Poniżej wskazujemy możliwych odbiorców Twoich Danych osobowych: nasi pracownicy i współpracownicy, nasi prawnicy, doradcy podatkowi, księgowi, nasi informatycy zewnętrzni, nasz dostawca usług w chmurze (obecnie jest to Google), podmioty wspierające utrzymanie relacji i inicjatyw biznesowych, podmioty świadczące usługi płatności internetowej, Anthropic, Inc. (model Claude Haiku 4.5 – obsługa czatu), ElevenLabs, Inc. (generowanie głosowych nagrań medytacji), home.pl S.A. z siedzibą w Szczecinie, gdzie trzymamy nasze domeny oraz pocztę internetową.</P>

        <H2>V. PRZESYŁANIE DANYCH DO PAŃSTW TRZECICH (POZA EOG)</H2>
        <P>Generalnie nie przekazujemy Twoich Danych osobowych do państw znajdujących się poza Europejskim Obszarem Gospodarczym tj. poza państwami należącymi do Unii Europejskiej oraz Islandią, Norwegią i Lichtensteinem (zwane tutaj „Państwami Trzecimi"), ale korzystamy z usług zewnętrznych podmiotów dostarczających narzędzia do komunikacji (np. pocztę elektroniczną, serwery) oraz narzędzia sztucznej inteligencji. W związku z tym może dochodzić do przekazywania Danych na serwery znajdujące się w Państwach Trzecich, w tym do Anthropic, Inc. oraz ElevenLabs, Inc. z siedzibami w Stanach Zjednoczonych. Podmioty te zapewniają odpowiedni poziom ochrony Danych osobowych, którego wymaga RODO (formalnie nazywa się to standardowymi klauzulami umownymi). Treści przekazywane do tych podmiotów mają charakter zanonimizowany i są usuwane niezwłocznie po wygenerowaniu odpowiedzi lub nagrania.</P>

        <H2>VI. TWOJE PRAWA W ZWIĄZKU Z PRZETWARZANIEM TWOICH DANYCH</H2>
        <P>Przysługują Ci następujące prawa:</P>
        <ul className="list-disc pl-6 space-y-2 text-[#000000]/75 text-[15px] mb-4">
          <li>prawo dostępu do Twoich Danych, a więc m.in. prawo do uzyskania od nas informacji, czy Twoje Dane są przetwarzane, a jeżeli tak to w jakim celu, jak długo, komu je ujawniamy;</li>
          <li>prawo do uzyskania kopii Danych osobowych podlegających przetwarzaniu;</li>
          <li>prawo do sprostowania, czyli prawo do poprawienia nieprawidłowych lub niekompletnych Danych;</li>
          <li>prawo do usunięcia Danych – nie będziemy mogli usunąć Danych tylko wtedy, jeśli przepisy prawa zobowiązują nas do ich dalszego przetwarzania;</li>
          <li>prawo do ograniczenia przetwarzania – zaprzestajemy przetwarzania aż do wyjaśnienia sprawy dotyczącej Twoich danych np. przez czas rozpatrywania Twojego sprzeciwu albo weryfikacji poprawności Twoich danych;</li>
          <li>prawo do przenoszenia Danych, czyli prawo do uzyskania Danych w zorganizowanym, powszechnie stosowanym formacie umożliwiającym odczyt albo prawo do żądania przeniesienia Twoich Danych bezpośrednio do innych administratorów, gdy jest to technicznie możliwe;</li>
          <li>prawo do sprzeciwu wobec przetwarzania Twoich Danych na podstawie prawnie uzasadnionego interesu (dotyczy głównie przetwarzania Danych w celach marketingowych);</li>
          <li>prawo do wycofania zgody na przetwarzanie Danych np. poprzez zmianę ustawień Twojej przeglądarki dot. plików cookies. Wycofanie zgody nie ma wpływu na zgodność z prawem przetwarzania przed wycofaniem zgody;</li>
          <li>prawo do złożenia skargi do Prezesa Urzędu Ochrony Danych Osobowych, jeśli uważasz, że Twoje Dane są przetwarzane niezgodnie z prawem.</li>
        </ul>
        <P>Prawo wniesienia sprzeciwu wobec przetwarzania Twoich Danych osobowych przysługuje Ci, gdy:</P>
        <ul className="list-disc pl-6 space-y-2 text-[#000000]/75 text-[15px] mb-4">
          <li>przetwarzamy Twoje Dane osobowe na podstawie naszego prawnie uzasadnionego interesu, a sprzeciw jest uzasadniony szczególną sytuacją, w której się znalazłaś/eś lub</li>
          <li>Twoje Dane osobowe przetwarzane są na potrzeby marketingu bezpośredniego.</li>
        </ul>
        <P>Jeżeli chcesz zrealizować przysługujące Ci uprawnienia związane z przetwarzaniem Twoich Danych osobowych, skontaktuj się z nami.</P>

        <H2>VII. PROFILOWANIE</H2>
        <P>Automatycznie oceniamy i analizujemy Twoją aktywność, aby przedstawić Ci reklamy, oferty i promocje jak najlepiej dostosowane do Twoich zainteresowań. Nasze działania nie wywołują jednak skutku prawnego lub w podobny sposób istotnie na Ciebie nie wpływają. Oznacza to, że nie różnicujemy Twojej sytuacji od sytuacji innych klientów, nie ma to wpływu na pokazywane Ci ceny, nie różnicujemy warunków umów.</P>

        <H2>VIII. INFORMACJE O PLIKACH COOKIES</H2>
        <P>Jeżeli przeglądarka internetowa, z której korzystasz automatycznie wyraża zgodę na korzystanie z plików cookies i ich nie blokuje, zgodnie z polskimi przepisami założyliśmy, że wyrażasz zgodę na zapisywanie plików cookies na Twoim komputerze (tablecie lub smartfonie), przechowywanie w nich informacji oraz uzyskiwanie do nich dostępu. Zgodę możesz cofnąć w każdym czasie poprzez zmianę ustawień przeglądarki, przez którą korzystasz z naszej Strony.</P>
        <P>Pliki cookies to pliki tekstowe, które przechowywane są na Twoim komputerze (tablecie lub smartfonie) kiedy korzystasz z przeglądarki internetowej, w tym kiedy zaglądasz na naszą Stronę. Głównym celem plików cookies jest ułatwienie Ci korzystania ze Strony i spowodowanie, by korzystanie z naszej Strony było jak najbardziej przyjazne w korzystaniu. Informacje zbierane za pomocą plików cookies są przechowywane m.in. w celach utrzymania Twojej sesji na Stronie, pomagają nam ulepszać Stronę poprzez weryfikację danych statystycznych dotyczących użytkowania Strony, pomagają dostosowywać wygląd Strony do Twoich indywidualnych preferencji (np. język Strony).</P>
        <P>Przechowywana informacja lub uzyskiwanie do niej dostępu nie spowoduje zmian konfiguracyjnych na Twoim komputerze (tablecie lub smartfonie), ani w oprogramowaniu zainstalowanym na Twoim urządzeniu.</P>
        <P>W ramach naszej Strony wykorzystujemy cztery typy plików cookies:</P>
        <ul className="list-disc pl-6 space-y-2 text-[#000000]/75 text-[15px] mb-4">
          <li><strong className="text-[#000000]">pliki cookies sesyjne:</strong> zbierają informacje o Twoich czynnościach i istnieją tylko w czasie trwania danej sesji, która rozpoczyna się w momencie wejścia na Stronę i kończy się z chwilą opuszczania Strony. Po zakończeniu sesji danej przeglądarki lub wyłączeniu komputera (tabletu lub telefonu) zapisane informacje są usuwane z jego pamięci. Mechanizm cookies sesyjnych nie pozwala na pobieranie danych osobowych ani żadnych informacji poufnych z Twojego urządzenia;</li>
          <li><strong className="text-[#000000]">pliki cookies trwałe:</strong> są przechowywane w pamięci Twojego urządzenia i pozostają tam do momentu ich skasowania lub wygaśnięcia. Mechanizm plików cookies trwałych nie pozwala na pobieranie danych osobowych ani żadnych informacji poufnych z Twojego urządzenia;</li>
          <li><strong className="text-[#000000]">Pliki cookies własne:</strong> zamieszczane przez nas, które zapewniają prawidłowe funkcjonowanie naszej Strony;</li>
          <li><strong className="text-[#000000]">Pliki cookies zewnętrzne:</strong> odczytywane przez systemy teleinformatyczne podmiotów trzecich.</li>
        </ul>
        <P>Wykorzystujemy cookies zewnętrzne podmiotów trzecich w celu zbierania ogólnych i anonimowych danych statycznych za pośrednictwem narzędzi analitycznych Google Analytics (administrator cookies zewnętrznego: Google Ireland Limited zarejestrowana i działająca zgodnie z prawem Irlandii (numer rejestracyjny: 368047) Gordon House, Barrow Street Dublin 4 Irlandia).</P>
        <P>Google Analytics automatycznie gromadzi informacje o korzystaniu ze Strony. Informacje są, co do zasady, przekazywane i przechowywane w serwerach Google zlokalizowanych na całym świecie. Realizując te działania opieramy się na naszym prawnie uzasadnionym interesie (art. 6 ust. 1 lit. f) RODO) polegającym na tworzeniu statystyk oraz ich analizie w celu optymalizacji naszej Strony.</P>
        <P>Aktywowaliśmy anonimizację adresu IP – Twój adres IP jest skracany przed przekazaniem dalej i przez to nie jest łączony z innymi danymi Google. Tylko wyjątkowo pełny adres IP jest przekazywany do serwerów Google i dopiero tam skracany.</P>
        <P>W ramach Google Analytics nie gromadzimy danych pozwalających na identyfikację ani nie łączymy tych informacji w celu umożliwienia takiej identyfikacji. Szczegółowe informacje o zakresie i zasadach zbierania danych w związku z tą usługą można znaleźć pod tym linkiem: <a href="https://policies.google.com/privacy?hl=pl" target="_blank" rel="noopener noreferrer" className="text-[#f46da0] hover:underline">https://policies.google.com/privacy?hl=pl</a>.</P>
        <P>Korzystamy także z usługi Google Advertising ID. Usługa dotyczy korzystania z aplikacji mobilnych, w których pliki cookies nie działają tak dobrze, jak przy korzystaniu przez przeglądarkę internetową na komputerze. Polega ona na tym, że każdy użytkownik urządzenia mobilnego ma przypisany unikalny kod, na podstawie którego właściciele aplikacji dowiadują się od Google, kiedy reklama ich produktu została wyświetlona w konkretnej aplikacji mobilnej i kiedy „kliknięta" przez użytkownika. Dzięki temu, korzystając z Aplikacji Medytuj, będziesz dostawać reklamy, które są powiązane z Twoimi zainteresowaniami (o których wiemy posiadając dane o tym, jak korzystasz z Internetu). Google Advertising ID nie zbiera Twoich Danych osobowych, według których można Cię zidentyfikować. Nadal jesteś anonimowy – wiadomo tylko co lubisz, czym się interesujesz.</P>
        <P>Począwszy od jesieni 2021 Google daje użytkownikom urządzeń opartych o androida możliwość skutecznego wypisania się z usługi Google Advertising ID (opt-out). Możesz zaznaczyć odpowiednią opcję w momencie, gdy ściągasz Aplikację Medytuj lub poprzez ustawienia przeglądarki. Wtedy także będziesz otrzymywać reklamy, ale nie będą one powiązane z treściami, jakich szukasz w Internecie.</P>
        <P>Jeśli korzystasz z urządzeń Apple Twoje urządzenie zapyta Cię przy okazji ściągania Aplikacji Medytuj, czy chcesz korzystać z usługi Advertising ID czy nie. Jeśli korzystasz ze starszej wersji iOS możesz osobiście wyłączyć reklamy Apple. W tym celu wejdź w Ustawienia &gt;&gt; Prywatność &gt;&gt; Reklamy Apple i wyłącz „reklamy spersonalizowane".</P>

        <H2>IX. AKTUALIZOWANIE POLITYKI</H2>
        <P>Polityka jest na bieżąco weryfikowana. Aktualna wersja Polityki obowiązuje od 12/03/2026.</P>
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
            <Link to={createPageUrl("PolitykaPrywatnosci")} className="text-sm text-[#f46da0]">
              Polityka prywatności
            </Link>
            <Link to="/usuwanie-konta" className="text-sm text-[#000000]/60 hover:text-[#f46da0] transition-colors">
              Usuwanie konta
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}