/** Shared Paystack fetch used by the Vite plugin and CLI. */

export async function fetchRentalCount(secretKey) {
  if (!secretKey) {
    throw new Error("Missing PAYSTACK_SECRET_KEY");
  }

  const params = new URLSearchParams({
    perPage: "1",
    page: "1",
    status: "success",
  });

  const res = await fetch(`https://api.paystack.co/transaction?${params}`, {
    headers: {
      Authorization: `Bearer ${secretKey}`,
      "Content-Type": "application/json",
    },
  });

  const body = await res.json();

  if (!res.ok || !body.status) {
    throw new Error(body.message || res.statusText || "Paystack request failed");
  }

  return {
    rented: body.meta?.total ?? 0,
    updatedAt: new Date().toISOString(),
  };
}
