# Online-Backgammon

## Online spielen

Das Projekt steht online unter folgender Adresse zur Verfügung:

**[https://netreal.de/backgammon/](https://netreal.de/backgammon/)**

Über diesen Link kann Backgammon direkt im Browser gespielt werden.


[English](README.md) | Deutsch

**Version:** 0.9.0 (lokales Spiel)  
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

Für Version 0.9.0 wird **keine Datenbank** benötigt.

## Bereits enthalten
- Brett mit 24 Points und regulärer Startaufstellung (je 15 Steine pro Farbe)
- Holzoptik und einfache responsive Darstellung
- Zwei Würfel mit grafischen Würfelaugen im Spielfeld, Pasch-Anzeige
- Point-Nummern am äußeren Brettrand
- Startaufstellung zurücksetzen; Würfel erscheinen erst nach dem Würfeln

- Spielzüge per Klick oder Drag-and-drop, Zugprüfung, Pasch, Schlagen, Wiedereinsetzen, Herauswürfeln und Spielerwechsel

- Eröffnungswurf, Anzeige des aktiven Spielers im rechten Kasten, Würfelverbrauch, Zugprotokoll und Rücknahme vor Spielerwechsel

## Noch nicht implementiert
Spielerverwaltung, Computerspieler, Datenbankanbindung, Online-Partien und Verdopplungswürfel. Zwei Personen spielen am selben Gerät. Der Eröffnungswurf bestimmt den beginnenden Spieler. Der Verdopplungswürfel folgt.

## Entwicklungsplan
1. **0.1.x:** Spielfeld und Würfel
2. **0.2.x:** Interaktive Züge und Regelprüfung
3. **0.9.0:** Spielzustand und Partieverlauf
4. **Später:** Benutzer, Mehrspielerbetrieb und Computergegner

## Sicherheit
Dies ist noch kein vollständiges Online-Spiel. Vor einer öffentlichen Bereitstellung sind serverseitige Zugvalidierung, Authentifizierung und weitere Sicherheitstests erforderlich.

Herauswürfeln: einen zulässigen Stein auswählen und die grün markierte Ablagehälfte anklicken oder den Stein dorthin ziehen.

## Lokaler Testmodus
Die Testschaltflächen stellen alle 15 Steine jeder Farbe in ihr jeweiliges Heimfeld. Die ausgewählte Farbe beginnt. Neu aufstellen stellt die reguläre Startposition wieder her.

Herausgewürfelte Steine werden im linken Ablagekasten nach Farbe getrennt grafisch angezeigt.

## Punktewertung
Einfacher Sieg: 1 Punkt, Gammon: 2 Punkte, Backgammon: 3 Punkte. Der Punktestand bleibt bei Neuaufstellung innerhalb der aktuellen Seite erhalten. Testpartien zeigen die Gewinnart, verändern den Punktestand aber nicht. Neuladen der Seite setzt die Punkte zurück.

## Verdopplungswürfel
Vor dem Würfeln kann der berechtigte Spieler bis 64 verdoppeln. Bei Annahme geht der Würfelbesitz an den Gegner; bei Ablehnung gewinnt der Anbieter den bisherigen Würfelwert. Reguläre Gewinnpunkte werden mit dem Würfelwert multipliziert. Testpartien bleiben ungewertet.

Ein zulässiger Stein kann durch Doppelklick direkt herausgewürfelt werden. Alle Zug- und Würfelregeln bleiben gültig.

Die Doppelklick-Erkennung erfolgt auf Feldebene, auch bei gestapelten Steinen.

## Matchsystem
Matchziel 3, 5, 7, 9, 11 oder 15 Punkte (Standard 5). Neue Partien behalten den Punktestand. In der ersten Partie nach Erreichen eines Punktes unter dem Matchziel ist die Verdopplung gesperrt (Crawford-Regel), danach wieder erlaubt. Das Erreichen des Ziels beendet das Match. Neues Match setzt es zurück. Testpartien zählen nicht.

## Konfiguration
In `config.php` lassen sich `match_enabled` und `doubling_enabled` unabhängig mit true/false einstellen. Standard: beide aktiv. Ohne Match werden Einzelpartien gewertet. Crawford gilt nur bei beiden aktiven Optionen. Nach Änderungen die Seite neu laden.

Die Optionen `test_enabled` und `history_enabled` schalten Testmodus und Spielzugprotokoll unabhängig ein oder aus. Standard: beide aktiv. Rückgängig bleibt ohne Protokoll verfügbar.

Ein Klick auf einen der beiden Würfel löst einen zulässigen Würfelwurf aus. Die Schaltfläche bleibt verfügbar.

Neue Partien starten automatisch mit dem Eröffnungswurf. Gleichstände werden wiederholt. Der Spieler mit dem höheren Wurf beginnt und würfelt für seinen ersten Zug erneut (Hausregel). Zwischen den Zügen bleiben die Würfelaugen sichtbar.

Neue Partie startet unmittelbar ohne Abbruchabfrage. Unvollendete Partien werden nicht gewertet.

Während der Ermittlung des Startspielers erscheint der weiße Würfel rechts und der schwarze links. Danach erscheinen beide Würfel auf der Seite des aktiven Spielers.

Nach dem ersten manuellen Spielwurf wird bei jedem Spielerwechsel automatisch gewürfelt, außer wenn eine Verdopplung angeboten werden kann. Blockierte Züge werden automatisch übersprungen.

Die Optionen `roll_button_enabled` und `undo_button_enabled` steuern die Schaltflächen Würfeln und Rückgängig unabhängig voneinander. Beide sind in der mitgelieferten Konfiguration ausgeschaltet. Würfelklick und automatisches Würfeln bleiben verfügbar.

Die Schaltfläche Neue Partie befindet sich oben mittig im Kasten des aktiven Spielers und ist grün gestaltet.

Der Spielstatus steht oberhalb des Spielfeldes. Version und Ersteller stehen gemeinsam in der Fußzeile.

Die Option `title_enabled` steuert die Überschrift Backgammon. Sie ist in der mitgelieferten Konfiguration ausgeschaltet. Der Spielstatus bleibt sichtbar.

Die Spielsteine erhalten eine eigene CSS-Gestaltung mit matten anthrazitfarbenen und elfenbeinfarbenen Oberflächen und dezenten Kanten.

Der Spielerstein rechts übernimmt den Durchmesser der Spielfeldsteine auch bei Größenänderungen.

Rahmen, Mittelsteg und Seitenkästen erhalten eine mit CSS erzeugte Nussbaumholzmaserung.

Verfeinerte rötlich-braune Holzmaserung mit senkrechten Fasern und profilierten Seitenkanten.

`background_color` in config.php: 1 = Dunkelgrün (Voreinstellung), 2 = Dunkelbraun, 3 = Dunkelblau, 4 = Anthrazit. Ungültige Werte verwenden Braun.

Die Holzrahmen besitzen schmale Profilkanten mit Lichtreflexen und dunklem Außenabschluss.

Nach dem Eröffnungswurf fordert die Statusanzeige den beginnenden Spieler auf, auf die Würfel zu klicken.

Der Hinweis zum Würfelklick erscheint bis zum ersten Spielwurf zusätzlich unter dem rechten Spielerstein.

## Sprachen
`language` in config.php auf `de` oder `en` setzen. `language_switch_enabled` erlaubt den Wechsel während der Partie ohne Neustart. Die Sprachdateien liegen unter languages/de.php und languages/en.php.

## Computergegner
Interne heuristische Engine in js/engine.js. Einstellungen: bot_enabled, bot_color, bot_level (1–5), bot_delay. Verdopplung im Bot-Modus vorerst deaktiviert. Spielstärke noch nicht vermessen.

Das Kontrollkästchen im rechten Kasten wählt den Gegner für die nächste neue Partie.

Die Computerfarbe wird in der linken Steinablage gekennzeichnet.

Standardwartezeit des Computers: 2500 ms pro Einzelzug.

Bar-Steine haben denselben Durchmesser wie Spielfeldsteine.

Die Auswahl des Computergegners ist passend zum Holzrahmen eingerahmt.

Die Anzeige des aktiven Spielers besitzt einen passenden Rahmen.

Beide Informationsbereiche der Steinablage besitzen eigene passende Rahmen.

Menschliche Gegner werden als Spieler bezeichnet; optional kann player_name gesetzt werden.

Die Partie wird im lokalen Browserspeicher gesichert und beim erneuten Laden derselben Adresse wiederhergestellt. Das Löschen der Websitedaten entfernt den Spielstand.

Vor einer neuen Partie kann zwischen vs. Mensch, vs. Bot und Bot vs. Bot gewählt werden. Beide Bots verwenden die interne Engine.

Die drei Spielmodi werden über direkt anklickbare Radio-Buttons ausgewählt.

Farbe und Name des aktiven Spielers leuchten in der linken Ablage.

Engine 0.9.0: getrennte Bot-Stufen je Farbe. Stufe 4 untersucht neun gegnerische Würfelkombinationen, Stufe 5 alle 21 für die fünf besten unterschiedlichen Endstellungen. Spielstärke noch nicht vermessen.
