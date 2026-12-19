import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// Port 3001 on loopback is the agent's port; 3000 belongs to the owner.
const LOCAL = { host: "127.0.0.1", port: 3001, strictPort: true } as const;

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: LOCAL,
  preview: LOCAL,
});
