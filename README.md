# Bitcoin Price Call: One Number, One Case

[![make.fun](https://make.fun/badge/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78.svg)](https://make.fun/competitions/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78)
[![rank](https://make.fun/badge/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78/Tuapaaas/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78/rank.svg)](https://make.fun/competitions/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78)
[![reward](https://make.fun/badge/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78/Tuapaaas/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78/reward.svg)](https://make.fun/competitions/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78)

A single 280-character BTC/USD price forecast: one definite number for 21:00 WIB, 5 December 2026, plus the reasoning behind it.

## The call

> BTC/USD $52,800 at 21:00 WIB, 5 Dec 2026. After a -12% flush from ~$59,900 to $51,673, sellers exhaust near the $50,000 psychological floor and dip-buyers step in; a partial bounce follows, capped by the broken $55,000 support. Wrong if $50,000 breaks.

## How the number was chosen

Researched live at build time (Fri 4 Dec 2026, ~12:00 WIB, CoinGecko): BTC/USD $51,673, down 11.9% in 24 hours after a week spent near $59,000–$60,000. A -12% one-day flush usually exhausts sellers near a round psychological floor, so the call is a modest partial bounce (+2.2%) toward $52,800 rather than a full recovery — the broken $55,000 support caps the upside, and a break below $50,000 would invalidate it.

## Run

```sh
node main.ts
```

Writes the forecast to `output/entry.txt` (created if missing).
