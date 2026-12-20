import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// Port 3000 on loopback is the owner's, so it is the default here. The agent runs its own
// server with `--port 3001 --bypass-lock`: Vite keeps one lock per project and command,
// whatever the port, and the flag keeps the agent's process from holding it.
const LOCAL = { host: "127.0.0.1", port: 3000, strictPort: true } as const;

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: LOCAL,
  preview: LOCAL,
});
