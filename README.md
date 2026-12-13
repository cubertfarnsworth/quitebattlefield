# Die stille Armee – Gemeinsam zur Ruhe!

Ein browserbasiertes Fantasy-Spiel für den Klassenraum. Je länger die Klasse **gemeinsam leise** ist, desto stärker wird
ihre Armee. Danach kämpft die Armee in einer animierten (kindgerechten) Schlacht. Die Ruhezeit der Klasse wird dabei
**immer** gewürdigt – egal, wie der Kampf ausgeht.

* läuft komplett im Browser (Safari/iPad, Chrome, Edge, Firefox) – **keine Installation**
* **kein Server, keine Konten, keine Werbung, kein Tracking**, keine externen Verbindungen
* das Mikrofon misst **nur die Lautstärke** – keine Aufnahme, keine Spracherkennung, keine Übertragung
* ohne Mikrofon steuert die Lehrkraft die Ruhephase von Hand (manueller Modus)

## Spielablauf

1. Hintergrund wählen (Einstellungen), Mikrofon aktivieren und **kalibrieren** (5 Sekunden Ruhe) – oder ohne Mikrofon spielen.
2. **Ruhephase starten.** Solange es leise genug ist, wächst die Ruhezeit.
3. Einheiten erscheinen bei diesen Ruhezeiten:

| Ruhezeit | Neue Einheit |
|---|---|
| 0:30 | Schwertkämpfer |
| 1:00 | Bogenschütze |
| 3:00 | Ritter auf Pferd |
| 5:00 | Einhorn |
| 7:00 | Zauberer |
| 10:00 | Drache |

4. Wird es länger als die Toleranzzeit zu laut, **pausiert** die Ruhezeit – sie wird **nie zurückgesetzt**.
5. **Ruhephase beenden**, dann **Kampf starten**. Besiegte Figuren lösen sich in Sternenstaub auf.
6. Positiver Ergebnisbildschirm, dann **Neue Runde**.

Die Gegner passen sich im automatischen Modus der freigeschalteten Armee an (Schwierigkeit: Leicht / Normal /
Herausfordernd / Benutzerdefiniert). Im manuellen Modus stellt die Lehrkraft alle Gegner selbst ein (Orc-Axtkämpfer,
Orc-Bogenschützen, Trolle, Schwarze Ritter, Minotauren, Hydren).

Tasten: **Leertaste** Pause/Weiter (manueller Modus) · **Enter** Hauptaktion · **S** Einstellungen · **M** Mikrofon-Diagnose · **D** Debug (Ruhezeit ×10).

## Datenschutz

Die Lautstärkeauswertung läuft vollständig lokal im Browser. Es werden keine Audiodaten gespeichert oder übertragen,
keine Namen oder Schülerdaten erfasst. Gespeichert werden nur die Spieleinstellungen im `localStorage` des Browsers.
Die Pegelanzeige in dBFS ist ein relativer digitaler Messwert und keine geeichte Schallpegelmessung in dB(A).

## Bekannte Einschränkungen (ehrlich dokumentiert)

* **Nicht auf einem echten iPad getestet.** Touchbedienung, Mikrofon in Safari und die Leistung auf Schul-iPads
  müssen vor dem Einsatz einmal geprüft werden.
* Das Mikrofon wurde in Firefox am Desktop erprobt; weitere Browser/Geräte nur durch Simulation geprüft.
* Mikrofone unterscheiden sich stark. Bei sehr leisen Mikrofonen hilft die Option *Browser-Verstärkung/Filter nutzen*.
* Bei sehr vielen Figuren (> 18) oder langsamer Darstellung schaltet das Spiel die Figuren-Umrisse automatisch ab.
* Die Kämpfe sind bewusst kindgerecht ausbalanciert; die eigene Armee gewinnt in der Regel.

## Lizenz

Code: MIT (siehe `LICENSE`). Grafiken und Sounds werden im Code erzeugt (siehe `ASSETS.md`).
