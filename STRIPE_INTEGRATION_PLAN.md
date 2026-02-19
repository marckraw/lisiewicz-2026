# Stripe Integration Plan — Lisiewicz Design

## Overview

Plan integracji płatności Stripe dla Lisiewicz Design, umożliwiający przyjmowanie wpłat zaliczek, opłat za konsultacje oraz przyszłą sprzedaż gotowych produktów.

---

## 1. Konfiguracja Konta Stripe

### Konto firmowe
- Rejestracja na [stripe.com](https://stripe.com) z polskim kontem firmowym
- Waluta domyślna: **PLN** (polski złoty)
- Kategoria biznesowa: Furniture / Home Furnishings
- Dane firmy: Lisiewicz Design, NIP, adres

### Metody płatności do aktywacji
- **BLIK** — najpopularniejsza metoda płatności online w Polsce
- **Przelewy24 (P24)** — przelew bankowy natychmiastowy
- **Karty płatnicze** — Visa, Mastercard
- **Apple Pay / Google Pay** — płatności mobilne

---

## 2. Model Płatności

### Faza 1: Konsultacje i zaliczki (MVP)
Lisiewicz Design to marka premium z meblami na wymiar — większość produktów wymaga indywidualnej wyceny.

#### Typy płatności:
1. **Opłata za konsultację** — stała kwota (np. 200-500 PLN), odliczana od zamówienia
2. **Zaliczka na projekt** — procent wyceny (np. 30-50%) po akceptacji projektu
3. **Płatność końcowa** — reszta kwoty przed dostawą

#### Implementacja:
```
Stripe Checkout Session → jednokrotna płatność (one-time payment)
- Dynamicznie tworzony line_item z opisem projektu i kwotą
- Brak stałego katalogu produktów (wyceny indywidualne)
```

### Faza 2: Sklep z gotowymi produktami (przyszłość)
- Deski do serwowania, mniejsze elementy dekoracyjne
- Stały katalog produktów w Stripe Products
- Koszyk z wieloma pozycjami
- Stripe Checkout z wieloma line_items

---

## 3. Implementacja Techniczna

### Zależności
```bash
npm install stripe @stripe/stripe-js
```

### Zmienne środowiskowe
```env
STRIPE_SECRET_KEY=sk_live_...
STRIPE_PUBLISHABLE_KEY=pk_live_...
STRIPE_WEBHOOK_SECRET=whsec_...
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_live_...
```

### API Route: Tworzenie sesji płatności
```typescript
// src/app/api/checkout/route.ts
import Stripe from 'stripe';
import { NextRequest, NextResponse } from 'next/server';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

export async function POST(req: NextRequest) {
  const { amount, description, customerEmail } = await req.json();

  const session = await stripe.checkout.sessions.create({
    payment_method_types: ['card', 'blik', 'p24'],
    line_items: [{
      price_data: {
        currency: 'pln',
        product_data: {
          name: 'Lisiewicz Design',
          description,
        },
        unit_amount: amount, // w groszach
      },
      quantity: 1,
    }],
    mode: 'payment',
    customer_email: customerEmail,
    success_url: `${process.env.NEXT_PUBLIC_URL}/platnosc/sukces?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${process.env.NEXT_PUBLIC_URL}/platnosc/anulowano`,
    locale: 'pl',
  });

  return NextResponse.json({ url: session.url });
}
```

### API Route: Webhook
```typescript
// src/app/api/webhook/route.ts
import Stripe from 'stripe';
import { NextRequest, NextResponse } from 'next/server';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

export async function POST(req: NextRequest) {
  const body = await req.text();
  const sig = req.headers.get('stripe-signature')!;

  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(
      body,
      sig,
      process.env.STRIPE_WEBHOOK_SECRET!
    );
  } catch (err) {
    return NextResponse.json({ error: 'Webhook error' }, { status: 400 });
  }

  switch (event.type) {
    case 'checkout.session.completed':
      const session = event.data.object as Stripe.Checkout.Session;
      // Wysłij email potwierdzający
      // Zaktualizuj status zamówienia
      console.log('Payment succeeded:', session.id);
      break;

    case 'payment_intent.payment_failed':
      // Obsłuż nieudaną płatność
      console.log('Payment failed');
      break;
  }

  return NextResponse.json({ received: true });
}
```

### Komponent: Przycisk płatności
```typescript
// src/components/PaymentButton.tsx
'use client';

export default function PaymentButton({
  amount,
  description,
}: {
  amount: number;
  description: string;
}) {
  const handlePayment = async () => {
    const res = await fetch('/api/checkout', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ amount, description }),
    });
    const { url } = await res.json();
    window.location.href = url;
  };

  return (
    <button onClick={handlePayment}>
      Zapłać {(amount / 100).toFixed(2)} PLN
    </button>
  );
}
```

---

## 4. Strony płatności

### Nowe strony do dodania:
- `/platnosc/sukces` — potwierdzenie udanej płatności
- `/platnosc/anulowano` — informacja o anulowaniu
- `/wycena` — formularz z kalkulatorem wstępnej wyceny (przyszłość)

---

## 5. Bezpieczeństwo

- Klucze Stripe tylko w zmiennych środowiskowych (nigdy w kodzie)
- Weryfikacja webhook signature dla każdego requestu
- Walidacja kwot po stronie serwera
- Rate limiting na API routes
- HTTPS wymagane dla Stripe

---

## 6. Testowanie

### Środowisko testowe
- Użyj kluczy testowych Stripe (`sk_test_...`, `pk_test_...`)
- Testowe numery kart: `4242 4242 4242 4242`
- Testowy BLIK: dowolny 6-cyfrowy kod
- Stripe CLI do testowania webhooków lokalnie:
  ```bash
  stripe listen --forward-to localhost:3000/api/webhook
  ```

---

## 7. Harmonogram wdrożenia

| Faza | Opis | Priorytet |
|------|------|-----------|
| 1 | Konto Stripe + konfiguracja | Wysoki |
| 2 | API route dla checkout | Wysoki |
| 3 | Webhook handler | Wysoki |
| 4 | Strona sukcesu/anulowania | Wysoki |
| 5 | Integracja z formularzem kontaktowym | Średni |
| 6 | Katalog produktów (deski, dekoracje) | Niski |
| 7 | Pełny e-commerce z koszykiem | Niski |

---

## 8. Koszty Stripe

- **Karty europejskie:** 1.5% + 1.00 PLN za transakcję
- **BLIK:** 1.5% + 1.00 PLN
- **Przelewy24:** 1.5% + 1.00 PLN
- Brak opłat miesięcznych
- Wypłaty na konto w 2-7 dni roboczych
