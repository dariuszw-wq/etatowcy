# Etatowcy — zadania otwarte

Jedna lista spraw niezamkniętych dla etatowcy.pl. Aktualizować przy każdym zamknięciu pozycji;
pozycję zrobioną przenosić do sekcji „Zamknięte" z datą, nie kasować.

Stan na: **2026-12-14**

---

## 1. Search Console — dokończyć weryfikację usługi typu Domena

**Priorytet: wysoki.** Bez usługi typu Domena nie widzimy danych dla `www`, dla http i dla
ewentualnych subdomen, a wyłącznie dla dokładnego prefiksu.

Stan ustalony 12.12.2026:

| Element | Stan |
|---|---|
| Plik weryfikacyjny HTML | `https://etatowcy.pl/google33a702b664448b63.html` → **200** (działa, nie usuwać) |
| Rekordy TXT w strefie | **trzy** tokeny `google-site-verification`, wszystkie propagują |
| Mapa witryny | `https://etatowcy.pl/sitemap-index.xml` → 200, **177 adresów**, komplet PL/EN/ES |
| robots.txt | poprawny, wskazuje mapę |

Trzy tokeny TXT w strefie (stan na 12.12.2026):

```text
google-site-verification=VF3RE7dSyHKm47EivNGskAWejGo81_v2Av1ideR_UfI
google-site-verification=Jfa7iGcmQsXVBXqb9-WR7JSZ2bwPODUJSRfI2yDuZjM
google-site-verification=XFjDy_cH1ISa0Bl1zbqUfii1n-5EZJovq_LvPGR7HlM
```

Pierwszy z nich jest też wpisany w `<head>` strony (`src/layouts/Base.astro`, meta
`google-site-verification`).

**Kroki:**

1. Zalogować się do Search Console na koncie, na którym zakładano usługę.
2. Na ekranie powitalnym kliknąć **„Masz już rozpoczętą weryfikację? Dokończ ją."** —
   jeżeli weryfikacja domenowa była rozpoczęta, token już jest w strefie i powinna przejść od razu.
3. Jeżeli listy oczekujących weryfikacji nie ma: **Dodaj witrynę → Domena** → `etatowcy.pl`.
   Google pokaże token TXT. **Porównać go z trzema powyżej** — jeżeli jest wśród nich,
   kliknąć WERYFIKUJ bez dodawania czegokolwiek do DNS.
   Jeżeli token jest nowy, dopisać go w dPanel (Domeny → etatowcy.pl → Zarządzaj DNS),
   w polu WARTOŚĆ **z cudzysłowami**, i wrócić po kilkunastu minutach.
4. Po weryfikacji zgłosić mapę witryny: **Mapy witryn → `sitemap-index.xml`**.
5. Nie usuwać starej usługi typu prefiks URL — trzyma historię, której nowa nie przejmie.

**Uwaga o koncie.** Nie wiadomo, czy zrzut ekranu z 12.12.2026 pochodzi z tego samego konta
Google, na którym serwis weryfikowano 23.09.2026. Pusty ekran powitalny może oznaczać po prostu
inne konto. Sprawdzić to w pierwszej kolejności, zanim cokolwiek zostanie dodane od nowa.

**Porządki do zrobienia po weryfikacji:** w strefie są trzy tokeny Google zamiast jednego —
prawdopodobnie pozostałości po kolejnych podejściach. Usunąć zbędne dopiero wtedy, gdy wiadomo,
który jest używany przez aktywną usługę.

---

## 2. Regulamin serwisu — nie istnieje

**Priorytet: średni.** Serwis ma wyłącznie politykę prywatności. Regulaminu nie było nigdy.

Do decyzji Dariusza: czy regulamin ma powstać i co obejmować —
świadczenie usług drogą elektroniczną, zasady korzystania z formularza kontaktowego,
pośrednictwo pracy. Po decyzji przygotować dokument i podlinkować go w stopce obok polityki.

---

## 3. Numer wpisu do KRAZ — brakuje na stronie

**Priorytet: średni.** Jeżeli Yondalabs sp. z o.o. prowadzi pośrednictwo pracy albo pracę
tymczasową, numer wpisu do Krajowego Rejestru Agencji Zatrudnienia musi być podany w materiałach
i na stronie (ustawa o promocji zatrudnienia i instytucjach rynku pracy).

Potrzebny sam numer — po jego podaniu wpiszę go do `src/config.ts` i wyprowadzę do stopki
oraz do danych strukturalnych, tak samo jak dane operatora.

---

## 4. dhosting — wyciszyć maile o certyfikacie SSL

**Priorytet: niski.** Strona działa, certyfikat GitHub Pages odnawia się sam
(ostatnio 21.11.2026, ważny do 19.02.2027). Maile to skutek flagi „ZAPARKOWANA: TAK" w dPanel.

Zgłoszenie do Helpdesk 24h (gotowa treść w [kontroli DNS z 5.12.2026](kontrola-dns-etatowcy.pl-2026-12-05.md)):
prośba o wyłączenie automatycznego generowania certyfikatu, z zachowaniem poczty i strefy DNS.

**Nie używać przycisku ODPARKUJ** bez pisemnego potwierdzenia, że nie kasuje strefy ani poczty.
Kopia strefy jest w tym samym pliku.

---

## 5. Pomysł: biuro ogłoszeń z tokenami — do rozmowy 21.12.2026

**Nic nierealizowane, czeka na decyzję.** Ogłoszenia pracodawców i pracowników za darmo,
płatne tokenami odsłanianie danych kontaktowych. Opis i lista spraw do rozstrzygnięcia:
[pomysl-biuro-ogloszen-tokeny.md](pomysl-biuro-ogloszen-tokeny.md).

Pierwsze pytanie do rozstrzygnięcia: czy to pośrednictwo pracy w rozumieniu ustawy
o promocji zatrudnienia — przesądza o całym modelu przychodowym.

---

## 6. Obserwacje bez pilności

- **DMARC `p=none`** — sama polityka raportowania, bez egzekwowania. Zaostrzenie do `quarantine`
  wymaga wcześniejszej analizy raportów. Osobne zadanie, nie ruszać w biegu.
- **Formularz kontaktowy** działa w trybie awaryjnym `mailto:` — `PUBLIC_FORM_ENDPOINT` nie jest
  ustawiony. Do rozważenia podpięcie Formspree albo własnego endpointu.
- **Oferty pracy** w serwisie to wciąż przykłady (`example: true`). Podmienić na prawdziwe,
  gdy będą.

---

## Zamknięte

- **2026-12-07** — zmiana operatora serwisu na Yondalabs sp. z o.o. (NIP 9512621721,
  Aleje Jerozolimskie 109, 02-011 Warszawa): polityka prywatności PL/EN/ES, stopka na każdej
  podstronie, dane strukturalne `EmploymentAgency`. Dane w `src/config.ts` jako jedyne źródło.
- **2026-12-05** — kontrola DNS: strefa kompletna i zdrowa, kopia zapisana w
  [kontrola-dns-etatowcy.pl-2026-12-05.md](kontrola-dns-etatowcy.pl-2026-12-05.md).
- **2026-11-11** — numer telefonu usunięty z serwisu, kontakt przez e-mail i WhatsApp.
