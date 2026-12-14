# Pomysł: biuro ogłoszeń z tokenami na odsłanianie kontaktów

**Status: ZAPISANY, nic nierealizowane.** Zgłoszony przez Dariusza 14.12.2026.
Decyzja o wejściu w realizację jeszcze nie zapadła.

## Istota pomysłu

Etatowcy.pl staje się **biurem ogłoszeń dwustronnym**:

- ogłaszają się **pracodawcy** (szukają pracowników),
- ogłaszają się **pracownicy** (szukają pracy).

**Dodanie ogłoszenia jest bezpłatne.** Płatne jest wyłącznie **odsłonięcie danych kontaktowych**
drugiej strony — dostęp kupuje się za **tokeny**. Kto chce zadzwonić albo napisać do autora
ogłoszenia, zużywa token.

**Doprecyzowanie Dariusza (14.12.2026):** serwis **nie pobiera opłaty za znalezienie pracy**.
Opłata jest za **tokeny, czyli za dostęp do treści ogłoszeń** — za czytanie, nie za skutek
w postaci zatrudnienia. Serwis nie obiecuje pośrednictwa, nie kojarzy stron i nie bierze
prowizji od zawartej umowy; sprzedaje wyłącznie dostęp do informacji.

## Zasada nadrzędna: pełna automatyzacja

**Ustalenie Dariusza z 14.12.2026.** Cały serwis ma działać **bez pracy ręcznej** — od wystawienia
ogłoszenia, przez zakup i zużycie tokenów, po usługi redakcyjne. Dariusz **zgadza się na
przebudowę architektury**, jeżeli obecna na to nie pozwala.

Co to znaczy w praktyce:

- **Rejestracja i ogłoszenia** — użytkownik zakłada konto i publikuje sam, bez akceptacji ręcznej.
  Moderacja automatyczna, ręczna najwyżej jako reakcja na zgłoszenie.
- **Płatności** — zakup tokenów księguje się sam (webhook od operatora płatności),
  faktura wystawia się i wysyła automatycznie.
- **Odsłanianie kontaktów** — token pobiera się natychmiast, kontakt pokazuje od razu.
- **Pozycjonowanie ogłoszenia** — po opłacie wyróżnienie włącza się i wygasa samo.
- **Przygotowanie oferty pracy i CV** — generowane automatycznie (AI), bez kolejki do człowieka.
  Do ustalenia, czy potrzebna jest kontrola jakości przed wydaniem gotowego dokumentu.

Konsekwencja: **to jest decyzja o zbudowaniu aplikacji, nie o rozbudowie obecnej strony.**
Patrz punkt 5 w liście poniżej.

## Strumienie przychodu

Stan na 14.12.2026, według ustaleń Dariusza:

| Źródło | Czego dotyczy | Kto płaci |
|---|---|---|
| **Tokeny** | dostęp do treści ogłoszeń, odsłonięcie danych kontaktowych | czytający ogłoszenia |
| **Pozycjonowanie ogłoszenia** | wyróżnienie i wyższa pozycja ogłoszenia w serwisie | ogłoszeniodawca |
| **Przygotowanie oferty pracy** | profesjonalne zredagowanie ogłoszenia | pracodawca |
| **Przygotowanie CV** | profesjonalne zredagowanie CV | kandydat |

Dodanie samego ogłoszenia pozostaje bezpłatne — wszystkie cztery pozycje są usługami dodatkowymi.

## Dlaczego to może działać

- Bezpłatne wystawienie ogłoszenia znosi barierę wejścia — treść buduje się sama, a to ona
  pracuje na pozycjonowanie.
- Płaci ten, kto ma realny interes w kontakcie, czyli w momencie najwyższej gotowości do zapłaty.
- Model tokenowy pozwala sprzedawać pakiety i nie wymaga abonamentu ani umowy ramowej.
- Pasuje do tego, co serwis już ma: ruch z artykułów o rynku pracy i odbiorców po obu stronach
  — kandydatów (często cudzoziemców) i pracodawców.

## Do rozstrzygnięcia przed jakąkolwiek realizacją

Lista jest robocza, do uzupełnienia przy decyzji:

1. **Kwalifikacja prawna usługi.** Założenie Dariusza: to sprzedaż dostępu do treści
   (usługa świadczona drogą elektroniczną), a nie pośrednictwo pracy — opłata jest za czytanie
   ogłoszeń, nie za znalezienie zatrudnienia.
   Do sprawdzenia przed startem: czy przy faktycznym sposobie działania serwisu ta kwalifikacja
   się obroni. O kwalifikacji decyduje treść usługi, a nie nazwa opłaty, więc trzeba ustalić,
   gdzie przebiega granica między udostępnianiem treści a pośrednictwem (m.in. czy serwis
   selekcjonuje, dopasowuje albo poleca ogłoszenia konkretnym użytkownikom) oraz czy po stronie
   osoby szukającej pracy nie powstaje opłata zakazana przepisami o promocji zatrudnienia.
   Osobno sprawdzić **płatne przygotowanie CV**: to jedyna pozycja cennika, w której płaci
   kandydat, a więc sytuacja inna niż sama sprzedaż dostępu do treści.
   **Do analizy prawnej ze źródłami — nie rozstrzygać z pamięci.** Rozstrzygnąć **jako pierwsze**,
   bo przesądza o konstrukcji całego modelu.
2. **Dane osobowe.** Ogłoszenie pracownika to dane osobowe, a odsłanianie kontaktu to ich
   udostępnianie. Potrzebna podstawa przetwarzania, zakres zgody, czas przechowywania,
   zasady usuwania ogłoszeń i obsługa żądań z RODO.
3. **Płatności.** Operator płatności, faktury, regulamin sprzedaży tokenów i pozostałych usług,
   zwroty, termin ważności tokenów, cennik.
3a. **Oznaczanie płatnego pozycjonowania.** Ogłoszenie wypromowane za opłatą musi być widocznie
   oznaczone jako płatne — do ustalenia sposób oznaczenia i jego podstawa (prawo konsumenckie,
   przepisy o nieuczciwych praktykach rynkowych).
3b. **Usługi redakcyjne.** Przygotowanie oferty pracy i CV to praca człowieka albo narzędzia AI —
   do ustalenia: kto to wykonuje, jaki jest czas realizacji, co z odpowiedzialnością za treść
   i z danymi kandydata powierzanymi do opracowania.
4. **Nadużycia.** Weryfikacja ogłoszeniodawców, ochrona przed wyłudzaniem danych kandydatów
   i przed firmami zbierającymi kontakty hurtowo.
5. **Technika — przebudowa przesądzona.** Serwis stoi na Astro i GitHub Pages — stronach
   statycznych, które nie obsłużą kont, bazy ogłoszeń ani płatności. Przy wymogu pełnej
   automatyzacji potrzebny jest backend z bazą danych, uwierzytelnianiem, obsługą płatności
   i webhooków oraz integracją z modelem AI do usług redakcyjnych.
   Do wyboru przy decyzji: czy obecna strona (artykuły, SEO, pozycje w Google) zostaje jako
   część treściowa obok aplikacji, czy całość przenosi się na nową platformę. **Nie tracić
   dorobku SEO** — adresy artykułów muszą zostać albo dostać przekierowania.
   **To nie jest rozbudowa obecnego kodu, tylko budowa aplikacji obok niego albo zamiast niego.**
6. **Regulamin.** Serwis dotąd nie ma żadnego regulaminu (patrz [zadania-otwarte.md](zadania-otwarte.md));
   przy tym modelu staje się obowiązkowy.

## Następny krok

Rozmowa o pomyśle — przypomnienie ustawione na **poniedziałek 21.12.2026, 9:00**.
Nic nie zaczynamy przed tą rozmową.
