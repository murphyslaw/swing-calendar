export function Footer() {
  return (
    <footer class="footer footer-horizontal footer-center bg-base-200 text-base-content rounded p-10">
      <nav class="grid grid-flow-col gap-4">
        <a class="link link-hover" href="/how-it-works">Features</a>
        <a class="link link-hover" href="/about">Über mich</a>
        <a class="link link-hover" href="/impressum">Impressum</a>
      </nav>

      <aside>
        <p>
          In Berlin mit ❤️ erstellt von{" "}
          <a href="http://github.com/murphyslaw" target="_blank">Murphyslaw</a>
        </p>
      </aside>
    </footer>
  );
}
