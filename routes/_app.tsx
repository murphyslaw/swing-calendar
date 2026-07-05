import { define } from "@/utils/app.ts";

export default define.page(function App({ Component }) {
  return (
    <html lang="de" data-theme="retro">
      <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />

        <title>Swing Calendar</title>
      </head>

      <body>
        <Component />
      </body>
    </html>
  );
});
