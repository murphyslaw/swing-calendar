import { define } from "@/utils/app.ts";

export default define.layout(({ Component }) => {
  return (
    <div>
      <p>Admin Layout</p>

      <main>
        <Component />
      </main>
    </div>
  );
});
