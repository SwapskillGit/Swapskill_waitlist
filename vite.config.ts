// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

const nitroPreset =
  process.env["NITRO_PRESET"] ||
  (process.env["VERCEL"] ? "vercel" : process.env["RENDER"] ? "render-com" : undefined);

export default defineConfig({
  ...(nitroPreset
    ? {
        nitro: {
          preset: nitroPreset,
          inlineDynamicImports: true,
        } as unknown as { preset: string },
      }
    : {}),
  tanstackStart: {
    server: {
      entry: "server",
    },
  },
});
