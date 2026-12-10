# Online-Backgammon

**Version:** 0.1.4 (grafischer Prototyp)  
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

Für Version 0.1.4 wird **keine Datenbank** benötigt.

## Bereits enthalten
- Brett mit 24 Points und regulärer Startaufstellung (je 15 Steine pro Farbe)
- Holzoptik und einfache responsive Darstellung
- Zwei Würfel mit grafischen Würfelaugen im Spielfeld, Pasch-Anzeige
- Point-Nummern am äußeren Brettrand
- Startaufstellung zurücksetzen; Würfel erscheinen erst nach dem Würfeln

## Noch nicht implementiert
Spielzüge, Regelprüfung, Spielerverwaltung, Computerspieler, Datenbankanbindung, Online-Partien und Verdopplungswürfel. Die Schaltfläche „Würfeln“ dient in dieser Version nur der Demonstration.

## Entwicklungsplan
1. **0.1.4:** Spielfeld und Würfel
2. **0.2.0:** Interaktive Züge und Regelprüfung
3. **0.3.0:** Spielzustand und Partieverlauf
4. **Später:** Benutzer, Mehrspielerbetrieb und Computergegner

## Sicherheit
Dies ist noch kein vollständiges Online-Spiel. Vor einer öffentlichen Bereitstellung sind serverseitige Zugvalidierung, Authentifizierung und weitere Sicherheitstests erforderlich.
