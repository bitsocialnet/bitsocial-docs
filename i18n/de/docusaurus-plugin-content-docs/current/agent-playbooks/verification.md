# Verifikation

Wählen Sie Prüfungen anhand des geänderten Verhaltens und der verbleibenden Unsicherheit aus. Verwenden Sie erfolgreiche Belege für denselben Endzustand wieder; führen Sie Prüfungen nach relevanten Änderungen oder Fehlschlägen erneut aus. Ausdrückliche Anforderungen aus CI, Release oder vom Nutzer gelten weiterhin.

| Änderung                                                             | Angemessene Prüfungen                                                                                                                  |
| -------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| Nur Prosa/Kommentare/Formatierung                                    | Diff, Verweise, relevante Generatoren; kein App-Build                                                                                  |
| Quellen/Konfiguration des KI-Workflows                               | `yarn ai-workflow:sync`, `yarn ai-workflow:check`, `yarn ai-workflow:test`                                                             |
| Isolierter Helfer oder isoliertes Skript                             | Gezielter Aufruf/Fixtures sowie Syntax- oder Typ-/Lint-Prüfungen für den betroffenen Code                                              |
| Änderung an gemeinsamer Laufzeit, Abhängigkeiten, Build, Integration | Gezielte Prüfungen der betroffenen Teile plus die relevanten Build-/Typ-/Lint-Prüfungen unten                                          |
| Nur CSS/Theme/Layout                                                 | Betroffene Routen/Viewports/Themes in ausgewählten Browsern; Build, wenn sich Importe, Assets oder die CSS-Verarbeitung geändert haben |
| React-State/Effects/Performance                                      | Betroffenes Verhalten und zutreffende React-Leitlinien; Doctor, wenn seine Diagnosen ein konkretes Problem klären                      |

## Projektprüfungen

- `yarn build:verify` — Englische Website mit Pagefind-Index
- `yarn build` — Vollständiger Vercel-Build aller Sprachen mit Pagefind bei Änderungen an Theme, Übersetzungen oder Build-Konfiguration
- `yarn lint`, `yarn typecheck` und `yarn format:check` decken die bestehenden Gates des Repositorys ab; bei einer eng begrenzten Skriptänderung führen Sie zuerst die gezielten Syntax-, Fixture- und Formatprüfungen für dieses Skript aus.
- Tests für Skripte und Clientzustand — `node --test scripts/__tests__/*.node-test.mjs`
- Änderungen an Manifest oder Lockfile erfordern `corepack yarn install`, `yarn deps:check-pinned` und `yarn deps:check-hardened`. `yarn knip` ist für Abhängigkeiten/Importe nur ein Hinweisgeber.
- Prüfungen für Docs-Übersetzungen stehen in [translations.md](translations.md); führen Sie für eine gezielte Docs-Änderung nicht den Bulk-Writer für Übersetzungen aus.

## Browser-Belege und Zuständigkeit

Verwenden Sie Chrome für kleine, isolierte Browser-Änderungen. Nehmen Sie Firefox und WebKit hinzu bei gemeinsam genutztem CSS, Layout oder Responsive-Verhalten, bei browserabhängigen APIs, umfangreichen Interaktionen, Releases oder ausdrücklichen Cross-Browser-Kriterien. Beziehen Sie betroffene mobile Layouts und Touch-Verhalten ein. Eine bloße Größenänderung des Viewports ist keine Touch-Emulation. Wählen Sie tatsächliche Routen und Inhalte anhand des Quellcodes aus, statt anzunehmen, dass Beispiele verfügbar sind.

Verwenden Sie `playwright-cli` über `./scripts/pw-session.sh`. Maschinenweit ist nur ein Browser aktiv; ausgewählte Engines laufen nacheinander, und jede eigene Sitzung wird gezielt geschlossen, auch nach einem Fehlschlag. Eine autorisierte Sitzung, die dem Aufrufer gehört, verwenden Sie wieder, ohne sie zu schließen. Verwenden Sie niemals ein globales Browser-Cleanup und beenden Sie keinen Server, dessen Eigentümer unklar ist. Für reine Dokumentationsarbeit sind weder Browser noch Server nötig.

Vergleichen Sie bei Performance-Arbeit denselben Ablauf mit gleichwertigem Viewport, Inhalt, Netzwerk-/CPU-Einstellungen, Build-Modus und Messaufwand. Unterscheiden Sie Beobachtungen von vermuteten Ursachen. Verwenden Sie den Profiling-Skill, wenn diese Messungen die eigentliche Anfrage beantworten.

## Abschließende Belege

Ein einziger Agent ist für aufwendige Verifikation zuständig. Prüfen Sie laufende Workloads und serialisieren Sie Installationen, Builds/vollständige Testsuites, Doctor und Browser-Profiling. Berichten Sie Befehle und Ergebnisse sowie konkrete Einschränkungen; fehlende Daten oder eine übersprungene Engine sind kein bestandenes Ergebnis. Tooling-Fixtures verifizieren Formate und Mechanik, nicht die End-to-End-Erkennung durch die jeweilige App oder die Entscheidungsqualität des Modells.

## Automatische React-Prüfungen

`yarn agent:verify` führt die ausgewählten Builds aus, gefolgt von `yarn doctor:check` und `yarn perf:check`. `perf:check` enthält den Selbsttest für Collector-Kompatibilität und absichtliche Regressionen, sodass weder CI noch der Verifikationspfad für Agenten einen separaten `perf:test`-Durchlauf braucht. Profiling und Chromium-Tests verwenden das aktuelle Chrome des Systems in einer Sandbox. Die CI aktualisiert Chrome Stable vor dem Profiling.

- `yarn perf:install` — Chrome-Installation prüfen
- `yarn perf:install --force` — Chrome systemweit installieren oder aktualisieren

Nutzen Sie nach dem vollständigen relevanten Durchlauf Ziel- und Szenariofilter für gezielte Wiederholungen. Die Budgets der Szenarien sind in `scripts/react-perf/config.mjs` explizit festgelegt; bewahren Sie Belege auf und beheben Sie eine Regression, bevor Sie eine begründete Änderung der Baseline in Betracht ziehen. Gewöhnliche Produktions-Builds lassen Bippy weg; separate `build:profile`-Befehle liefern die offizielle Profiling-Instrumentierung von React.
