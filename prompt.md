# Prompt: limit-bar

Der Prompt, mit dem der Mod für Claude Code gebaut wurde: eine Zeile über dem Eingabefeld mit 5-Stunden- und Wochenlimit.

```text
Bau mir einen Mod für Claude Code namens "limit-bar", der direkt über dem
Eingabefeld mein 5-Stunden-Limit und mein Wochenlimit als Balken zeigt.

Anzeige:
- Alles in einer Zeile: 5-Stunden-Limit (five_hour) und Wochenlimit (seven_day)
  nebeneinander, z. B. "5h [Balken] 42.5% ↻ 2h 15m   Woche [Balken] 73% ↻ 3d 4h"
- Nach dem ↻ steht die Zeit bis zum Reset, ab einem Tag in Tagen und Stunden
- Balken 12 Zeichen breit, als farbige Fläche statt aus Textzeichen
- Farbe je Balken: grün unter 75 %, orange ab 75 %, rot ab 90 %

Verhalten:
- Die Werte kommen aus den Rate-Limits von Claude Code und aktualisieren sich
  bei jeder Änderung
- Die Zeile ist immer sichtbar, auch vor der ersten Antwort. Nur wenn Claude
  Code dort eine Umfrage zeigt, macht sie Platz
- Den letzten Wert beider Limits speichern und beim Start einer neuen Session
  sofort zeigen. Fehlt ein neuer Messwert, bleibt der letzte stehen
- Ist die Reset-Zeit vorbei: "0%". Gibt es noch keinen Wert: "–"

Installation:
- Lege den fertigen Mod unter ~/.claude/skills/limit-bar ab, damit er in jeder
  Session automatisch lädt, und lass keine zweite Kopie im Entwicklungsordner
- Schreibe Tests, validiere den Mod und prüfe mit "claude plugin list", dass er
  als geladen erscheint
```
