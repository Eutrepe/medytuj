/**
 * Strony aplikacji. Klucz to ścieżka (`/Regulamin`, `/PolitykaPrywatnosci`),
 * `mainPage` to strona pod `/`. Nową stronę dopisujesz tu ręcznie: dawny generator
 * z Base44 już tego pliku nie aktualizuje.
 */
import Home from './pages/Home';
import PolitykaPrywatnosci from './pages/PolitykaPrywatnosci';
import Regulamin from './pages/Regulamin';


export const PAGES = {
    "Home": Home,
    "PolitykaPrywatnosci": PolitykaPrywatnosci,
    "Regulamin": Regulamin,
}

export const pagesConfig = {
    mainPage: "Home",
    Pages: PAGES,
};