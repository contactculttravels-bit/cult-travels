import { readFileSync } from "node:fs";
import vinext from "vinext";
import { defineConfig } from "vite";
import hostingConfig from "./.openai/hosting.json";
import { sites } from "./build/sites-vite-plugin";

const { d1, r2 } = hostingConfig;

type WranglerD1Binding = {
  binding?: string;
  database_name?: string;
  database_id?: string;
  preview_database_id?: string;
  remote?: boolean;
};

function getWranglerD1Binding(bindingName: string | null) {
  if (!bindingName) {
    return null;
  }

  try {
    const rawConfig = readFileSync(new URL("./wrangler.jsonc", import.meta.url), "utf8");
    const normalized = rawConfig
      .replace(/\/\*[\s\S]*?\*\//g, "")
      .replace(/^\s*\/\/.*$/gm, "");
    const parsed = JSON.parse(normalized) as {
      d1_databases?: WranglerD1Binding[];
    };

    return parsed.d1_databases?.find((entry) => entry.binding === bindingName) ?? null;
  } catch {
    return null;
  }
}

const configuredD1 = getWranglerD1Binding(d1);

// macOS Seatbelt blocks FSEvents, so Codex previews need polling for HMR.
const isCodexSeatbeltSandbox = process.env.CODEX_SANDBOX === "seatbelt";

const localBindingConfig = {
  main: "./worker/index.ts",
  compatibility_flags: ["nodejs_compat"],
  d1_databases: d1
    ? [
        {
          binding: d1,
          database_name: configuredD1?.database_name ?? "cult-travels-db",
          database_id: configuredD1?.database_id ?? "2acac595-2b2a-4561-b92d-2384abcbc237",
          preview_database_id:
            configuredD1?.preview_database_id ?? configuredD1?.database_id ?? "2acac595-2b2a-4561-b92d-2384abcbc237",
          remote: configuredD1?.remote ?? true,
        },
      ]
    : [],
  r2_buckets: r2
    ? [
        {
          binding: r2,
          bucket_name: "site-creator-r2",
        },
      ]
    : [],
};

export default defineConfig(async () => {
  // Keep Wrangler and Miniflare state project-local. These are non-secret tool
  // settings; application environment belongs in ignored `.env*` files.
  process.env.WRANGLER_WRITE_LOGS ??= "false";
  process.env.WRANGLER_LOG_PATH ??= ".wrangler/logs";
  process.env.MINIFLARE_REGISTRY_PATH ??= ".wrangler/registry";

  // Wrangler snapshots its log path while the Cloudflare plugin is imported.
  const { cloudflare } = await import("@cloudflare/vite-plugin");

  return {
    server: isCodexSeatbeltSandbox
      ? { watch: { useFsEvents: false, usePolling: true } }
      : undefined,
    plugins: [
      vinext(),
      sites(),
      cloudflare({
        viteEnvironment: { name: "rsc", childEnvironments: ["ssr"] },
        config: localBindingConfig,
      }),
    ],
  };
});
