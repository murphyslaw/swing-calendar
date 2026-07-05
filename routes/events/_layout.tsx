import { define } from "@/utils/app.ts";

export default define.layout(({ Component }) => {
  return (
    <div>
      <p>Events Layout</p>

      <a href="/">Zurück zur Übersicht</a>

      <main>
        <Component />
      </main>
    </div>
  );
});
