// Everything the site shows lives in this file. Edit it, save, and upload it to GitHub.
// Dates are written YYYY-MM-DD. Prices are plain numbers (no $ sign or commas).
// Leave a value as null when you don't have it yet.

window.PORTFOLIO = {
  name: "Rio Pittman",

  bio: "Economics student at Texas A&M, finishing my BS in December 2026 and starting the MS in Finance in spring 2027. I interned at UTIMCO in 2026, where I built long-short factor portfolios around valuation spreads, and I'll intern at TRS in summer 2027. Preparing for CFA Level II.",

  // The S&P 500's latest close, and the date of that close. Update these whenever you update prices.
  spxNow: 7430.93,
  pricesAsOf: "2026-12-24",

  // One block per pitch, in any order (the site sorts newest first).
  // To add a pitch, copy a whole block from { to }, paste it at the top of the list, and change the values.
  pitches: [
    {
      ticker: "GRAB",
      company: "Grab Holdings",
      side: "long",            // "long" or "short"
      date: "2026-12-25",      // pitch date
      entry: 2.75,             // price at the pitch
      spxIn: 7430.93,          // S&P 500 at the pitch
      price: 2.75,             // latest price (or exit price once closed)
      target: 7.50,
      targetNote: "by 2030",
      status: "open",          // "open" or "closed"
      exitDate: null,          // fill in when closed
      spxOut: null,            // S&P 500 on the exit date, when closed
      thesis: "A similar thesis to Uber, leaning on the mobility and food delivery side. Grab has a very strong network that isn't likely to be taken out soon, even with Waymo and Tesla coming: the driver base, the system and the logistics are built-in advantages. Southeast Asia is growing fast and many people still don't have phones, so mobility has natural growth ahead. Grab has the best mapping for hard-to-navigate areas and existing relationships with governments in the region. Autonomous vehicles will arrive much more slowly there than in the US, which gives Grab a bigger buffer: it can watch how autonomy plays out in the US, learn, defend itself, and maybe use it to raise profit.",
      catalysts: "Rising phone adoption and fast growth across Southeast Asia lifting rides and deliveries.",
      risks: "Southeast Asia is separate markets, each with local rivals (for example GoTo in Indonesia), so the network is strong city by city, not region-wide. Growth only pays if Grab can raise prices without drivers and riders leaving."
    },
    {
      ticker: "QXO",
      company: "QXO, Inc.",
      side: "long",
      date: "2026-12-25",
      entry: 10.81,
      spxIn: 7430.93,
      price: 10.81,
      target: 30,
      targetNote: "rough, by 2030",
      status: "open",
      exitDate: null,
      spxOut: null,
      thesis: "I trust Brad Jacobs' process, and we've seen it work before: buy boring businesses in fragmented industries, roll them up, and give each one the scale and network it couldn't get on its own. To me this is a housing market play, and a less risky one than something like RH. High rates and a weak housing market are temporary headwinds. While they last, struggling building-products companies get cheaper, and QXO has the access to capital, through Jacobs' reputation and relationships, to buy them opportunistically. Yet the stock has fallen a lot.",
      catalysts: "Rates eventually coming down and a push on affordability bringing more home sales and projects. Acquisitions of building-products companies at attractive prices during the downturn.",
      risks: "Overpaying for deals and the debt taken on to fund them, which shows up as poor return on invested capital; Jacobs' track record is the main offset. Rate sensitivity two ways: customers financing roofs and other projects, and QXO's own borrowing for acquisitions. Roofing is mostly repair and replacement, so rate cuts may help less than expected. Tripwire to set: a debt-to-EBITDA ceiling, or a deal priced well above past multiples."
    }
  ]
};
