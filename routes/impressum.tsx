import { define } from "@/utils/app.ts";
import { Header } from "@components/Header.tsx";

export default define.page(() => {
  return (
    <>
      <Header />

      <main class="p-10">
        <h1>Impressum</h1>

        <section class="py-4">
          <h2>Angaben gemäß § 5 DDG</h2>

          <address>
            <span class="bg-accent text-accent-content rounded px-1.5 py-0.5 font-mono">
              Falk Köppe
            </span>
            <br />
            <span class="bg-accent text-accent-content rounded px-1.5 py-0.5 font-mono">
              Lydia-Rabinowitsch-Str. 10B
            </span>
            <br />
            <span class="bg-accent text-accent-content rounded px-1.5 py-0.5 font-mono">
              10557 Berlin
            </span>
          </address>
        </section>

        <section class="py-4">
          <h2>Kontakt</h2>

          <address>
            <span>
              Telefon:{" "}
              <a
                href="tel:+4917644770106"
                class="bg-accent text-accent-content rounded px-1.5 py-0.5 font-mono"
              >
                +49 176 44770106
              </a>
            </span>
            <br />
            <span>
              E-Mail:{" "}
              <a
                href="mailto:falk.koeppe@gmail.com"
                class="link link-accent"
              >
                falk.koeppe@gmail.com
              </a>
            </span>
          </address>
        </section>

        <section class="py-4">
          <h2>Redaktionell verantwortlich (§ 18 Abs. 2 MStV)</h2>

          <address>
            <span class="bg-accent text-accent-content rounded px-1.5 py-0.5 font-mono">
              Falk Köppe
            </span>
            <br />
            <p>Anschrift wie oben</p>
          </address>
        </section>

        <section class="py-4">
          <h2>
            Verbraucherstreitbeilegung / Universalschlichtungsstelle
          </h2>

          <p>
            Wir sind nicht bereit oder verpflichtet, an
            Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle
            teilzunehmen.
          </p>
        </section>

        <section class="py-4">
          <h2>Haftung für Inhalte</h2>

          <p>
            Als Diensteanbieter sind wir gemäß § 7 Abs. 1 DDG für eigene Inhalte
            auf diesen Seiten nach den allgemeinen Gesetzen verantwortlich. Nach
            §§ 8 bis 10 DDG sind wir als Diensteanbieter jedoch nicht
            verpflichtet, übermittelte oder gespeicherte fremde Informationen zu
            überwachen oder nach Umständen zu forschen, die auf eine
            rechtswidrige Tätigkeit hinweisen. Verpflichtungen zur Entfernung
            oder Sperrung der Nutzung von Informationen nach den allgemeinen
            Gesetzen bleiben hiervon unberührt.
          </p>
        </section>

        <section class="py-4">
          <h2>Haftung für Links</h2>

          <p>
            Unser Angebot enthält Links zu externen Websites Dritter, auf deren
            Inhalte wir keinen Einfluss haben. Deshalb können wir für diese
            fremden Inhalte auch keine Gewähr übernehmen. Für die Inhalte der
            verlinkten Seiten ist stets der jeweilige Anbieter oder Betreiber
            der Seiten verantwortlich. Bei Bekanntwerden von Rechtsverletzungen
            werden wir derartige Links umgehend entfernen.
          </p>
        </section>

        <section class="py-4">
          <h2>Urheberrecht</h2>

          <p>
            Die durch die Seitenbetreiber erstellten Inhalte und Werke auf
            diesen Seiten unterliegen dem deutschen Urheberrecht. Beiträge
            Dritter sind als solche gekennzeichnet. Downloads und Kopien dieser
            Seite sind nur für den privaten, nicht kommerziellen Gebrauch
            gestattet.
          </p>
        </section>
      </main>
    </>
  );
});
