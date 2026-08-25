import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fetchRentalCount } from "./scripts/fetch-rentals.mjs";

function sendJson(res, status, payload) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json");
  res.end(JSON.stringify(payload));
}

export function paystackRentalsPlugin(secretKey) {
  const outFile = resolve("public/rentals.json");

  async function syncPublicFile() {
    if (!secretKey) {
      console.warn("[paystack-rentals] PAYSTACK_SECRET_KEY missing — skipping rentals sync");
      return null;
    }
    const data = await fetchRentalCount(secretKey);
    mkdirSync(dirname(outFile), { recursive: true });
    writeFileSync(outFile, `${JSON.stringify(data, null, 2)}\n`);
    console.log(`[paystack-rentals] synced ${data.rented} successful rentals → public/rentals.json`);
    return data;
  }

  return {
    name: "paystack-rentals",
    async buildStart() {
      try {
        await syncPublicFile();
      } catch (err) {
        console.warn(`[paystack-rentals] build sync failed: ${err.message}`);
      }
    },
    configureServer(server) {
      server.middlewares.use("/api/rentals", async (_req, res) => {
        try {
          if (!secretKey) {
            sendJson(res, 500, { error: "Missing PAYSTACK_SECRET_KEY" });
            return;
          }
          const data = await fetchRentalCount(secretKey);
          sendJson(res, 200, data);
        } catch (err) {
          sendJson(res, 502, { error: err.message || "Failed to fetch rentals" });
        }
      });
    },
  };
}
