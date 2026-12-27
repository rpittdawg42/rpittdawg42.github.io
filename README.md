# Rio Pittman portfolio

A static website of dated stock pitches, scored against the S&P 500. It runs free on GitHub Pages with no build step.

## Files

- `index.html` – the page
- `style.css` – the look
- `data.js` – every pitch and the about text. This is the only file to edit.
- `prices.js` – latest closing prices, written automatically after each trading day
- `scripts/update_prices.py` and `.github/workflows/prices.yml` – the daily price update
- `.nojekyll` – tells GitHub Pages to serve the files as they are

## Add a pitch

1. Open `data.js`.
2. Copy one whole pitch block, from `{` to `},`, and paste it at the top of the `pitches` list.
3. Change the values: ticker, company, side, date (YYYY-MM-DD), entry price, S&P 500 at entry, thesis, catalysts, risks, target.
4. Save and upload the file to the repository.

## Prices

Open pitches and the S&P 500 update by themselves from Yahoo Finance at 5:30 PM New York time each weekday. To run it now, open the Actions tab, pick Update prices and press Run workflow. If a ticker can't be fetched it keeps its last price. The `price` in `data.js` is only used for closed pitches or as a fallback.

## Close a pitch

Set `status` to `"closed"`, put the exit price in `price`, and fill in `exitDate` and `spxOut` (the S&P 500 on the exit date).

## Scoring

Return is price over entry, minus one (inverted for a short). The S&P 500 return covers the same dates. Headline figures are equal-weight averages of all pitches. Price returns only, no dividends.

Personal paper portfolio for learning. Not investment advice.
