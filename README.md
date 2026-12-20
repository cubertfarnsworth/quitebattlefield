# Die stille Armee – Gemeinsam zur Ruhe!

Ein browserbasiertes Fantasy-Spiel für den Klassenraum. Je länger die Klasse **gemeinsam leise** ist, desto stärker wird
ihre Armee. Danach kämpft die Armee in einer animierten (kindgerechten) Schlacht. Die Ruhezeit der Klasse wird dabei
**immer** gewürdigt – egal, wie der Kampf ausgeht.

* läuft komplett im Browser (Safari/iPad, Chrome, Edge, Firefox) – **keine Installation**
* **kein Server, keine Konten, keine Werbung, kein Tracking**, keine externen Verbindungen
* das Mikrofon misst **nur die Lautstärke** – keine Aufnahme, keine Spracherkennung, keine Übertragung
* **mehrsprachige Oberfläche** (Deutsch, English, Español, Français): kleine **Flagge oben rechts** anklicken – die Wahl wird gemerkt
* optionale **Sprachausgabe** auf Deutsch, Englisch, Spanisch oder Französisch (Einstellungen → Sprachausgabe, auch „Wie die Oberfläche“); verwendet die Stimmen des Geräts bzw. Browsers
* ohne Mikrofon steuert die Lehrkraft die Ruhephase von Hand (manueller Modus)

## Spielablauf

1. Hintergrund wählen (Einstellungen), Mikrofon aktivieren und **kalibrieren** (5 Sekunden Ruhe) – oder ohne Mikrofon spielen.
2. **Ruhephase starten.** Solange es leise genug ist, wächst die Ruhezeit.
3. Einheiten der gewählten **Fraktion** erscheinen bei diesen Ruhezeiten (Beispiel Menschen):

| Ruhezeit | Neue Einheit |
|---|---|
| 0:30 | Schwertkämpfer |
| 1:00 | Bogenschütze |
| 3:00 | Ritter auf Pferd |
| 5:00 | Einhorn |
| 7:00 | Zauberer |
| 10:00 | Drache |
| 15:00 | Held |
| ab 17:00, danach alle 2 Minuten | zufällige **Verstärkung** (eine der sieben Einheiten) – bis zu 24 eigene Einheiten; die Ruhephase läuft ohne Abbruch beliebig lange weiter |

4. Wird es länger als die Toleranzzeit zu laut, **pausiert** die Ruhezeit – sie wird **nie zurückgesetzt**.
5. **Ruhephase beenden**, dann **Kampf starten**. Besiegte Figuren lösen sich in Sternenstaub auf.
6. Positiver Ergebnisbildschirm, dann **Neue Runde**.

## Fraktionen

In den Einstellungen unter **🏰 Fraktionen** wählst du getrennt die **eigene Fraktion** und die **Gegner-Fraktion** (nur vor dem Start änderbar; gleiche Fraktion = Spiegelkampf). Jede Fraktion hat 7 Einheiten, die nacheinander bei 0:30, 1:00, 3:00, 5:00, 7:00, 10:00 und 15:00 Ruhezeit erscheinen:

| Fraktion | Einheiten (in Freischalt-Reihenfolge) |
|---|---|
| **Menschen** | Schwertkämpfer, Bogenschütze, Ritter, Einhorn, Zauberer, Drache, Held |
| **Orks** | Orc-Axtkämpfer, Orc-Bogenschütze, Wolfsreiter, Minotaurus, Troll, Hydra, Ork-Häuptling |
| **Untote** | Skelettkrieger, Skelett-Bogenschütze, Todesritter, Geist, Nekromant, Knochendrache, Lich-König |
| **Elben** | Elbenwächter, Elbenbogenschütze, Hirschreiter, Dryade, Elbenmagier, Baumhirte, Elbenkönigin |
| **Kreuzritter** | Schildträger, Armbrustschütze, Templerritter, Heiliger Löwe, Priester, Kriegsgreif, Großmeister |
| **Dämonen** | Imp, Feuerwerfer, Höllenhund-Reiter, Flammenhexe, Dämonenbeschwörer, Höllendrache, Dämonenfürst |

Alle sechs Fraktionen können als eigene Armee und als Gegner gewählt werden (36 Kombinationen). Im manuellen Balancing zeigt das Menü die Gegner-Regler passend zur Gegner-Fraktion.

Die Gegner passen sich im automatischen Modus der freigeschalteten Armee an (Schwierigkeit: Leicht / Normal /
Herausfordernd / Benutzerdefiniert). Im manuellen Modus stellt die Lehrkraft alle Gegner selbst ein (je nach Gegner-Fraktion).

Tasten: **Leertaste** Pause/Weiter (manueller Modus) · **Enter** Hauptaktion · **S** Einstellungen · **M** Mikrofon-Diagnose · **D** Debug (Ruhezeit ×10).

## Veröffentlichen mit GitHub Pages (kostenlos, ohne Programmierkenntnisse)

1. Auf <https://github.com> anmelden und oben rechts **New repository** wählen. Name z. B. `die-stille-armee`, **Public**, anlegen.
2. Auf der Seite des neuen Repositorys **uploading an existing file** wählen und **den gesamten Inhalt dieses Ordners**
   hineinziehen (`index.html`, `README.md`, `LICENSE`, `ASSETS.md`, `.gitignore`, `.nojekyll`, `package.json`, Ordner `tests` und `extras`).
   Die Datei `index.html` muss direkt im Hauptverzeichnis liegen. Mit **Commit changes** bestätigen.
3. **Settings → Pages**: unter *Build and deployment* bei *Source* **Deploy from a branch** wählen, Branch **main**,
   Ordner **/ (root)**, **Save**.
4. Nach ein bis zwei Minuten ist das Spiel erreichbar unter
   `https://BENUTZERNAME.github.io/die-stille-armee/` – diese Adresse in Safari auf dem iPad öffnen.
5. In der Datei `LICENSE` steht `DEIN NAME` – bitte durch den eigenen Namen ersetzen.

Das Mikrofon funktioniert nur über **HTTPS** (GitHub Pages ist automatisch HTTPS) oder lokal über `localhost`.
Optional kann auf dem iPad über *Teilen → Zum Home-Bildschirm* eine Verknüpfung angelegt werden – das ist nicht nötig.

*Alternative:* In `extras/github-pages-workflow.yml` liegt ein fertiger Workflow, der vor der Veröffentlichung die Tests
ausführt. Dazu die Datei nach `.github/workflows/pages.yml` verschieben und unter *Settings → Pages* als Source
**GitHub Actions** wählen.

## Tests

```
npm test        # oder: node tests/run.js   (benötigt nur Node.js, keine Abhängigkeiten)
```

Geprüft werden u. a. Ruhezeit und Pausieren/Weiterzählen, Geräuschspitzen, Kalibrierung, Mikrofon ohne Signal,
Freischaltzeiten, stabile Gegnerarmee, Kampf mit Maximalarmee und Fairness des automatischen Balancings.

## Datenschutz

Die Lautstärkeauswertung läuft vollständig lokal im Browser. Es werden keine Audiodaten gespeichert oder übertragen,
keine Namen oder Schülerdaten erfasst. Gespeichert werden nur die Spieleinstellungen im `localStorage` des Browsers.
Die Sprachausgabe nutzt die Stimmen des Browsers; bei manchen Browsern können das Online-Stimmen sein (übertragen wird nur der vorgelesene Satz, niemals Mikrofon-Daten). Während die Stimme spricht, wird das Mikrofon nicht als Lärm gewertet.
Die Pegelanzeige in dBFS ist ein relativer digitaler Messwert und keine geeichte Schallpegelmessung in dB(A).

## Bekannte Einschränkungen (ehrlich dokumentiert)

* **Nicht auf einem echten iPad getestet.** Touchbedienung, Mikrofon in Safari und die Leistung auf Schul-iPads
  müssen vor dem Einsatz einmal geprüft werden.
* Die Übersetzungen (Englisch, Spanisch, Französisch) wurden maschinell erstellt und sollten von Muttersprachlern gegengelesen werden. Fehlt irgendwo eine Übersetzung, erscheint der deutsche Text.
* Das Mikrofon wurde in Firefox am Desktop erprobt; weitere Browser/Geräte nur durch Simulation geprüft.
* Mikrofone unterscheiden sich stark. Bei sehr leisen Mikrofonen hilft die Option *Browser-Verstärkung/Filter nutzen*.
* Bei sehr vielen Figuren (> 18) oder langsamer Darstellung schaltet das Spiel die Figuren-Umrisse automatisch ab.
* Die Sprachausgabe hängt von den auf dem Gerät installierten Stimmen ab. Fehlt eine Stimme für eine Sprache, zeigt das Menü einen Hinweis. 
* Die Kämpfe sind bewusst kindgerecht ausbalanciert; die eigene Armee gewinnt in der Regel.

## Lizenz

Code: MIT (siehe `LICENSE`). Grafiken und Sounds werden im Code erzeugt (siehe `ASSETS.md`).
