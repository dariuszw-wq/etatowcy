# Kontrola DNS — etatowcy.pl, 2026-12-05

## Werdykt

Konfiguracja jest **poprawna i nic w niej nie wymaga naprawy**. Maile z dhostingu o nieudanym
certyfikacie Let's Encrypt to skutek uboczny flagi „zaparkowana" w panelu, a nie usterki domeny.

## Stan

| Obszar | Status | Uwagi |
|---|---|---|
| Kierowanie na hosting | OK | 4 rekordy A na GitHub Pages (185.199.108–111.153) |
| www | OK | CNAME `www` → `dariuszw-wq.github.io`, odpowiada 301 na apex |
| HTTPS / certyfikat | OK | Let's Encrypt, odnowiony 21.11.2026, ważny do 19.02.2027, wystawia GitHub |
| Poczta (MX/SPF/DKIM/DMARC) | OK | komplet: MX dpoczta, SPF, DKIM `dhosting._domainkey`, DMARC `p=none` |
| Search Console — usługa | nie sprawdzano w tej kontroli | — |
| Mapa witryny | nie sprawdzano w tej kontroli | — |
| Indeksacja | nie sprawdzano w tej kontroli | — |

## Kopia strefy DNS (stan 2026-12-05, SOA serial 2026110501)

| Nazwa | Typ | Wartość | TTL |
|---|---|---|---|
| etatowcy.pl | SOA | ns1.dhosting.pl root.etatowcy.pl 2026110501 21600 7200 1209600 86400 | 900 |
| etatowcy.pl | NS | ns1.dhosting.pl | 900 |
| etatowcy.pl | NS | ns2.dhosting.pl | 900 |
| etatowcy.pl | A | 185.199.108.153 | 900 |
| etatowcy.pl | A | 185.199.109.153 | 900 |
| etatowcy.pl | A | 185.199.110.153 | 900 |
| etatowcy.pl | A | 185.199.111.153 | 900 |
| *.etatowcy.pl | CNAME | etatowcy.pl | 900 |
| autoconfig.etatowcy.pl | CNAME | autoconfig.dpoczta.pl | 900 |
| imap.etatowcy.pl | CNAME | imap.dpoczta.pl | 900 |
| pop3.etatowcy.pl | CNAME | pop3.dpoczta.pl | 900 |
| smtp.etatowcy.pl | CNAME | smtp.dpoczta.pl | 900 |
| www.etatowcy.pl | CNAME | dariuszw-wq.github.io | 900 |
| etatowcy.pl | MX 10 | mx-1.dpoczta.pl | 900 |
| etatowcy.pl | MX 10 | mx-2.dpoczta.pl | 900 |
| _dmarc.etatowcy.pl | TXT | "v=DMARC1; p=none; sp=none; rua=mailto:dmarc-raports@dhosting.pl" | 86400 |
| dhosting._domainkey.etatowcy.pl | TXT | "v=DKIM1; k=rsa; p=MIGfMA0GCSqGSIb3DQEBAQUAA4GNADCBiQKBgQC9GRPMo4TnZrgb54tfQEQAEz1J0jrcJkFqsWHrgl3AVXsssq8lWV6PsG7HEg3LLa2THo1HZ0G9Oqyj2/S1gqRcAilu8htC1QT6m+83tMC573l70WHJj2GbqYyETH610+jshCsy4DbewNxwsKz+gZArmR6Dm/2YMtUikwYdrTj9kQIDAQAB" | 86400 |
| etatowcy.pl | TXT | "google-site-verification=VF3RE7dSyHKm47EivNGskAWejGo81_v2Av1ideR_UfI" | 900 |
| etatowcy.pl | TXT | "v=spf1 include:_mail.dhosting.pl -all" | 900 |
| etatowcy.pl | TXT | google-site-verification=Jfa7iGcmQsXVBXqb9-WR7JSZ2bwPODUJSRfI2yDuZjM | 900 |
| etatowcy.pl | TXT | google-site-verification=XFjDy_cH1ISa0Bl1zbqUfii1n-5EZJovq_LvPGR7HlM | 900 |
| _autodiscover._tcp.etatowcy.pl | SRV | 0 443 dpoczta.pl | 900 |

## Przyczyna maili o certyfikacie

Domena jest w dPanel oznaczona jako **ZAPARKOWANA: TAK**, z domyślnym adresem IP 109.95.159.118.
dhosting traktuje ją więc jako stronę na własnym serwerze i cyklicznie próbuje wystawić dla niej
certyfikat Let's Encrypt. Walidacja musi padać, bo rekordy A kierują na GitHub Pages.

Istotne: **w strefie nie ma żadnego rekordu wskazującego na 109.95.159.118.** Parkowanie jest
wyłącznie flagą w panelu i nie ma odzwierciedlenia w DNS.

## Co zmieniłem

Nic. Kontrola była wyłącznie diagnostyczna.

## Co zostaje do zrobienia

**Wymaga decyzji / działania poza DNS:**

- Zgłoszenie do Helpdesk 24h dhosting z prośbą o wyłączenie automatycznego generowania
  certyfikatu SSL dla etatowcy.pl, z zachowaniem usługi poczty i wszystkich rekordów strefy.
  To jedyny bezpieczny sposób wyciszenia maili.
- **Nie używać przycisku ODPARKUJ** bez pisemnego potwierdzenia od Helpdesku, że odparkowanie
  nie kasuje strefy DNS ani usługi poczty. Kopia strefy powyżej pozwala ją odtworzyć, ale
  przerwa w działaniu poczty i strony byłaby odczuwalna.

**Obserwacje bez pilności (nie naprawiać bez osobnej decyzji):**

- Trzy rekordy `google-site-verification` — prawdopodobnie pozostałości po kolejnych próbach
  weryfikacji. Nieszkodliwe; usuwać tylko po ustaleniu, który token jest aktywny w Search Console.
- DMARC ma politykę `p=none`, czyli wyłącznie raportowanie. Zaostrzenie do `quarantine`
  wymaga wcześniejszej analizy raportów — osobne zadanie.
- Wildcard `*.etatowcy.pl` → `etatowcy.pl`. Nie przeszkadza, bo `www` ma jawny CNAME,
  który ma pierwszeństwo. Zostawić.
