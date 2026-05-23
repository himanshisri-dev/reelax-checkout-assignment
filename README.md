# Reelax Checkout — Frontend Assignment

A pixel-perfect React implementation of the **Checkout - Review** screen from the Figma assignment.

## Tech Stack
- React 18 + TypeScript (Create React App)
- Component-based architecture
- Pure CSS (no external UI libraries)

## Components

| Component | Description |
|-----------|-------------|
| `Navbar` | Top navigation bar with search, Upgrade, Create Campaign buttons |
| `CheckoutPage` | Page wrapper — back-link, layout, save toast |
| `BillingForm` | Left panel — all billing fields with client-side validation |
| `OrderSummary` | Right panel — plan card, wallet, coupon selector, totals, CTA |

## Features
- Pixel-perfect match to Figma design
- Client-side form validation with inline error messages
- Dynamic coupon selection with live price recalculation (subtotal + 18% GST)
- Wallet balance toggle
- State → City cascading dropdowns (Indian states/cities)
- Fully responsive (stacks vertically on mobile)
- Reusable, typed React components

## Getting Started

```bash
npm install
npm start       # dev server at http://localhost:3000
npm run build   # production build
```

## Project Structure

```
src/
├── components/
│   ├── Navbar.tsx / .css
│   ├── CheckoutPage.tsx / .css
│   ├── BillingForm.tsx / .css
│   └── OrderSummary.tsx / .css
├── App.tsx
└── App.css
```
