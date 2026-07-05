import { define } from "@/utils/app.ts";
import { Header } from "@components/Header.tsx";
import { IconInfo } from "@components/icons/IconInfo.tsx";

export default define.page(() => {
  return (
    <>
      <Header />

      <main class="p-10 flex flex-col gap-4">
        <h2>Funktionsweise</h2>

        <div class="alert items-start">
          <IconInfo class="h-6 w-6 shrink-0 stroke-current" />

          <span>
            Aktuell werden alle relevanten, eingetragenen Events aus dem
            öffentlichen Kalender{" "}
            <a href="http://swinginberlin.de" target="_blank" class="link">
              http://swinginberlin.de
            </a>{" "}
            manuell synchronisiert. Dadurch sind die dargestellten
            Veranstaltungen zum Teil nicht immer identisch zu dem öffentlichen
            Kalender.
          </span>
        </div>

        <h2>Features</h2>

        <div class="flex flex-wrap gap-4">
          <div class="flex flex-col">
            <h3 class="text-xl">Sicherheit</h3>
            <span class="stat-desc">
              Sichere Web-Verbindung, ohne Warnhinweis
            </span>
          </div>

          <div class="flex flex-col">
            <h3 class="text-xl">Benutzerfreundlichkeit</h3>
            <span class="stat-desc">
              Benutzerfreundliche Anzeige und Handhabung auf Mobilgeräten
            </span>
          </div>

          <div class="flex flex-col">
            <h3 class="text-xl">Aktive Veranstaltungen</h3>
            <span class="stat-desc">
              Hervorhebung von gerade aktiven Veranstaltungen
            </span>
          </div>

          <div class="flex flex-col">
            <h3 class="text-xl">Installierbare App</h3>
            <span class="stat-desc">
              Als App auf einem Smartphone installierbar
            </span>
          </div>
        </div>

        <h2>Roadmap</h2>

        <ul class="list list-disc list-inside">
          <li>
            Automatische Synchronisation mit dem öffentlichen Kalender
            mindestens zweimal am Tag
          </li>
          <li>Login und Adminoberfläche für Event-Veranstalter*innen</li>
          <li>Markieren von gestrichenen Veranstaltungen</li>
          <li>Markieren von Veranstaltungen mit Live-Bands</li>
          <li>Strukturierte und detaillierte Informationen zu Bands und DJs</li>
          <li>Filtermöglichkeiten auf der Übersichtsseite</li>
          <li>
            Hervorhebung der verschiedenen Tanzrichtungen auf der Veranstaltung
          </li>
          <li>
            Strukturierte Unterstützung unterschiedlicher Arten von
            Veranstaltungen, wie Workshops oder Kursen
          </li>
          <li>Strukturierte Anzeige von Preisinformationen</li>
          <li>Unterstützung mehrere Sprachen</li>
          <li>
            Suchmaschinenoptimierung für leichtere Auffindbarkeit aller
            Veranstaltungen
          </li>
          <li>
            Detaillierte Informationen zu Veranstaltungsorten und
            Veranstalter*innen, wie Fotos und Verlinkungen
          </li>
        </ul>

        <div class="alert alert-info items-start">
          <IconInfo class="h-6 w-6 shrink-0 stroke-current" />

          <span>
            Schreibt mich gern jederzeit unter{" "}
            <a href="mailto:falk.koeppe@gmail.com" target="_blank" class="link">
              falk.koeppe@gmail.com
            </a>{" "}
            an, falls ihr Feedback, Ideen oder Kritik habt.
          </span>
        </div>
      </main>
    </>
  );
});
