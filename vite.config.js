import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import { paystackRentalsPlugin } from "./vite-plugin-paystack-rentals.js";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  return {
    plugins: [react(), paystackRentalsPlugin(env.PAYSTACK_SECRET_KEY)],
  };
});
