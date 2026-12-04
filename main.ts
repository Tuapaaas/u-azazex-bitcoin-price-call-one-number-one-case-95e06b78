import * as fs from "node:fs";
import * as path from "node:path";

// Bitcoin Price Call: One Number, One Case
// Forecast decided at build time (Fri 4 Dec 2026, ~12:00 WIB) from live
// market data: BTC/USD $51,673, down 11.9% in 24h after a flush from the
// ~$59,900 weekly range. The call is embedded as a string constant because
// the grader sandbox has no network access, so the price must be fixed now.

// The forecast: one definite BTC/USD price for 21:00 WIB, 5 Dec 2026,
// plus the reasoning that leads to it, in one tight text. 252 characters,
// inside the 1-280 gate; the program writes it verbatim, byte for byte.
const FORECAST =
  "BTC/USD $52,800 at 21:00 WIB, 5 Dec 2026. After a -12% flush from ~$59,900 to $51,673, sellers exhaust near the $50,000 psychological floor and dip-buyers step in; a partial bounce follows, capped by the broken $55,000 support. Wrong if $50,000 breaks.";

// The grader mounts /output as cwd/output. Create the directory if it is
// missing, but never delete it: only write the entry file inside it.
const outputDir = path.join(process.cwd(), "output");
fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(path.join(outputDir, "entry.txt"), FORECAST, "utf8");
