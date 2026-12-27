"""Fetch the latest daily closes for every ticker in data.js and the S&P 500,
then rewrite prices.js. A ticker that can't be fetched keeps its old price."""
import json, re, sys, urllib.request, datetime

UA = {"User-Agent": "Mozilla/5.0 (portfolio price updater)"}

def get(url):
    req = urllib.request.Request(url, headers=UA)
    with urllib.request.urlopen(req, timeout=30) as r:
        return r.read().decode("utf-8")

def yahoo(sym):
    data = json.loads(get(f"https://query1.finance.yahoo.com/v8/finance/chart/{sym}?range=10d&interval=1d"))
    res = data["chart"]["result"][0]
    ts, closes = res["timestamp"], res["indicators"]["quote"][0]["close"]
    gmt = res["meta"].get("gmtoffset", 0)
    pts = [(t, c) for t, c in zip(ts, closes) if c is not None]
    t, c = pts[-1]
    day = datetime.datetime.utcfromtimestamp(t + gmt).strftime("%Y-%m-%d")
    return day, round(float(c), 4)

def fetch(sym):
    for attempt in (1, 2):
        try:
            return yahoo(sym)
        except Exception as e:
            print(f"  Yahoo {sym} try {attempt} failed: {e}")
    return None

def main():
    src = open("data.js", encoding="utf-8").read()
    tickers = sorted(set(re.findall(r'ticker:\s*"([A-Za-z0-9.\-]+)"', src)))
    old = {"asOf": None, "spx": None, "tickers": {}}
    try:
        m = re.search(r"window\.PRICES\s*=\s*(\{.*\});", open("prices.js", encoding="utf-8").read(), re.S)
        old = json.loads(m.group(1))
    except Exception as e:
        print("No usable prices.js yet:", e)

    spx = fetch("%5EGSPC")
    out = {"asOf": old.get("asOf"), "spx": old.get("spx"), "tickers": dict(old.get("tickers", {}))}
    if spx:
        out["asOf"], out["spx"] = spx[0], round(spx[1], 2)
        print("S&P 500", spx)
    for t in tickers:
        got = fetch(t)
        if got:
            out["tickers"][t] = round(got[1], 2)
            print(t, got)
        else:
            print(t, "kept", out["tickers"].get(t))
    out["tickers"] = {k: out["tickers"][k] for k in sorted(out["tickers"]) if k in tickers}

    text = ("// Written automatically after each trading day by .github/workflows/prices.yml.\n"
            "// Edits here get overwritten. Pitches themselves live in data.js.\n"
            "window.PRICES = " + json.dumps(out) + ";\n")
    open("prices.js", "w", encoding="utf-8").write(text)
    if not spx:
        sys.exit("Could not fetch the S&P 500; nothing new to publish.")

main()
