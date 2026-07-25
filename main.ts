import { Importer } from "@/lib/importer.ts";
import type { State } from "@/utils/app.ts";
import { config } from "@utils/config.ts";
import { App, staticFiles } from "fresh";

export const app = new App<State>();

app.use(staticFiles());

// Include file-system based routes here
app.fsRoutes();

if (Deno.cron) {
  Deno.cron("Import events every three hours", "0 */3 * * *", async () => {
    const importer: Importer = new Importer(config);

    try {
      await importer.import();
    } catch (error) {
      console.error("❌ Process failed:", error);
      Deno.exit(1);
    }
  });
}
