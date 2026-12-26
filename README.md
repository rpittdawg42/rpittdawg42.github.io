# Rio Pittman portfolio

A static website of dated stock pitches, scored against the S&P 500. It runs free on GitHub Pages with no build step.

## Files

- `index.html` – the page
- `style.css` – the look
- `data.js` – every pitch, the S&P 500 level and the about text. This is the only file to edit.
- `.nojekyll` – tells GitHub Pages to serve the files as they are

## Add a pitch

1. Open `data.js`.
2. Copy one whole pitch block, from `{` to `},`, and paste it at the top of the `pitches` list.
3. Change the values: ticker, company, side, date (YYYY-MM-DD), entry price, S&P 500 at entry, thesis, catalysts, risks, target.
4. Save and upload the file to the repository.

## Update prices

Change each open pitch's `price`, then `spxNow` and `pricesAsOf` at the top of `data.js`.

## Close a pitch

Set `status` to `"closed"`, put the exit price in `price`, and fill in `exitDate` and `spxOut` (the S&P 500 on the exit date).

## Scoring

Return is price over entry, minus one (inverted for a short). The S&P 500 return covers the same dates. Headline figures are equal-weight averages of all pitches. Price returns only, no dividends.

Personal paper portfolio for learning. Not investment advice.
