/**
 * Fetch rental / transaction counts from Paystack.
 *
 * Usage:
 *   1. Copy .env.example → .env and set PAYSTACK_SECRET_KEY
 *   2. npm run transactions
 *
 * Optional filters:
 *   STATUS=success FROM=2024-01-01 TO=2024-12-31 npm run transactions
 */

import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fetchRentalCount } from "./fetch-rentals.mjs";

const SECRET = process.env.PAYSTACK_SECRET_KEY;

if (!SECRET) {
  console.error(
    "Missing PAYSTACK_SECRET_KEY.\n" +
      "Add it to a .env file (see .env.example) or export it, then run:\n" +
      "  node --env-file=.env scripts/get-transaction-count.mjs"
  );
  process.exit(1);
}

const status = process.env.STATUS || "success";
const params = new URLSearchParams({ perPage: "1", page: "1", status });
if (process.env.FROM) params.set("from", process.env.FROM);
if (process.env.TO) params.set("to", process.env.TO);

const url = `https://api.paystack.co/transaction?${params}`;

const res = await fetch(url, {
  headers: {
    Authorization: `Bearer ${SECRET}`,
    "Content-Type": "application/json",
  },
});

const body = await res.json();

if (!res.ok || !body.status) {
  console.error("Paystack error:", body.message || res.statusText);
  process.exit(1);
}

const total = body.meta?.total ?? 0;

console.log(
  JSON.stringify(
    {
      total,
      status,
      from: process.env.FROM || null,
      to: process.env.TO || null,
      page: body.meta?.page,
      pageCount: body.meta?.pageCount,
      perPage: body.meta?.perPage,
    },
    null,
    2
  )
);

// Keep the homepage data file in sync when counting successful rentals.
if (status === "success" && !process.env.FROM && !process.env.TO) {
  const data = await fetchRentalCount(SECRET);
  const outFile = resolve("public/rentals.json");
  mkdirSync(dirname(outFile), { recursive: true });
  writeFileSync(outFile, `${JSON.stringify(data, null, 2)}\n`);
  console.log(`Wrote public/rentals.json (${data.rented} rentals)`);
}
