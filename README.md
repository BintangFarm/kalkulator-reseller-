# Reseller Profit Calculator

A financial calculator designed for resellers, dropshippers, and marketplace sellers in Indonesia (Shopee & Tokopedia / TikTok Shop).

## Key Features

1. **Shopee Calculator**: Selling Price Calculator, ROAS Calculator, Break-Even ROAS, Target ROAS, Maximum Advertising Budget, Profit After Ads, and Net Profit Margin.
2. **Tokopedia / TikTok Shop Calculator**: Selling Price Calculator, ROI Calculation (Ad ROI & Business ROI), Platform Commission & Dynamic Commission with maximum fee caps, Maximum Advertising Budget, and Profit After Ads.
3. **Product Management (SKU)**: Save, edit, and delete products, view calculation history, and export data to CSV/PDF (using LocalStorage).
4. **Dashboard & Monthly Simulation**: 7-day, 30-day, and 90-day simulations with sales growth and decline scenarios of ±20%.

## Technology Stack

- **Framework**: Next.js App Router (TypeScript)
- **Styling**: Tailwind CSS + Modular UI Components
- **Icons**: Lucide React
- **Precision Calculations**: Decimal.js
- **Forms & Validation**: React Hook Form + Zod
- **Charts**: Recharts
- **Testing**: Vitest (Unit Testing)

## Installation & Setup

```bash
npm install
npm run dev
```

Open your browser and navigate to:

`http://localhost:3000`

## Available Scripts

- `npm run dev` — Start the development server.
- `npm run build` — Build the application for production.
- `npm run test` — Run the complete unit test suite using Vitest.
- `npm run lint` — Run ESLint to check code quality.

## Project Structure & Important Directories

- `src/lib/calculations/` — Contains all financial calculation formulas, independent of React components.
- `src/config/marketplace/` — Marketplace fee and commission configurations for Shopee and Tokopedia.
- `src/features/calculator/` — UI components and features for Shopee and Tokopedia calculators.
- `docs/HOW-TO-EDIT.md` — Quick guide explaining where to find and edit important project files.
