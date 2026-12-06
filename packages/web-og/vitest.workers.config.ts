// Runs ONLY the real-render tests (*.render.test.ts) under the Workers runtime
// (workerd via miniflare). workers-og's wasm (satori yoga + resvg) loads through
// workerd's module graph, so it renders a real PNG here — and a blank/throwing
// render (the #56 class) fails the byte/magic assertions. The plain-Node routing
// tests keep their own config (vitest.config.ts); this pool is separate so it
// never touches them.
//
// @cloudflare/vitest-plugin is the renamed @cloudflare/vitest-pool-workers
// (retired at 0.23.0). It exposes the same `cloudflareTest` vitest plugin.
//
// JSX: vitest transforms with oxc, which reads `jsxImportSource: hono/jsx` from
// tsconfig.json. An `esbuild` JSX block here would be ignored.
import { cloudflareTest } from '@cloudflare/vitest-plugin';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  plugins: [
    cloudflareTest({
      // Test-only config (no Service Binding) — see wrangler.test.toml. The
      // plugin loads workers-og's wasm as a module for workerd from this config.
      wrangler: { configPath: './wrangler.test.toml' },
    }),
  ],
  test: {
    include: ['test/**/*.render.test.ts'],
  },
});
