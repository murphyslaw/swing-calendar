import { define } from "@/utils/app.ts";
import { Footer } from "@components/Footer.tsx";
import { config } from "@utils/config.ts";

export default define.page(function App({ Component }) {
  return (
    <html lang="de" data-theme="retro">
      <head>
        <title>{config.title}</title>

        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta
          name="description"
          content="Übersicht und Details zu Swing Dance Veranstaltungen in Berlin und Umgebung."
        />
        <meta name="author" content="Falk Köppe" />

        <meta
          name="og:image"
          content={`${config.url}/apple-touch-icon.png`}
        />
        <meta name="og:title" content={config.title} />
        <meta
          name="og:description"
          content="Übersicht und Details zu Swing Dance Veranstaltungen in Berlin und Umgebung."
        />

        <meta
          name="twitter:image"
          content={`${config.url}/apple-touch-icon.png`}
        />
        <meta name="twitter:title" content={config.title} />
        <meta
          name="twitter:description"
          content="Übersicht und Details zu Swing Dance Veranstaltungen in Berlin und Umgebung."
        />

        <link
          rel="apple-touch-icon"
          sizes="180x180"
          href="/apple-touch-icon.png"
        />

        <link
          rel="icon"
          type="image/png"
          sizes="32x32"
          href="/favicon-32x32.png"
        />

        <link
          rel="icon"
          type="image/png"
          sizes="16x16"
          href="/favicon-16x16.png"
        />

        <link rel="manifest" href="/site.webmanifest"></link>
      </head>

      <body>
        <Component />

        <Footer />
      </body>
    </html>
  );
});
