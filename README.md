# LESZY EVENT – wersja demonstracyjna 0.1

## Co zawiera
- responsywny interfejs na telefony i komputery,
- listę wydarzeń i widok szczegółów,
- formularz zgłoszenia,
- lokalny podgląd zgłoszeń,
- manifest PWA i service worker do instalacji/offline cache.

## Ważne ograniczenie
To jest prototyp demonstracyjny. Formularz zapisuje dane wyłącznie w `localStorage` przeglądarki danego urządzenia. Nie wysyła ich do stowarzyszenia, nie tworzy wspólnej listy uczestników i nie zapewnia autoryzacji administratora. Nie używaj go do przyjmowania prawdziwych zapisów ani danych uczestników.

Przed prawdziwym uruchomieniem należy:
1. podłączyć wspólną bazę danych (np. Supabase/Firebase),
2. wdrożyć logowanie administratora i uprawnienia,
3. przygotować politykę prywatności, podstawę prawną i okres retencji danych,
4. dodać walidację, ochronę przed spamem i eksport listy uczestników,
5. uzupełnić zatwierdzone dane wydarzeń i sponsorów.

## Uruchomienie lokalne
PWA wymaga HTTPS lub localhost. Najprościej:
- zainstaluj Python 3,
- otwórz terminal w folderze projektu,
- uruchom: `python -m http.server 8000`,
- wejdź na `http://localhost:8000`.

Samo otwarcie `index.html` dwuklikiem pozwoli obejrzeć stronę, ale instalacja PWA i service worker wymagają serwera.

## Darmowa publikacja testowa przez GitHub Pages
1. Utwórz konto na GitHub.
2. Utwórz publiczne repozytorium, np. `leszy-event`.
3. Wgraj wszystkie pliki z tego folderu do głównego katalogu repozytorium.
4. W repozytorium otwórz Settings → Pages.
5. W sekcji Build and deployment wybierz Deploy from a branch, branch `main`, folder `/root`, zapisz.
6. Po publikacji otwórz adres Pages na telefonie.
7. Android: menu przeglądarki → Zainstaluj aplikację / Dodaj do ekranu głównego.
8. iPhone: Safari → Udostępnij → Dodaj do ekranu początkowego.

Dla GitHub Pages PWA musi być serwowana przez HTTPS. Po każdej zmianie wersji cache w `sw.js` zmień nazwę `leszy-event-v1`.

## Edycja wydarzeń
W pliku `app.js`, w tablicy `events`, zmień tytuł, datę, miejsce i opis. Dane są obecnie wpisane demonstracyjnie.
