/**
 * The script imports external public calendar events into the apps event storage. It normalizes
 * event data and maps it to the app event schema.
 *
 * Usage:
 *   deno run --allow-env --allow-net --env-file scripts/import.ts
 */

import { Importer } from "@/lib/importer.ts";
import { config } from "@utils/config.ts";

const importer: Importer = new Importer(config);

try {
  await importer.import();
} catch (error) {
  console.error("❌ Process failed:", error);
  Deno.exit(1);
}
