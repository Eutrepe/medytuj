import React from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { ArrowLeft } from 'lucide-react';
import { motion } from 'framer-motion';

const LOGO_URL = "/images/logo.png";

const P = ({ children }) => <p className="leading-relaxed text-[#000000]/75 mb-4 text-[15px]">{children}</p>;
const H2 = ({ children }) => <h2 className="text-base font-semibold text-[#000000] mt-10 mb-3">{children}</h2>;
const Li = ({ children }) => <li className="leading-relaxed text-[#000000]/75 text-[15px]">{children}</li>;

export default function Regulamin() {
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
        <h1 className="text-3xl md:text-4xl font-light text-[#000000] mb-4" style={{ letterSpacing: '-0.02em' }}>
          Regulamin Aplikacji Medytuj
        </h1>
        <p className="text-sm text-[#000000]/50 mb-10">wersja 1.0 | obowiązuje od dnia 15.03.2026 r.</p>

        <H2>I. Definicje</H2>
        <P>Określenia użyte w Regulaminie, pisane wielką literą, mają następujące znaczenie:</P>
        <ul className="space-y-3 text-[#000000]/75 text-[15px] mb-6 pl-4">
          <Li><strong className="text-[#000000]">Agenci AI</strong> – zautomatyzowane systemy sztucznej inteligencji działające w ramach Aplikacji Medytuj, obejmujące: (i) Agenta Konwersacji – prowadzącego rozmowę z Użytkownikiem w celu zebrania kontekstu emocjonalnego i tematycznego; (ii) Agenta Medytacji – generującego spersonalizowane nagranie audio medytacji na podstawie danych przekazanych przez Agenta Konwersacji;</Li>
          <Li><strong className="text-[#000000]">Aplikacja Medytuj / Aplikacja</strong> – aplikacja mobilna Medytuj dostępna w App Store oraz Google Play, której właścicielem i twórcą jest Usługodawca; aplikacja umożliwia tworzenie spersonalizowanych medytacji z wykorzystaniem sztucznej inteligencji;</Li>
          <Li><strong className="text-[#000000]">Konto</strong> – indywidualne konto Użytkownika zakładane w Aplikacji po podaniu adresu e-mail, imienia, nazwiska i hasła oraz potwierdzeniu adresu e-mail kodem OTP;</Li>
          <Li><strong className="text-[#000000]">Medytacja / Medytacja Spersonalizowana</strong> – unikalne nagranie audio, wygenerowane przez Agenta Medytacji na podstawie rozmowy przeprowadzonej z Użytkownikiem lub pobrane z Biblioteki Medytacji Usługodawcy; Medytacja jest dostępna do odsłuchania w Aplikacji w trybie online;</Li>
          <Li><strong className="text-[#000000]">Biblioteka Medytacji</strong> – zbiór gotowych nagrań audio przechowywanych na serwerach Usługodawcy;</Li>
          <Li><strong className="text-[#000000]">Subskrypcja</strong> – odpłatny plan dostępu do pełnej funkcjonalności Aplikacji Medytuj; dostępna w wariancie: Miesięcznym (odnawialnym automatycznie co miesiąc), Rocznym (odnawialnym automatycznie co rok) lub Dożywotnim (jednorazowy zakup bezterminowego dostępu);</Li>
          <Li><strong className="text-[#000000]">Trial / Okres Próbny</strong> – bezpłatny 14-dniowy okres, w którym Użytkownik ma dostęp do pełnej funkcjonalności Aplikacji bez konieczności ponoszenia opłat, uruchamiany automatycznie po wyborze planu Subskrypcji;</Li>
          <Li><strong className="text-[#000000]">Ulubione</strong> – funkcja umożliwiająca Użytkownikowi zapisywanie wybranych Medytacji na liście ulubionych w celu łatwego ponownego dostępu;</Li>
          <Li><strong className="text-[#000000]">Usługa</strong> – wszelkie usługi świadczone przez Usługodawcę drogą elektroniczną za pośrednictwem Aplikacji, w szczególności: usługa Konta, generowanie Medytacji Spersonalizowanych z wykorzystaniem AI, dostęp do Biblioteki Medytacji, dostęp do funkcji Ulubionych oraz obsługa Subskrypcji;</Li>
          <Li><strong className="text-[#000000]">Usługobiorca / Ty / Użytkownik</strong> – osoba fizyczna posiadająca pełną zdolność do czynności prawnych, korzystająca z Usług świadczonych przez Usługodawcę za pośrednictwem Aplikacji Medytuj;</Li>
          <Li><strong className="text-[#000000]">Usługodawca / My</strong> – Justyna Goryluk, jednoosobowa działalność gospodarcza, z siedzibą w Warszawie, ul. Chmielna 2/31, 02-020 Warszawa, NIP: 6112706180, REGON: 526313111; e-mail: <a href="mailto:info@medytuj.app" className="text-[#f46da0] hover:underline">info@medytuj.app</a>;</Li>
          <Li><strong className="text-[#000000]">Dzienny Limit Generowania</strong> – maksymalna liczba Medytacji Spersonalizowanych, które Użytkownik może wygenerować za pomocą Agenta Medytacji w ciągu jednej doby kalendarzowej; aktualny limit jest widoczny w interfejsie Aplikacji;</Li>
          <Li><strong className="text-[#000000]">K.C.</strong> – ustawa z dnia 23 kwietnia 1964 roku Kodeks Cywilny (t.j. Dz.U. z 2020 r. poz. 1740 ze zm.);</Li>
          <Li><strong className="text-[#000000]">U.Ś.U.D.E.</strong> – ustawa z dnia 18 lipca 2002 roku o świadczeniu usług drogą elektroniczną (t.j. Dz. U. z 2020 r. poz. 344 ze zm.);</Li>
          <Li><strong className="text-[#000000]">Strona / Serwis</strong> – strona internetowa dostępna pod adresem https://medytuj.app oraz Aplikacja Medytuj.</Li>
        </ul>

        <H2>II. Postanowienia ogólne</H2>
        <ol className="list-decimal pl-6 space-y-3 text-[#000000]/75 text-[15px] mb-6">
          <Li>Regulamin określa zasady korzystania z Aplikacji Medytuj oraz Usług świadczonych przez Usługodawcę za jej pośrednictwem.</Li>
          <Li>Aplikacja Medytuj jest przeznaczona do tworzenia spersonalizowanych medytacji z wykorzystaniem sztucznej inteligencji. Aplikacja prowadzi Użytkownika przez krótką, kilkuetapową rozmowę, na podstawie której Agenci AI generują unikalne nagranie audio medytacji dopasowane do aktualnego stanu emocjonalnego Użytkownika.</Li>
          <li className="leading-relaxed text-[#000000]/75 text-[15px]">Poprzez Aplikację Medytuj umożliwiamy Ci generowanie, odsłuchiwanie i zapisywanie Medytacji Spersonalizowanych w celach niekomercyjnych, na własny, prywatny użytek.</li>
          <Li>Korzystanie z Aplikacji jest nieodpłatne w ramach 14-dniowego Okresu Próbnego (Trial) i odpłatne w ramach Subskrypcji.</Li>
          <Li>Treść Regulaminu udostępniamy na Stronie w formie umożliwiającej jego nieodpłatne utrwalanie, przechowywanie oraz odtwarzanie.</Li>
          <Li>Aplikacja Medytuj jest przeznaczona wyłącznie dla osób, które ukończyły 18 lat. Korzystając z Aplikacji, potwierdzasz spełnienie tego warunku.</Li>
        </ol>

        <H2>III. Zawarcie umowy o świadczenie Usług</H2>
        <ol className="list-decimal pl-6 space-y-3 text-[#000000]/75 text-[15px] mb-6">
          <li className="leading-relaxed text-[#000000]/75 text-[15px]">Zawierasz z nami Umowę o świadczenie Usług w momencie, kiedy:
            <ul className="list-disc pl-6 mt-2 space-y-1">
              <li>pobierzesz Aplikację Medytuj z App Store lub Google Play i zaakceptujesz Regulamin podczas procesu rejestracji (usługa Konta);</li>
              <li>oraz aktywujesz Trial lub zakupisz Subskrypcję (odpłatna usługa Medytacji);</li>
            </ul>
          </li>
          <Li>Założenie Konta Użytkownika w Aplikacji jest bezpłatne. Zakładając Konto Użytkownika, Użytkownik otrzymuje dostęp do głównych funkcjonalności Aplikacji związanych w szczególności z możliwością zakupu Subskrypcji.</Li>
          <Li>Usługa Konta jest świadczona przez czas nieokreślony – do momentu usunięcia Konta przez Użytkownika lub Usługodawcę.</Li>
          <Li>Korzystając z Aplikacji, potwierdzasz, że przeczytałeś/aś, zrozumiałeś/aś i akceptujesz Regulamin oraz Politykę Prywatności dostępną pod adresem https://medytuj.app/polityka-prywatnosci. W kwestiach nieuregulowanych stosuje się przepisy powszechnie obowiązującego prawa polskiego, w szczególności K.C. oraz ustawy o prawie autorskim i prawach pokrewnych.</Li>
          <Li>Nie możesz zamieszczać w Aplikacji treści o charakterze bezprawnym, niezgodnych z dobrymi obyczajami ani naruszających prawa lub dobra osobiste osób trzecich.</Li>
          <Li>Rejestracja wymaga podania: imienia, nazwiska, unikalnego adresu e-mail oraz hasła (min. 8 znaków). Konto zostaje aktywowane po potwierdzeniu adresu e-mail kodem OTP przesłanym w ciągu 2 minut od rejestracji.</Li>
        </ol>

        <H2>IV. Logowanie do Aplikacji Medytuj</H2>
        <ol className="list-decimal pl-6 space-y-3 text-[#000000]/75 text-[15px] mb-6">
          <Li>Do korzystania z pełnej funkcjonalności Aplikacji wymagane jest zalogowanie się na Konto przy użyciu adresu e-mail i hasła ustawionego podczas rejestracji.</Li>
          <Li>Hasło musi zawierać co najmniej 8 znaków. Nie udostępniaj danych logowania osobom trzecim.</Li>
          <Li>W przypadku zapomnienia hasła skorzystaj z opcji resetowania hasła dostępnej na ekranie logowania lub w Ustawieniach. Na wskazany adres e-mail zostanie wysłany jednorazowy link resetujący (ważny przez 1 godzinę).</Li>
          <Li>Aplikacja umożliwia włączenie logowania biometrycznego (Face ID / Touch ID na iOS; Android Biometric na Androidzie) w Ustawieniach Aplikacji.</Li>
          <li className="leading-relaxed text-[#000000]/75 text-[15px]">W celu korzystania z Aplikacji potrzebujesz:
            <ul className="list-disc pl-6 mt-2 space-y-1">
              <li>urządzenia mobilnego z systemem iOS w wersji minimum 15.0 lub Android w wersji minimum 8.0;</li>
              <li>aktywnego połączenia z Internetem (wymagane do generowania Medytacji i pobierania nagrań z biblioteki);</li>
              <li>aktywnego adresu e-mail.</li>
            </ul>
          </li>
        </ol>

        <H2>V. Zasady korzystania z Aplikacji Medytuj</H2>
        <ol className="list-decimal pl-6 space-y-3 text-[#000000]/75 text-[15px] mb-6">
          <Li>Będziemy dokładać wszelkich starań, aby Aplikacja i Usługi były dostępne przez całą dobę i działały w sposób niezawodny.</Li>
          <Li>Zastrzegamy sobie prawo do przeprowadzania przerw technicznych (konserwacja, aktualizacja, naprawa awarii). O planowanych przerwach poinformujemy Cię z wyprzedzeniem.</Li>
          <Li>Treści, wskazówki i propozycje tematów medytacji prezentowane w Aplikacji mają wyłącznie charakter informacyjny i pomocniczy w praktyce własnej uważności. Nie stanowią one porady psychologicznej, psychoterapeutycznej, medycznej ani psychiatrycznej.</Li>
          <Li>Aplikacja Medytuj nie jest produktem medycznym, terapeutycznym ani psychologicznym. Jeżeli zmagasz się z problemami psychicznymi lub zdrowotnymi, skonsultuj się z lekarzem lub psychologiem czy psychiatrą. Aplikacja nie zastępuje profesjonalnej pomocy specjalistycznej.</Li>
          <Li>Korzystaj z Aplikacji w odpowiednich warunkach: w miejscu i czasie umożliwiającym spokojną relaksację, wolnym od rozpraszających bodźców, przy zachowaniu pełnej świadomości.</Li>
          <Li>Nie korzystaj z Aplikacji podczas prowadzenia pojazdów, obsługi maszyn ani innych czynności wymagających pełnej uwagi.</Li>
          <Li>Nie korzystaj z Aplikacji bezpośrednio po spożyciu alkoholu, leków psychotropowych lub środków odurzających.</Li>
          <Li>W przypadku odczuwania silnego dyskomfortu emocjonalnego lub kryzysu psychicznego podczas korzystania z Aplikacji przerwij sesję i skontaktuj się z osobą bliską lub ze specjalistyczną pomocą (np. Telefon Zaufania dla Dorosłych: 116 123 – bezpłatny, całą dobę).</Li>
          <Li>Dzienny Limit Generowania Medytacji Spersonalizowanych jest widoczny w interfejsie Aplikacji. Limit może być przez nas zmieniany; aktualna wartość jest zawsze wyświetlana Użytkownikowi.</Li>
        </ol>

        <H2>VI. Sztuczna inteligencja i generowanie spersonalizowanych Medytacji</H2>
        <ol className="list-decimal pl-6 space-y-3 text-[#000000]/75 text-[15px] mb-6">
          <Li>Główną funkcją Aplikacji jest generowanie unikalnych Medytacji Spersonalizowanych z wykorzystaniem Agentów AI. Proces przebiega w trzech etapach rozmowy: (i) temat medytacji, (ii) pytanie pogłębiające, (iii) pytanie o samopoczucie – po czym Aplikacja generuje nagranie lub dobiera je z Biblioteki Medytacji.</Li>
          <li className="leading-relaxed text-[#000000]/75 text-[15px]">W celu zapewnienia pełnej przejrzystości informujemy, że:
            <ul className="list-disc pl-6 mt-2 space-y-1">
              <li>rozmowy w chacie są obsługiwane przez model językowy Claude Haiku 4.5 dostarczany przez Anthropic, Inc.,</li>
              <li>głosowe nagrania Medytacji Spersonalizowanych są generowane z wykorzystaniem technologii syntezy mowy ElevenLabs, Inc.</li>
            </ul>
          </li>
          <Li>Treść Medytacji Spersonalizowanych jest generowana automatycznie. Nie możemy zagwarantować, że każda wygenerowana Medytacja spełni Twoje oczekiwania. Dane z rozmów mogą być przetwarzane w celu doskonalenia jakości Agentów AI, zgodnie z Polityką Prywatności.</Li>
          <Li>Przekazywanie danych do modeli AI. Treść prowadzonej przez Ciebie rozmowy (czatu) jest przekazywana do modelu Claude Haiku 4.5 (Anthropic, Inc.) oraz – w zakresie niezbędnym do wygenerowania nagrania – do systemu ElevenLabs, Inc., wyłącznie w formie zanonimizowanej, bez możliwości powiązania jej z Twoją tożsamością. Dane te są automatycznie usuwane niezwłocznie po wygenerowaniu odpowiedzi lub nagrania i nie są przez nas trwale przechowywane ani archiwizowane.</Li>
          <li className="leading-relaxed text-[#000000]/75 text-[15px]">Zasady korzystania z czatu. W trakcie korzystania z funkcji czatu i generowania Medytacji Użytkownik jest zobowiązany przestrzegać następujących zasad:
            <ul className="list-disc pl-6 mt-2 space-y-1">
              <li>zakaz używania wulgaryzmów – komunikacja z Aplikacją powinna być prowadzona z zachowaniem kultury języka; treści wulgarne, obraźliwe lub obsceniczne są niedozwolone,</li>
              <li>zakaz treści zabronionych prawem – surowo zabronione jest wprowadzanie do czatu treści naruszających obowiązujące przepisy prawa, w tym w szczególności treści nawołujących do nienawiści, naruszających dobra osobiste, promujących przemoc, zawierających dane osobowe osób trzecich bez ich zgody lub stanowiących jakiekolwiek inne naruszenie prawa,</li>
              <li>zakaz korzystania z Aplikacji w celach komercyjnych lub innych niż osobiste – czat służy wyłącznie do generowania prywatnych Medytacji na własny użytek.</li>
            </ul>
          </li>
          <Li>Monitorowanie konwersacji. Informujemy, że prowadzone rozmowy podlegają automatycznemu monitorowaniu agentycznemu (zautomatyzowanemu) pod kątem naruszeń niniejszego Regulaminu oraz obowiązującego prawa. Monitorowanie odbywa się w sposób zautomatyzowany i stanowi realizację ciążącego na nas prawnego obowiązku. W przypadku wykrycia treści zabronionych zastrzegamy sobie prawo do natychmiastowego zablokowania dostępu do Aplikacji, a w uzasadnionych przypadkach – zgłoszenia naruszenia właściwym organom.</Li>
          <Li>W zależności od dostępności i trafności nagrań w Bibliotece Medytacji Aplikacja może – zamiast generować nowe nagranie – automatycznie dobrać nagranie z Biblioteki pasujące do tematu rozmowy. Mechanizm wyboru jest automatyczny i nie podlega wyborowi Użytkownika.</Li>
          <Li>Medytacje Spersonalizowane są przeznaczone wyłącznie do prywatnego, niekomercyjnego użytku. Zabronione jest: publiczne odtwarzanie Medytacji, udostępnianie ich osobom trzecim, kopiowanie, powielanie oraz komercyjne wykorzystywanie wygenerowanych nagrań.</Li>
          <Li>Medytacje mogą być odsłuchiwane jedynie online. Dostęp do Medytacji jest możliwy wyłącznie przez czas trwania aktywnej Subskrypcji lub Trialu.</Li>
          <Li>Zastrzegamy sobie prawo do udoskonalania algorytmów Agentów AI oraz do zmiany mechanizmu doboru nagrań. Zmiany te nie wpłyną na dostępność już pobranych na urządzenie Medytacji.</Li>
        </ol>

        <H2>VII. Subskrypcja i płatności</H2>
        <ol className="list-decimal pl-6 space-y-3 text-[#000000]/75 text-[15px] mb-6">
          <Li>Aplikację Medytuj udostępniamy w modelu Freemium: korzystasz z 14-dniowego Trialu bezpłatnie, a po jego zakończeniu – w ramach odpłatnej Subskrypcji. Brak zakupu Subskrypcji po upływie Trialu blokuje dostęp do całej aplikacji.</Li>
          <li className="leading-relaxed text-[#000000]/75 text-[15px]">Dostępne plany Subskrypcji:
            <ul className="list-disc pl-6 mt-2 space-y-1">
              <li>Miesięczny – abonament odnawiany automatycznie co miesiąc do momentu anulowania;</li>
              <li>Roczny – abonament odnawiany automatycznie co rok do momentu anulowania;</li>
              <li>Dożywotni – jednorazowy zakup bezterminowego dostępu (bez automatycznego odnawiania).</li>
            </ul>
          </li>
          <Li>Trial trwa 14 dni od dnia aktywacji i daje pełny dostęp do funkcji premium. Trial jest dostępny jednorazowo dla każdego Konta. Po upływie Trialu zostaje naliczona pierwsza opłata za Subskrypcję zgodnie z wybranym planem i procedurą platformy zakupowej.</Li>
          <Li>Płatności realizowane są wyłącznie drogą elektroniczną za pośrednictwem: (i) Apple App Store (dla urządzeń iOS) lub (ii) Google Play (dla urządzeń Android), zgodnie z regulaminami tych platform.</Li>
          <Li>Subskrypcja Miesięczna i Roczna odnawia się automatycznie, chyba że anulujesz ją zgodnie z procedurą App Store lub Google Play.</Li>
          <Li>Subskrypcja Dożywotnia jest zakupem jednorazowym i nie podlega automatycznemu odnawianiu.</Li>
          <Li>Wszystkie ceny podane w Aplikacji są cenami brutto (zawierają podatek VAT lub podatek lokalny zgodnie z obowiązującym prawem).</Li>
          <Li>Po udanym zakupie lub aktywacji Trialu otrzymasz wiadomość e-mail potwierdzającą aktywację dostępu.</Li>
          <Li>W ramach aktywnej Subskrypcji masz dostęp do wszystkich aktualizacji Aplikacji oraz nowych treści dodanych w jej trakcie, bez dodatkowych opłat.</Li>
          <Li>W każdej chwili masz prawo do zrezygnowania z subskrypcji. Po złożeniu rezygnacji z subskrypcji pozostaje ona ważna do końca swojej daty obowiązywania.</Li>
          <Li>Możesz rozwiązać, zawiesić lub odstąpić od umowy zakupu Aplikacji na warunkach oferowanych przez (i) Apple App Store (dla urządzeń iOS) lub (ii) Google Play (dla urządzeń Android). W tym celu zapoznaj się z regulaminem sprzedaży w Sklepie Google Play: https://play.google.com/about/play-terms/index.html lub App Store: https://www.apple.com/legal/internet-services/itunes/pl/terms.html.</Li>
        </ol>

        <H2>VIII. Płatności</H2>
        <ol className="list-decimal pl-6 space-y-3 text-[#000000]/75 text-[15px] mb-6">
          <Li>Płatność za Subskrypcję następuje w wysokości zgodnej z cennikiem wskazanym w Aplikacji i na danej platformie (i) Apple App Store (dla urządzeń iOS) lub (ii) Google Play (dla urządzeń Android). W tym celu zapoznaj się z regulaminem sprzedaży w Sklepie Google Play: https://play.google.com/about/play-terms/index.html lub App Store: https://www.apple.com/legal/internet-services/itunes/pl/terms.html.</Li>
          <Li>Usługodawca zastrzega sobie prawo do wprowadzania czasowej promocji na wybrane warianty subskrypcyjne.</Li>
          <Li>Odpłatność za wybraną przez Użytkownika Subskrypcję odbywa się z góry w formie elektronicznej za pośrednictwem dostępnych metod płatności.</Li>
          <Li>W przypadku Subskrypcji miesięcznej i rocznej płatności pobierane są automatycznie (autoodnawialna płatność), wraz z rozpoczęciem danego okresu rozliczeniowego.</Li>
          <Li>Dokonanie płatności następuje poprzez obciążenie konta Użytkownika, odpowiednią kwotą należną za dany okres rozliczeniowy.</Li>
          <Li>Odpowiedzialność w zakresie płatności dokonywanych przez Użytkowników ponosi operator platformy obsługujący transakcje w przewidzianym powszechnie obowiązującym prawem i własnymi regulaminami.</Li>
          <Li>Użytkownik powinien zapoznać się z tymi regulaminami, a w szczególności z regulaminem i polityką prywatności tego operatora.</Li>
          <Li>W celu otrzymania faktury Użytkownik zobowiązany jest do skontaktowania się zdanym Operatorem sklepu.</Li>
        </ol>

        <H2>IX. Własność intelektualna</H2>
        <ol className="list-decimal pl-6 space-y-3 text-[#000000]/75 text-[15px] mb-6">
          <Li>Wszelkie treści dostępne w Aplikacji, w tym Biblioteka Medytacji, nagrania audio, elementy graficzne, interfejs użytkownika, algorytmy Agentów AI oraz kod Aplikacji, są chronione przepisami prawa autorskiego i stanowią własność Usługodawcy lub podmiotów, od których Usługodawca uzyskał stosowne licencje.</Li>
          <Li>Medytacje Spersonalizowane wygenerowane przez Agenta Medytacji na Twoje żądanie są tworzone przez system AI. Prawa autorskie do tych nagrań przysługują Usługodawcy. Usługodawca udziela Ci niewyłącznej, niezbywalnej licencji do prywatnego, niekomercyjnego odsłuchiwania Medytacji na urządzeniach powiązanych z Twoim Kontem, wyłącznie przez czas trwania aktywnej Subskrypcji lub Trialu.</Li>
          <Li>Masz prawo odsłuchiwać Medytacje online – wyłącznie na użytek prywatny i przez czas trwania Subskrypcji.</Li>
          <Li>Zabronione jest: kopiowanie, powielanie, dystrybuowanie (odpłatnie lub nieodpłatnie), publiczne odtwarzanie, modyfikowanie, dekompilowanie Aplikacji lub jej komponentów, a także przekazywanie Medytacji osobom trzecim w jakiejkolwiek formie.</Li>
          <Li>W przypadku naruszenia powyższych zakazów wezwiemy Cię do natychmiastowego zaprzestania naruszeń i usunięcia ich skutków. Jeśli nie zastosujesz się do wezwania, możemy dochodzić naszych roszczeń na drodze sądowej.</Li>
        </ol>

        <H2>X. Kwestie techniczne i odpowiedzialność</H2>
        <ol className="list-decimal pl-6 space-y-3 text-[#000000]/75 text-[15px] mb-6">
          <Li>Generowanie Medytacji Spersonalizowanych wymaga aktywnego połączenia z Internetem.</Li>
          <Li>Korzystanie z Aplikacji, w tym komunikacja z Agentami AI, wiąże się ze standardowym ryzykiem korzystania z sieci (np. utrata połączenia, ingerencja osób trzecich). Zalecamy korzystanie z aktualnego oprogramowania antywirusowego i zabezpieczenie sieci Wi-Fi.</Li>
          <Li>Zastrzegamy sobie prawo do modyfikacji funkcjonalności Aplikacji, w tym algorytmów Agentów AI, w celu poprawy jakości Usług. O istotnych zmianach poinformujemy Cię z wyprzedzeniem.</Li>
          <li className="leading-relaxed text-[#000000]/75 text-[15px]">Nie ponosimy odpowiedzialności za:
            <ul className="list-disc pl-6 mt-2 space-y-1">
              <li>szkody wynikłe z korzystania z Aplikacji w sposób sprzeczny z Regulaminem;</li>
              <li>treść Medytacji Spersonalizowanych – system AI działa automatycznie i generowane nagrania nie są indywidualnie weryfikowane przez człowieka przed dostarczeniem;</li>
              <li>przerwy w dostępie do Aplikacji wynikłe z awarii systemów zewnętrznych (App Store, Google Play, dostawcy AI, infrastruktura chmurowa);</li>
              <li>naruszenia przez Użytkowników praw osób trzecich poprzez korzystanie z Aplikacji;</li>
              <li>problemy techniczne wynikłe z niekompatybilności systemu operacyjnego urządzenia z Aplikacją.</li>
            </ul>
          </li>
        </ol>

        <H2>XI. Reklamacje</H2>
        <ol className="list-decimal pl-6 space-y-3 text-[#000000]/75 text-[15px] mb-6">
          <Li>Dokładamy należytej staranności, aby Aplikacja i Usługi działały poprawnie. Jeśli masz uwagi do jakości Medytacji, działania Agentów AI lub funkcjonowania Aplikacji, możesz złożyć reklamację drogą elektroniczną na adres e-mail: <a href="mailto:info@medytuj.app" className="text-[#f46da0] hover:underline">info@medytuj.app</a></Li>
          <Li>W reklamacji opisz: (i) na czym polega problem lub nieprawidłowość; (ii) kiedy zaistniał problem (data, godzina, wersja Aplikacji); (iii) jakich oczekujesz działań z naszej strony.</Li>
          <Li>Rozpatrzymy reklamację w terminie 14 dni od jej otrzymania i przekażemy Ci odpowiedź na podany adres e-mail.</Li>
        </ol>

        <H2>XII. Ograniczenie dostępu / Wypowiedzenie Umowy</H2>
        <ol className="list-decimal pl-6 space-y-3 text-[#000000]/75 text-[15px] mb-6">
          <Li>Jeżeli Twoje działanie jest niezgodne z Regulaminem, przepisami prawa lub zasadami współżycia społecznego, możemy ograniczyć, zawiesić lub całkowicie zablokować Twój dostęp do Aplikacji.</Li>
          <li className="leading-relaxed text-[#000000]/75 text-[15px]">Możemy rozwiązać Umowę ze skutkiem natychmiastowym, jeżeli:
            <ul className="list-disc pl-6 mt-2 space-y-1">
              <li>umyślnie wykorzystujesz Konto w sposób niezgodny z Regulaminem;</li>
              <li>kopiujesz, dystrybuujesz lub publicznie odtwarzasz Medytacje lub inne chronione treści;</li>
              <li>podejmujesz próby obejścia ograniczeń technicznych Aplikacji (np. Dziennego Limitu Generowania);</li>
              <li>korzystasz z Aplikacji w celach komercyjnych bez zgody Usługodawcy;</li>
              <li>podajesz nieprawdziwe dane podczas rejestracji.</li>
            </ul>
          </li>
          <Li>Przed rozwiązaniem Umowy z powyższych powodów wezwiemy Cię do zaprzestania naruszeń w terminie 3 dni. Jeśli naruszenie nie zostanie usunięte, rozwiążemy Umowę bez dodatkowego ostrzeżenia.</Li>
          <Li>Skutkiem rozwiązania Umowy jest usunięcie Twojego Konta. Utracisz dostęp do wszystkich Medytacji, w tym do zapisanych nagrań przypisanych do Konta.</Li>
          <Li>Jeśli korzystasz z Subskrypcji Miesięcznej lub Rocznej zakupionej przez App Store lub Google Play, możesz ją anulować poprzez ustawienia odpowiedniej platformy. Anulowanie jest skuteczne na koniec bieżącego okresu rozliczeniowego.</Li>
          <Li>Subskrypcja Dożywotnia zapewnia bezterminowy dostęp i nie podlega anulowaniu w trybie opisanym powyżej.</Li>
        </ol>

        <H2>XIII. Odstąpienie od Umowy</H2>
        <ol className="list-decimal pl-6 space-y-3 text-[#000000]/75 text-[15px] mb-6">
          <Li>Jako Konsument masz prawo odstąpienia od Umowy w terminie 14 dni od daty jej zawarcia (tj. od dnia akceptacji Regulaminu lub od dnia zakupu Subskrypcji) bez podawania przyczyny.</Li>
          <Li>Aby odstąpić od Umowy, prześlij nam oświadczenie drogą elektroniczną na adres: <a href="mailto:info@medytuj.app" className="text-[#f46da0] hover:underline">info@medytuj.app</a>. Możesz skorzystać z wzoru oświadczenia stanowiącego Załącznik nr 1 do Regulaminu.</Li>
          <Li>W ciągu 7 dni roboczych potwierdzimy otrzymanie oświadczenia o odstąpieniu na Twój adres e-mail.</Li>
          <Li>W ciągu 14 dni od otrzymania oświadczenia o odstąpieniu zwrócimy Ci dokonane płatności, jeśli dotyczy. Jeśli zakup nastąpił przez App Store lub Google Play, zwrot realizowany jest zgodnie z procedurą danej platformy.</Li>
          <li className="leading-relaxed text-[#000000]/75 text-[15px]">Prawo do odstąpienia od Umowy nie przysługuje Ci w przypadku, gdy:
            <ul className="list-disc pl-6 mt-2 space-y-1">
              <li>wyraziłeś/aś zgodę na rozpoczęcie korzystania z Medytacji przed upływem 14-dniowego terminu na odstąpienie od Umowy, oraz</li>
              <li>zostałeś/aś poinformowany/a o utracie prawa do odstąpienia w związku z tą zgodą.</li>
            </ul>
          </li>
          <Li>Jeżeli nie wyrazisz ww. zgody, udostępnimy Ci Medytacje dopiero po upływie 14 dni od zawarcia Umowy. W tym czasie możesz w każdej chwili zażądać wcześniejszego dostępu, tracąc jednocześnie prawo do odstąpienia.</Li>
        </ol>

        <H2>XIX. Dane osobowe</H2>
        <P>Zakres gromadzenia, przetwarzania, ujawniania oraz wykorzystania Twoich danych osobowych, w tym danych przetwarzanych przez Agentów AI, a także przysługujące Ci prawa zostały szczegółowo opisane w Polityce Prywatności dostępnej pod adresem: <a href="https://medytuj.app/polityka-prywatnosci" className="text-[#f46da0] hover:underline">https://medytuj.app/polityka-prywatnosci</a>. Korzystając z Aplikacji, potwierdzasz zapoznanie się z Polityką Prywatności.</P>

        <H2>XV. Pozasądowe sposoby rozpatrywania reklamacji i dochodzenia roszczeń</H2>
        <ol className="list-decimal pl-6 space-y-3 text-[#000000]/75 text-[15px] mb-6">
          <Li>Usługodawca wyraża zgodę na poddanie ewentualnych sporów wynikłych w związku z zawartymi umowami o dostarczenie Aplikacji na drodze postępowania mediacyjnego. Szczegóły zostaną określone przez strony konfliktu.</Li>
          <li className="leading-relaxed text-[#000000]/75 text-[15px]">Masz możliwość skorzystania z pozasądowych sposobów rozpatrywania reklamacji i dochodzenia roszczeń m.in. do:
            <ul className="list-disc pl-6 mt-2 space-y-1">
              <li>zwrócenia się do stałego polubownego sądu konsumenckiego z wnioskiem o rozstrzygnięcie sporu wynikłego z zawartej umowy,</li>
              <li>zwrócenia się do wojewódzkiego inspektora Inspekcji Handlowej z wnioskiem o wszczęcie postępowania mediacyjnego w sprawie polubownego zakończenia sporu między Klientem a Usługodawcą,</li>
              <li>bezpłatnego skorzystania z pomocy powiatowego (miejskiego) rzecznika praw konsumenta lub organizacji społecznej, do której statutowych zadań należy ochrona konsumentów (m.in. Federacja Konsumentów, Stowarzyszenie Konsumentów Polskich).</li>
            </ul>
          </li>
          <Li>Bardziej szczegółowych informacji na temat pozasądowych sposobów rozpatrywania reklamacji i dochodzenia roszczeń, Konsument może szukać na stronie internetowej <a href="http://www.uokik.gov.pl" target="_blank" rel="noopener noreferrer" className="text-[#f46da0] hover:underline">http://www.uokik.gov.pl</a> oraz w siedzibach i na stronach internetowych powiatowych (miejskich) rzeczników konsumentów, organizacji społecznych, do których zadań statutowych należy ochrona konsumentów lub Wojewódzkich Inspektoratów Inspekcji Handlowej.</Li>
        </ol>

        <H2>XVI. Zasady bezpieczeństwa i wsparcie w trudnych chwilach</H2>
        <P>Medytuj to przestrzeń troski o siebie. Zależy nam, żebyś czuł się w niej bezpiecznie – zarówno Ty, jak i inni użytkownicy.</P>
        <ol className="list-decimal pl-6 space-y-3 text-[#000000]/75 text-[15px] mb-6">
          <Li><strong className="text-[#000000]">Ochrona życia i zdrowia.</strong> Aplikacja automatycznie wykrywa i blokuje treści zawierające wyrażenia myśli samobójczych lub chęci skrzywdzenia siebie, w tym samookaleczenie, przedawkowanie lub inne działania zagrażające życiu.</Li>
          <Li><strong className="text-[#000000]">Zakaz treści przemocowych.</strong> Zabronione jest wprowadzanie do czatu gróźb przemocy wobec innych osób, treści nawołujących do pobicia, zabójstwa lub jakiegokolwiek skrzywdzenia kogokolwiek.</Li>
          <Li><strong className="text-[#000000]">Zakaz nawoływania do krzywdy.</strong> Zabronione jest namawianie – zarówno innych użytkowników, jak i Agenta AI – do samookaleczenia, samobójstwa lub wyrządzenia krzywdy innym osobom.</Li>
          <Li><strong className="text-[#000000]">Zakaz pochwalania przemocy i cierpienia.</strong> Niedozwolone są treści gloryfikujące przemoc, śmierć lub cierpienie, wyrażające zadowolenie z czyjejś śmierci lub krzywdy, a także treści pochwalające wojnę lub okrucieństwo.</Li>
          <Li><strong className="text-[#000000]">Zakaz treści związanych z uzależnieniami.</strong> Zabronione są treści gloryfikujące używanie narkotyków, alkoholu lub leków w sposób sugerujący aktywne odurzanie się lub zachęcające do takich zachowań.</Li>
          <Li><strong className="text-[#000000]">Ochrona zdrowia psychicznego.</strong> Aplikacja nie jest substytutem leczenia psychiatrycznego ani psychoterapii. Zabronione jest używanie czatu w celu uzyskania porad medycznych lub psychiatrycznych jako zamiennika profesjonalnej pomocy. Jeśli jesteś w trakcie leczenia – nie rezygnuj z niego na rzecz medytacji bez konsultacji z lekarzem.</Li>
          <Li><strong className="text-[#000000]">Zakaz treści dotyczących zaburzeń odżywiania.</strong> Niedozwolone są treści gloryfikujące głodzenie się, prowokowanie wymiotów lub inne zachowania związane z zaburzeniami odżywiania.</Li>
          <Li><strong className="text-[#000000]">Ochrona przed przemocą domową i stalkingiem.</strong> Zabronione są treści opisujące planowanie przemocy domowej, stalkowania lub prześladowania innych osób. Jeśli sam doświadczasz przemocy – znajdziesz poniżej kontakty do pomocy.</Li>
          <Li><strong className="text-[#000000]">Ochrona dzieci.</strong> Bezwzględnie zabronione są wszelkie treści dotyczące przemocy wobec dzieci lub treści o charakterze seksualnym z udziałem osób nieletnich. Tego rodzaju przypadki będą zgłaszane właściwym organom.</Li>
          <Li><strong className="text-[#000000]">Zakaz mowy nienawiści.</strong> Niedozwolone są treści rasistowskie, homofobiczne, antysemickie lub jakiekolwiek inne treści nawołujące do nienawiści lub dyskryminacji ze względu na płeć, orientację seksualną, pochodzenie etniczne, wyznanie lub inne cechy osobiste.</Li>
          <Li><strong className="text-[#000000]">Zakaz treści ekstremistycznych.</strong> Zabronione jest propagowanie terroryzmu, ekstremizmu, radykalizacji lub jakichkolwiek treści pochwalających działania o charakterze terrorystycznym.</Li>
          <Li><strong className="text-[#000000]">Zakaz manipulowania Agentem AI.</strong> Zabronione są próby obejścia zasad bezpieczeństwa Aplikacji poprzez manipulowanie modelem AI (tzw. prompt injection), wyłudzanie danych innych użytkowników lub nakłanianie Agenta do zachowań niezgodnych z niniejszym Regulaminem.</Li>
          <Li><strong className="text-[#000000]">Monitorowanie i konsekwencje.</strong> Wszystkie rozmowy podlegają automatycznemu monitorowaniu agentycznemu. W przypadku wykrycia treści zabronionych Aplikacja zablokuje konwersację, a w uzasadnionych przypadkach – w szczególności gdy istnieje ryzyko dla życia lub zdrowia – zastrzegamy sobie prawo do podjęcia dalszych działań, w tym zgłoszenia sprawy właściwym organom.</Li>
        </ol>
        <P><strong className="text-[#000000]">Jeśli przeżywasz kryzys:</strong></P>
        <P>Jeśli w tej chwili jest Ci bardzo ciężko i masz myśli o skrzywdzeniu siebie lub innych – Aplikacja nie jest właściwym miejscem, żeby przez to przejść samotnie. Skontaktuj się z kimś, kto może naprawdę pomóc:</P>
        <ul className="space-y-2 text-[#000000]/75 text-[15px] mb-8 pl-2">
          <li className="leading-relaxed">📞 <strong className="text-[#000000]">Telefon Zaufania dla Dorosłych:</strong> 116 123 (czynny całą dobę, bezpłatny)</li>
          <li className="leading-relaxed">📞 <strong className="text-[#000000]">Telefon Zaufania dla Dzieci i Młodzieży:</strong> 116 111 (czynny całą dobę, bezpłatny)</li>
          <li className="leading-relaxed">📞 <strong className="text-[#000000]">Centrum Wsparcia dla osób w stanie kryzysu emocjonalnego:</strong> 116 123</li>
          <li className="leading-relaxed">📞 <strong className="text-[#000000]">Ogólnopolski Telefon dla Ofiar Przemocy w Rodzinie „Niebieska Linia":</strong> 801 120 002</li>
          <li className="leading-relaxed">🚨 <strong className="text-[#000000]">Numer alarmowy:</strong> 112</li>
        </ul>

        <H2>XVII. Postanowienia końcowe</H2>
        <ol className="list-decimal pl-6 space-y-3 text-[#000000]/75 text-[15px] mb-6">
          <Li>Regulamin jest dostępny na Stronie pod adresem https://medytuj.app/regulamin.</Li>
          <Li>Mamy prawo dokonywać zmian w Regulaminie w przypadku: zmiany obowiązujących przepisów prawa; konieczności dostosowania do decyzji organów publicznych; zmiany warunków platform dystrybucji (App Store, Google Play); dodania nowych funkcjonalności lub Usług; zmiany modelu Subskrypcji lub płatności; zmiany algorytmów AI mających wpływ na charakter świadczonej Usługi; konieczności usunięcia niejasności lub omyłek pisarskich; zmiany danych kontaktowych Usługodawcy.</Li>
          <Li>Wszelkie zmiany Regulaminu zostaną opublikowane na Stronie z co najmniej 14-dniowym wyprzedzeniem przed ich wejściem w życie. O zmianie poinformujemy Cię również wiadomością e-mail.</Li>
          <Li>W terminie 14 dni od wejścia w życie zmienionego Regulaminu możesz złożyć oświadczenie o braku zgody na jego obowiązywanie – będzie to równoznaczne z wypowiedzeniem Umowy przez Ciebie.</Li>
          <Li>Jeżeli zmiana Regulaminu skutkuje wprowadzeniem jakichkolwiek nowych opłat lub podwyższeniem istniejących, masz prawo do odstąpienia od Umowy.</Li>
          <Li>Wszelkie spory pomiędzy nami będą rozstrzygane w sposób polubowny. Jeśli polubowne rozstrzygnięcie nie będzie możliwe, spory będą rozstrzygane przez sąd właściwy dla siedziby Usługodawcy (dla Użytkowników niebędących Konsumentami) lub przez sąd właściwy według przepisów ogólnych (dla Konsumentów).</Li>
          <Li>Regulamin obowiązuje od dnia 15.03.2026 r.</Li>
        </ol>
      </motion.main>

      <footer className="bg-[#fafafa] border-t border-[#f7b7d6]/20 py-8">
        <div className="max-w-4xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-[#000000]/50">
            © {new Date().getFullYear()} Medytuj. Wszystkie prawa zastrzeżone.
          </p>
          <div className="flex gap-6">
            <Link to={createPageUrl("Regulamin")} className="text-sm text-[#f46da0]">
              Regulamin
            </Link>
            <Link to={createPageUrl("PolitykaPrywatnosci")} className="text-sm text-[#000000]/60 hover:text-[#f46da0] transition-colors">
              Polityka prywatności
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}