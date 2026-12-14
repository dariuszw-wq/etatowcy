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
   **Do analizy prawnej ze źródłami — nie rozstrzygać z pamięci.** Rozstrzygnąć **jako pierwsze**,
   bo przesądza o konstrukcji całego modelu.
2. **Dane osobowe.** Ogłoszenie pracownika to dane osobowe, a odsłanianie kontaktu to ich
   udostępnianie. Potrzebna podstawa przetwarzania, zakres zgody, czas przechowywania,
   zasady usuwania ogłoszeń i obsługa żądań z RODO.
3. **Płatności.** Operator płatności, faktury, regulamin sprzedaży tokenów, zwroty,
   termin ważności tokenów.
4. **Nadużycia.** Weryfikacja ogłoszeniodawców, ochrona przed wyłudzaniem danych kandydatów
   i przed firmami zbierającymi kontakty hurtowo.
5. **Technika.** Serwis stoi na Astro i GitHub Pages — stronach statycznych. Konta
   użytkowników, baza ogłoszeń i płatności wymagają backendu, czyli zmiany architektury
   albo dołożenia osobnej usługi. To nie jest rozbudowa obecnego kodu, tylko drugi projekt
   obok niego.
6. **Regulamin.** Serwis dotąd nie ma żadnego regulaminu (patrz [zadania-otwarte.md](zadania-otwarte.md));
   przy tym modelu staje się obowiązkowy.

## Następny krok

Rozmowa o pomyśle — przypomnienie ustawione na **poniedziałek 21.12.2026, 9:00**.
Nic nie zaczynamy przed tą rozmową.
