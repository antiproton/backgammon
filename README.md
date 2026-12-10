# Online-Backgammon

**Version:** 0.2.1 (lokales Spiel)  
**Ersteller:** ChatGPT / Dr. R. Urban

Ein webbasiertes Backgammon-Projekt mit PHP, JavaScript und CSS. Die Entwicklung erfolgt schrittweise, zunächst lokal unter XAMPP, später mit Online-Mehrspielermodus.

## Voraussetzungen
- Apache-Webserver, zum Beispiel XAMPP
- PHP 8.0 oder neuer
- Moderner Browser mit JavaScript

## Lokal starten
1. Repository nach `C:\xampp\htdocs\backgammon` klonen oder entpacken.
2. Apache über XAMPP starten.
3. Im Browser `http://localhost/backgammon/` aufrufen.

Für Version 0.2.1 wird **keine Datenbank** benötigt.

## Bereits enthalten
- Brett mit 24 Points und regulärer Startaufstellung (je 15 Steine pro Farbe)
- Holzoptik und einfache responsive Darstellung
- Zwei Würfel mit grafischen Würfelaugen im Spielfeld, Pasch-Anzeige
- Point-Nummern am äußeren Brettrand
- Startaufstellung zurücksetzen; Würfel erscheinen erst nach dem Würfeln

- Spielzüge per Klick oder Drag-and-drop, Zugprüfung, Pasch, Schlagen, Wiedereinsetzen, Herauswürfeln und Spielerwechsel

- Eröffnungswurf, aktiver Spieler, Würfelverbrauch, Zugprotokoll und Rücknahme vor Spielerwechsel

## Noch nicht implementiert
Spielerverwaltung, Computerspieler, Datenbankanbindung, Online-Partien und Verdopplungswürfel. Zwei Personen spielen am selben Gerät. Der Eröffnungswurf bestimmt den beginnenden Spieler. Der Verdopplungswürfel folgt.

## Entwicklungsplan
1. **0.1.x:** Spielfeld und Würfel
2. **0.2.x:** Interaktive Züge und Regelprüfung
3. **0.3.0:** Spielzustand und Partieverlauf
4. **Später:** Benutzer, Mehrspielerbetrieb und Computergegner

## Sicherheit
Dies ist noch kein vollständiges Online-Spiel. Vor einer öffentlichen Bereitstellung sind serverseitige Zugvalidierung, Authentifizierung und weitere Sicherheitstests erforderlich.
=======
# Online Backgammon

English | [Deutsch](README.de.md)

**Version:** 0.2.2 (local game)  
**Creators:** ChatGPT / Dr. R. Urban

A web-based backgammon project built with PHP, JavaScript and CSS. Development proceeds in stages, initially running locally under XAMPP, with online multiplayer planned for a later stage.

## Requirements
- Apache web server, such as XAMPP
- PHP 8.0 or later
- Modern browser with JavaScript enabled

## Getting started locally
1. Clone or extract the repository to `C:\xampp\htdocs\backgammon`.
2. Start Apache using XAMPP.
3. Open `http://localhost/backgammon/` in your browser.

Version 0.2.2 requires **no database**.

## Current features
- Board with 24 points and standard starting position (15 checkers per color)
- Wood-style design and basic responsive layout
- Two graphical dice displayed on the board, with doubles support
- Point numbers along the outer edges of the board
- Reset to the starting position; dice appear only after rolling
- Click-to-move and drag-and-drop, move validation, doubles, hitting, re-entering from the bar, bearing off and automatic turn switching
- Opening roll, active player indicator in the right-hand panel, used dice indicator, move history and undo before the turn switches

## Not yet implemented
Player management, computer opponents, database integration, online matches and the doubling cube. Two players share the same device. The opening roll determines who starts.

## Development roadmap
1. **0.1.x:** Board and dice
2. **0.2.x:** Interactive moves and rule validation
3. **0.3.0:** Game state and match history
4. **Later:** User accounts, multiplayer and computer opponents

## Security
This is not yet a complete online game. Server-side move validation, authentication and further security testing are required before public deployment.

## License
[MIT License](LICENSE) — Copyright (c) 2026 Dr. R. Urban.

