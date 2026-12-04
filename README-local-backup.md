# ShopCo

ShopCo is a clothing storefront split into two applications:

- `store/` — React, TypeScript, and Vite frontend.
- `backend/` — Node.js and Express API for checkout, payments, and orders.

The catalog, categories, reviews, testimonials, carts, and favorites live in Cloud Firestore. Signed-in checkout and order history go through the Express API, which prices each order from Firestore and writes the order documents. The browser never sends a price the server will charge.

## Frontend features

Implemented in `store/src`:

- **Home.** Hero, newest products, dress-style links (Casual, Formal, Party, Gym), and a testimonials carousel.
- **Shop.** Infinite product listing with search and filters for category, dress style, color, size, and price. Active filters are stored in the URL.
- **New arrivals.** A dedicated page of products sorted newest first, with load-more pagination.
- **Product page.** Image gallery, sale and regular price, color and size selection, quantity, add to cart, and add to favorites. Customer reviews for that product are loaded from Firestore.
- **Cart and favorites.** Guests keep both in `localStorage`. After sign-in, they are merged into the user’s Firestore documents (`carts/{uid}` and `favorites/{uid}`).
- **Authentication.** Email and password registration and login with Firebase Authentication. Checkout, orders, and the account page require a signed-in user.
- **Account.** Update display name, request an email change (Firebase sends a verification email before the address changes), and change password. Sensitive updates reauthenticate with the current password.
- **Checkout.** Shipping address plus cash on delivery or Stripe Embedded Checkout. The UI shows a $15 delivery fee. The server recalculates subtotal, shipping, and total before saving the order.
- **Orders.** A signed-in user can list their orders, including line items, address, totals, payment method, and status.
- **Reviews.** Product pages show reviews. An order item offers “add review” when that order’s status is `completed`. Reviews are written to Firestore by the signed-in client.
- **Static pages.** About, contact, FAQ, and terms, plus a not-found page.
- **English and Arabic.** Translations load from `store/public/locales`. The header switches language, and Arabic sets `dir="rtl"` on the document.

## Backend responsibilities

`backend/server.js` listens on port **5000**. Every route except the Stripe webhook requires a Firebase ID token in `Authorization: Bearer <token>`. The token’s `uid` is the order owner. The client-supplied user id is not trusted.

| Method | Path | Auth | What it does |
| --- | --- | --- | --- |
| `POST` | `/create-checkout-session` | Yes | Validates the cart and address, loads each product from Firestore, prices the order, saves a pending Stripe order, and creates an embedded Checkout Session. Returns `{ clientSecret }`. |
| `POST` | `/create-cod-order` | Yes | Same validation and pricing, then saves a cash-on-delivery order and returns `{ orderId }`. |
| `GET` | `/orders` | Yes | Returns the signed-in user’s orders, newest first, with product name and image joined from Firestore. |
| `GET` | `/order-status/:sessionId` | Yes | Returns status for the order whose `stripeSessionId` matches the session, and only if that order belongs to the caller. |
| `POST` | `/webhook` | Stripe signature | Accepts `checkout.session.completed` and `checkout.session.async_payment_succeeded`. When the session is paid, sets the order to `status: "processing"` and `paymentStatus: "paid"`. Event ids are stored in `webhookEvents` so the same event is not applied twice. |

Order rules enforced in code:

- 1–50 line items, each with a quantity from 1 to 99.
- Required address fields: `fullName`, `mobile`, `address`, `city`. `notes` is optional.
- Unit price comes from the product document. If `isOnSale` is true and `discountPrice` is a valid amount, that sale price is charged. Otherwise `price` is charged.
- Shipping is a flat **$15** (`1500` cents). The stored discount is `0`. Stripe line items use currency **usd**.
- The Checkout Session `amount_total` must match the computed total before the client secret is returned.

Pricing helpers live in `backend/pricing.js` and `backend/orderItemPrice.js`, with Node’s built-in test runner covering both (`npm test` in `backend/`).

## Technologies

### Frontend (`store/`)

Used by the application source:

- React 19 and React DOM
- TypeScript
- Vite 8, with the React plugin, Tailwind CSS 4 (`@tailwindcss/vite`), and the React Compiler Babel preset
- React Router
- Redux Toolkit and React Redux
- TanStack Query (React Query Devtools render only in development)
- Firebase client SDK (Authentication, Cloud Firestore, Analytics)
- Axios, used when polling Stripe return status
- Stripe.js and `@stripe/react-stripe-js` (Embedded Checkout)
- i18next, react-i18next, browser language detection, and the HTTP backend
- React Hook Form, Zod, and `@hookform/resolvers`
- Swiper, Lucide, Sonner, `react-loading-skeleton`, Base UI slider, and the `cn` helper
- ESLint

`firebase-admin` is listed in `store/package.json`. The frontend source does not import it. Catalog seed scripts use the Firebase client SDK.

### Backend (`backend/`)

- Node.js (CommonJS)
- Express 5
- `cors`, limited to `http://localhost:5173`
- `dotenv`
- `firebase-admin` (Auth token verification and Firestore)
- `stripe`
- `body-parser` for the webhook raw body (required by `server.js`; installed through Express)

## Project structure

```text
.
├── store/                          React + TypeScript + Vite app
│   ├── index.html
│   ├── package.json
│   ├── vite.config.ts
│   ├── .env.example
│   ├── firebase.json               Firestore rules and indexes only
│   ├── firestore.rules
│   ├── firestore.indexes.json
│   ├── public/locales/             en and ar translations
│   ├── scripts/                    Catalog and testimonial seed scripts
│   └── src/
│       ├── pages/                  Route screens
│       ├── components/             UI, shop, cart, checkout, orders
│       ├── features/               Auth, cart, favorites, reviews
│       ├── store/                  Redux slices and Firestore helpers
│       ├── lib/                    Firebase init and price helpers
│       ├── route.tsx
│       └── main.tsx
└── backend/
    ├── server.js                   Express API
    ├── pricing.js
    ├── orderItemPrice.js
    ├── pricing.test.js
    ├── orderItemPrice.test.js
    ├── package.json
    └── .env.example
```

`store/README.md` is the Vite template readme. This file is the project documentation.

## Prerequisites

- Node.js and npm. The frontend and the seed scripts use ES modules; the seed scripts also use top-level `await`. A current Node.js release is required. This repository does not pin a version with `engines` or `.nvmrc`.
- A Firebase project with Authentication (email/password) and Cloud Firestore.
- A Firebase Admin service account JSON file for the backend. Keep it only on your machine.
- A Stripe account with a publishable key, a secret key, and a webhook signing secret.
- For local card payments, the [Stripe CLI](https://docs.stripe.com/stripe-cli) (or another way to deliver signed webhook events to `POST /webhook`).

Firestore security rules in `store/firestore.rules` match the app:

- `products`, `categories`, and `testimonials` are public read, client write denied.
- `carts` and `favorites` are readable and writable only by the owning user.
- `reviews` are public read. Signed-in users can create a review and update or delete their own.
- `orders` are readable by the owning user. Clients cannot write them.
- `webhookEvents` is denied to clients.

Composite indexes for shop filters are declared in `store/firestore.indexes.json`.

## Installation and local development

Use two terminals. The API origin, CORS allowlist, and Stripe return URL are fixed to localhost, so keep the frontend on port **5173** and the API on port **5000**.

### Backend

```bash
cd backend
npm install
```

1. Copy `backend/.env.example` to `backend/.env`.
2. Set `STRIPE_SECRET_KEY` and `STRIPE_WEBHOOK_SECRET` in that file.
3. Save the Firebase service account JSON as `backend/serviceAccountKey.json`. The server loads this file at startup. It is gitignored. Do not commit it.

Start the API:

```bash
node server.js
```

There is no `start` script in `backend/package.json`. The process prints `Server running on port 5000`.

Run the pricing tests:

```bash
npm test
```

Forward Stripe webhooks while developing a card payment. The server comment expects the signing secret from the Stripe CLI:

```bash
stripe listen --forward-to localhost:5000/webhook
```

Put the CLI’s `whsec_...` value in `STRIPE_WEBHOOK_SECRET` and restart the API. Cash on delivery does not need the webhook.

### Frontend

```bash
cd store
npm install
```

1. Copy `store/.env.example` to `store/.env.local`.
2. Fill in the Firebase web config and `VITE_STRIPE_PUBLISHABLE_KEY`. These are client-side values. Vite exposes every `VITE_` variable to the browser.

The seed scripts read `store/.env.local` and only accept **double-quoted** Firebase values, for example `VITE_FIREBASEprojectId="your-project-id"`. Unquoted values still work for the Vite app, but the seed scripts will not pick them up.

Start the dev server (Vite’s default is `http://localhost:5173`):

```bash
npm run dev
```

Other frontend scripts:

| Script | Command | Purpose |
| --- | --- | --- |
| Lint | `npm run lint` | ESLint |
| Production build | `npm run build` | `tsc -b` and `vite build` |
| Preview the build | `npm run preview` | Serves the `dist` build locally |
| Seed catalog | `npm run seed` | Writes categories, products, and testimonials to Firestore |
| Seed testimonials | `npm run seed:testimonials` | Writes testimonials only |

`npm run seed` passes `--write`. Running `node scripts/seed-catalog.mjs` without `--write` prints a dry run and does not write. Both seed commands need `store/.env.local` and permission for the client SDK to write `products`, `categories`, and `testimonials`. The committed security rules deny those client writes, so seeding needs a rules setup that allows the seed (or the Admin SDK, which these scripts do not use).

## Environment variables

Names only. Copy the example files and replace the placeholders locally. Never commit `.env`, `.env.local`, or `serviceAccountKey.json`.

### `store/.env.local`

From `store/.env.example`. Read in `store/src/lib/firebase.ts` and `store/src/components/checkout/Stripe.tsx`.

| Name | Used for |
| --- | --- |
| `VITE_FIREBASEapiKey` | Firebase web API key |
| `VITE_FIREBASEauthDomain` | Auth domain |
| `VITE_FIREBASEprojectId` | Project id |
| `VITE_FIREBASEstorageBucket` | Storage bucket |
| `VITE_FIREBASEmessagingSenderId` | Messaging sender id |
| `VITE_FIREBASEappId` | App id |
| `VITE_FIREBASEmeasurementId` | Analytics measurement id |
| `VITE_STRIPE_PUBLISHABLE_KEY` | Stripe publishable key (`pk_test_...` or `pk_live_...`) |

There is no `VITE_` variable for the API base URL. Frontend calls use `http://localhost:5000` directly.

### `backend/.env`

From `backend/.env.example`. Loaded with `dotenv` in `backend/server.js`.

| Name | Used for |
| --- | --- |
| `STRIPE_SECRET_KEY` | Stripe secret key. Initializes the Stripe SDK. |
| `STRIPE_WEBHOOK_SECRET` | Verifies the `Stripe-Signature` header on `POST /webhook`. |

The Admin SDK does not read Firebase credentials from environment variables in this project. It reads `backend/serviceAccountKey.json`.

## How the frontend talks to the backend

Catalog browsing does not call Express. Products, categories, testimonials, reviews, carts, and favorites use the Firebase client SDK in the browser.

Checkout and orders call the API with `fetch`, except return-page polling, which uses Axios. Each call attaches the current user’s Firebase ID token:

```http
Authorization: Bearer <Firebase ID token>
```

`getAuthToken()` in `store/src/lib/firebase.ts` waits for Firebase Auth and returns `user.getIdToken()`.

| Frontend | Request |
| --- | --- |
| `store/src/components/checkout/Stripe.tsx` | `POST http://localhost:5000/create-checkout-session` with cart lines and the shipping address. The response `clientSecret` opens Embedded Checkout. |
| `store/src/pages/Checkout.tsx` | `POST http://localhost:5000/create-cod-order` for cash on delivery, then navigates to `/checkout/success?order_id=...`. |
| `store/src/components/orders/ordersApi.ts` | `GET http://localhost:5000/orders`. |
| `store/src/pages/ReturnPage.tsx` | `GET http://localhost:5000/order-status/:sessionId` every 3 seconds for up to 60 seconds after Stripe redirects to `/return?session_id=...`. |

Stripe’s `return_url` is hardcoded in the API as `http://localhost:5173/return?session_id={CHECKOUT_SESSION_ID}`. CORS allows only `http://localhost:5173`.

Cash on delivery clears the cart after a successful `201`. Card checkout clears the cart on the return page after the webhook has marked the payment paid. Until that happens, a `404` from `/order-status/:sessionId` means `stripeSessionId` is not on the order yet.

## Firebase

Client initialization is in `store/src/lib/firebase.ts`. It calls `initializeApp`, `getAuth`, `getFirestore`, and `getAnalytics`.

Collections used by the running app:

| Collection | Written by | Read by |
| --- | --- | --- |
| `products` | Seed script | Shop, product page, cart, and the API when pricing and listing orders |
| `categories` | Seed script | Header and shop filters |
| `testimonials` | Seed script | Home page |
| `reviews` | Signed-in client | Product page |
| `carts` | Signed-in client | Cart sync |
| `favorites` | Signed-in client | Favorites sync |
| `orders` | API only | API (`GET /orders`). Rules also allow the owner to read them in Firestore. |
| `webhookEvents` | API only | API, for webhook idempotency |

`store/firebase.json` points the Firebase CLI at `firestore.rules` and `firestore.indexes.json`. The file does not configure Hosting, Functions, or a default project. There is no `.firebaserc` in the repository.

## Stripe

1. The shopper chooses card payment and confirms the shipping form.
2. The frontend asks `POST /create-checkout-session` for a client secret.
3. The API stores a pending order, creates a Checkout Session with `ui_mode: "embedded_page"` and `mode: "payment"`, and puts the Firestore order id in session metadata.
4. Embedded Checkout collects the card in the page.
5. Stripe redirects to `/return`.
6. Stripe sends the webhook. After a paid session, the API stores `stripeSessionId` and marks the order paid and `processing`.
7. The return page polls `/order-status/:sessionId` until that update is visible, then clears the cart.

Cash on delivery skips Stripe. The order is saved as `paymentMethod: "cod"`, `paymentStatus: "pending"`, `status: "pending"`.

## Production deployment

This repository is set up for local development. A hosted production deploy is not configured.

- The frontend, CORS, and the Stripe return URL all use `http://localhost:5173` and `http://localhost:5000`.
- `backend/package.json` has no start script and no process or container config.
- There is no Vercel, Netlify, Docker, or Firebase Hosting config, and no `.firebaserc`.
- `npm run build` in `store/` produces a static `dist` bundle, and `npm run preview` serves that bundle locally. Preview still calls the localhost API.

`store/firebase.json` can be used with the Firebase CLI to deploy Firestore rules and indexes once a Firebase project is selected. That file does not deploy the website or the API.

## What is not in this repository

- No environment variable switches the API URL, CORS origin, or Stripe return URL.
- No backend route changes an order to `completed`. The review button on an order is shown only when `status` is already `completed`.
- No admin dashboard for products or orders.
- `store/src/components/productDetails/ProductDetailsTabs.tsx` is not mounted by the product page. The live product page renders the gallery, summary, and the short review list.
