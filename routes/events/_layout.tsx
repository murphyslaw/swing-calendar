import { define } from "@/utils/app.ts";
import { Header } from "@components/Header.tsx";

export default define.layout(({ Component }) => {
  return (
    <>
      <Header />

      <main class="p-10">
        <Component />
      </main>
    </>
  );
});
