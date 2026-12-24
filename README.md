# GramUdyam

A business and loan guide for first-time rural entrepreneurs, built for **HACK-A-THRONE 2027, Problem Statement P11**.

The user types or speaks one sentence, such as "I have 1 lakh and want to start a dairy in Padra". The app returns a loan plan with every repayment, a local feasibility report and a follow-up chat, in English, Hindi or Gujarati.

## Run it

1. Install Python if you don't have it.
2. Windows: double-click `start.bat`. Mac or Linux: run `./start.sh`.
3. Open http://localhost:8000 in Chrome.
4. For AI: open **AI settings** and paste a Gemini API key from Google AI Studio.

Opening `index.html` directly also works, but map tiles and voice input may not.

The key is stored only in that browser. Never commit it. Before hosting this publicly, put the AI calls behind a small server so visitors cannot use or see the key.

## What it covers

| P11 asks for | Status |
|---|---|
| Project cost, loan amount, scheme selection | Done, tested |
| Quarterly schedule with moratorium | Done, tested |
| Operating cost and working capital | Done, using a 70/20/10 planning assumption |
| Market reach within 5 to 10 km | Estimate from state population density, Census 2011 |
| Opportunities, SWOT, threats, pricing | Gemini, or built-in advice when offline |
| Competitor mapping | OpenStreetMap lookup, plus the user's own count |
| Multilingual | English, Hindi, Gujarati |

## How it works

- `js/finance.js`: loan engine. The AI never calculates loan figures; it receives finished ones.
- `js/ai.js`: Gemini calls, reply checks and backup models.
- `js/advisor.js`: offline report used when AI is unavailable.
- `js/parse.js`: reads a sentence without AI.
- `js/geo.js`: place search, competitor lookup and map.
- `js/data.js`, `js/i18n.js`: reference data and translations.
- `js/app.js`: screen logic.

Run the tests with Node 18 or later:

```bash
node --test tests/*.test.js
```

## Assumptions where the statement is unclear

- Amounts such as "10,00,00" in the statement are read as ₹10,00,000.
- A project of exactly ₹1.40 lakh uses the Micro Finance Scheme.
- Loans are capped at ₹1.25 lakh (Micro Finance) and ₹45 lakh (Term Loan).
- Interest is paid during the moratorium. Principal is repaid in equal instalments (EMI) after it.
- Projects above ₹50 lakh are limited to ₹50 lakh.

## Known limits

- Many village shops are missing from OpenStreetMap, so competitor counts are often too low.
- Prices are rough planning ranges, not live market rates.
- AI text can be wrong, and the Hindi and Gujarati wording needs a native speaker's review.

## Text for the form

> GramUdyam helps first-time rural entrepreneurs plan before they borrow. A user types or speaks their village, business idea and savings in English, Hindi or Gujarati. The app calculates the project cost, selects the correct concessional loan scheme and shows every quarterly payment, including the moratorium. Google Gemini then writes a local feasibility report covering customers, opportunities, SWOT, risks, competitors and prices, and answers follow-up questions. Loan figures always come from tested code, not the AI, and a built-in report works when AI is unavailable.

## Credits

Map data © OpenStreetMap contributors. Leaflet and the Mukta fonts are included under their own licences in `vendor/`.
