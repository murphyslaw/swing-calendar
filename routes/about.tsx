import { define } from "@/utils/app.ts";
import { Header } from "@components/Header.tsx";

export default define.page(() => {
  return (
    <>
      <Header />

      <main class="p-10 flex flex-col gap-4">
        <div class="hero bg-base-200 min-h-screen">
          <div class="hero-content flex-col lg:flex-row items-start">
            <img
              src="/falk-profile.jpg"
              class="w-full rounded-lg shadow-2xl"
              alt="Profile picture of Falk Köppe"
            />

            <div class="flex flex-col gap-8">
              <h1 class="text-5xl font-bold">
                Über mich
              </h1>

              <p>
                Hallo, mein Name ist <span class="highlight">Falk</span>{" "}
                und ich tanze schon eine Weile in der{" "}
                <span class="highlight">Berliner Swing Dance Szene</span>{" "}
                und bin fast täglicher Nutzer des{" "}
                <a
                  href="http://swinginberlin.de"
                  target="_blank"
                  class="link link-primary"
                >
                  http://swinginberlin.de
                </a>{" "}
                Kalenders.
              </p>

              <p>
                In meinen Augen könnte den{" "}
                <span class="highlight">Tänzer*innen</span>, den{" "}
                <span class="highlight">Live-Bands</span>, den
                <span class="highlight">Event-Veranstalter*innen</span>, den
                {" "}
                <span class="highlight">Tanzlehrer*innen</span> und{" "}
                <span class="highlight">Tanzschulen</span>{" "}
                ein deutlich größerer Mehrwert geboten werden, wenn aktiv und
                mit dem Feedback der Community an einer Seite zur Auflistung
                aller Berliner Swing Dance Veranstaltungen gebastelt werden
                würde.
              </p>

              <p>
                Mit diesem Gedanken im Hinterkopf ist diese Seite als ein
                kleines Hobby-Projekt entstanden, auf der ich versuche einige
                erweiterte, hilfreiche Funktionen für das vergnügliche
                Teilnehmen an und Abtauchen in die Berliner Swing Dance
                Community bereitzustellen.
              </p>

              <a
                class="btn btn-accent"
                href="mailto:falk.koeppe@gmail.com"
                target="_blank"
              >
                Kontaktieren
              </a>
            </div>
          </div>
        </div>
      </main>
    </>
  );
});
