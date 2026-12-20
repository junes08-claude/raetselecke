# Rätselecke

Jeden Tag neue Rätsel aus Wörtern, Zahlen, Geografie und Fußball. Kostenlos und ohne Anmeldung. Der Spielstand wird nur im Browser gespeichert (`localStorage`).

**[Jetzt spielen](https://junes08-claude.github.io/raetselecke/)**

*English: A free collection of German-language daily puzzles with words, numbers and geography. No sign-up, no build step, installable and playable offline. Contributions are welcome.*

## Spiele

| Kategorie | Spiel | Kurz erklärt |
|---|---|---|
| Wörter | Wort-Raten | Finde das Wort mit 5 Buchstaben in 6 Versuchen |
| Wörter | Vier Gruppen | Sortiere 16 Wörter in 4 Gruppen |
| Zahlen | Zahlenschloss | Knacke den Zahlencode mit Hinweisen |
| Zahlen | Zielzahl | Erreiche die Zielzahl mit + − × ÷ |
| Zahlen | Mini-Sudoku | 4×4 oder 6×6 Sudoku |
| Geografie | Länder-Rätsel | Erkenne das Land an seinem Umriss |
| Geografie | Hauptstädte-Quiz | 10 Fragen zu Hauptstädten |
| Geografie | Flaggen-Quiz | 10 Flaggen erkennen |
| Spezial | Einzelstück | 7 Fragen in den Welten Meer, Geografie und Minecraft. Gesucht ist die seltenste richtige Antwort |
| Fußball | Fußball-Quiz | 10 Fragen zu WM, EM, Bundesliga, Vereinen, Spielern und Regeln |

Jedes Spiel hat einen **Täglich**-Modus (ein Rätsel pro Tag, für alle gleich) und einen **Endlos**-Modus mit drei Schwierigkeitsstufen. Bei Einzelstück ist die Seltenheit geschätzt: Die Antwortlisten in `index.html` (`ES_CATS`) sind von häufig nach selten sortiert, daraus wird „1 zu …“ berechnet. Neue Antworten einfach an der passenden Stelle in die Liste einfügen. Die Fragen fürs Fußball-Quiz stehen in `index.html` unter `FB_Q`, sortiert nach Leicht, Mittel und Schwer (je Frage: Thema, Frage, richtige Antwort, drei falsche).

Eine Gesamt-Statistik mit Tages-Serie öffnet sich über das Balken-Symbol oben rechts.

## Starten

Die Seite braucht keinen Build. Zum Ausprobieren auf dem eigenen Rechner im Projektordner einen kleinen Webserver starten und `http://localhost:8000` öffnen:

```bash
python3 -m http.server 8000
```

Online läuft sie über GitHub Pages. Dort wird auch der Offline-Speicher (`sw.js`) aktiv, und die Seite lässt sich als App installieren.

## Dateien

- `index.html`: die ganze Seite mit allen Spielen (HTML, CSS und JavaScript)
- `laender.json`: Länder mit Umrissen, Hauptstädten und Flaggen für Länder-Rätsel und Hauptstädte-Quiz
- `flaggen.json`: Liste der Flaggen (Code, Name, Kontinent) fürs Flaggen-Quiz
- `flaggen/xx.svg`: eine Datei pro Flagge, wird erst geladen, wenn sie im Quiz drankommt
- `sw.js`: Offline-Speicher. Bei Änderungen an der Seite `VERSION` erhöhen
- `manifest.json`, `icon*.png`, `icon.svg`, `vorschau.png`: App-Icon und Link-Vorschau

## Quellen

- Länderumrisse: [Natural Earth](https://www.naturalearthdata.com/) (gemeinfrei) über [world-atlas](https://github.com/topojson/world-atlas) (ISC)
- Flaggen: [flag-icons](https://github.com/lipis/flag-icons) (MIT)
- Ländernamen: [i18n-iso-countries](https://github.com/michaelwittig/node-i18n-iso-countries) (MIT)
- Erlaubte Wörter fürs Wort-Raten: [an-array-of-german-words](https://github.com/hexapode/an-array-of-german-words) (MIT)

## Mitmachen

Fehler gefunden oder eine Idee? In [CONTRIBUTING.md](CONTRIBUTING.md) steht, wie du helfen kannst.

## Lizenz

Der Code steht unter der [MIT-Lizenz](LICENSE). Für Flaggen, Länderdaten und Wortliste gelten eigene Lizenzen, siehe [THIRD_PARTY_LICENSES.md](THIRD_PARTY_LICENSES.md).
