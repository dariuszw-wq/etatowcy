/** Dane kontaktowe i ustawienia serwisu — jedyne miejsce do zmiany. */
export const site = {
  /** Adres, na który trafiają wiadomości z formularza (także jako mailto: awaryjnie). */
  email: 'biuro@etatowcy.pl',
  /** Numer WhatsApp w formacie międzynarodowym; pusty = nie pokazuj. Telefonu nie podajemy. */
  whatsapp: '+48 791 969 995',
  /**
   * Endpoint formularza (np. Formspree: https://formspree.io/f/xxxxxxx — darmowe konto, 50 wiadomości/mies.).
   * Pusty = formularz otwiera program pocztowy (mailto).
   */
  formEndpoint: import.meta.env.PUBLIC_FORM_ENDPOINT ?? '',
  /** Marka serwisu (nazwa handlowa) — używana w logo, tytułach i stopce. */
  brand: 'Etatowcy',
  /** Operator serwisu i administrator danych — pełna nazwa podmiotu. */
  legalName: 'Yondalabs sp. z o.o.',
  /** NIP operatora. */
  nip: '9512621721',
  /** Adres siedziby operatora — jedna linia. */
  address: 'Aleje Jerozolimskie 109, 02-011 Warszawa',
};
