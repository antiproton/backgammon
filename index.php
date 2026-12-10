<?php
/**
 * ============================================================
 * Projekt:           Online-Backgammon
 * Datei:             index.php
 * Version:           0.2.1
 *
 * Ersteller:         ChatGPT / Dr. R. Urban
 * Erstellt am:       10.12.2026
 * Letzte Änderung:   10.12.2026
 * Copyright:         (c) 2026 Dr. R. Urban
 * Lizenz:            MIT
 *
 * Beschreibung:
 * Hauptseite des Online-Backgammon-Spiels.
 *
 * Voraussetzungen:
 * PHP >= 8.0
 *
 * Repository:
 * https://github.com/antiproton/backgammon
 * ============================================================
 */
declare(strict_types=1);
?>
<!DOCTYPE html>
<html lang="de">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <title>Online-Backgammon</title>
        <link rel="stylesheet" href="css/style.css?v=0.2.1">
        <script src="js/backgammon.js?v=0.2.1" defer>
        </script>
    </head>
    <body>
        <main>
            <header>
                <h1>Backgammon</h1>
                <p>Version 0.2.1 · Lokales Spiel</p>
            </header>
            <div class="game">
                <aside class="tray">
                    <span>Schwarz</span>
                    <div id="off--1">0 / 15</div>
                    <span>Weiß</span>
                    <div id="off-1">0 / 15</div>
                </aside>
                <div id="board" class="board" aria-label="Backgammon-Spielfeld">
                    <div id="dice" hidden aria-live="polite">
                        <span class="die">–</span>
                        <span class="die">–</span>
                    </div>
                </div>
            </div>
            <section class="controls">
                <p id="active-player" aria-live="polite">Eröffnungswurf</p>
                <button id="roll">Würfeln</button>
                <button id="undo" disabled>Rückgängig</button>
                <button id="reset">Neu aufstellen</button>
                <p id="status" aria-live="polite">Bitte Eröffnungswurf durchführen.</p>
            </section>
            <section class="history">
                <h2>Spielzugprotokoll</h2>
                <ol id="history"></ol>
            </section>
            <footer>Ersteller: ChatGPT / Dr. R. Urban</footer>
        </main>
    </body>
</html>
=======
<?php
/**
 * ============================================================
 * Projekt:           Online-Backgammon
 * Datei:             index.php
 * Version:           0.2.2
 *
 * Ersteller:         ChatGPT / Dr. R. Urban
 * Erstellt am:       10.12.2026
 * Letzte Änderung:   10.12.2026
 * Copyright:         (c) 2026 Dr. R. Urban
 * Lizenz:            MIT
 *
 * Beschreibung:
 * Hauptseite des Online-Backgammon-Spiels.
 *
 * Voraussetzungen:
 * PHP >= 8.0
 *
 * Repository:
 * https://github.com/antiproton/backgammon
 * ============================================================
 */
declare(strict_types=1);
?>
<!DOCTYPE html>
<html lang="de">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <title>Online-Backgammon</title>
        <link rel="stylesheet" href="css/style.css?v=0.2.2">
        <script src="js/backgammon.js?v=0.2.2" defer>
        </script>
    </head>
    <body>
        <main>
            <header>
                <h1>Backgammon</h1>
                <p>Version 0.2.2 · Lokales Spiel</p>
            </header>
            <div class="game">
                <aside class="tray">
                    <span>Schwarz</span>
                    <div id="off--1">0 / 15</div>
                    <span>Weiß</span>
                    <div id="off-1">0 / 15</div>
                </aside>
                <div id="board" class="board" aria-label="Backgammon-Spielfeld">
                    <div id="dice" hidden aria-live="polite">
                        <span class="die">–</span>
                        <span class="die">–</span>
                    </div>
                </div>
                <aside class="turn-panel">
                    <span>Am Zug</span>
                    <div id="active-stone" class="turn-stone" hidden></div>
                    <p id="active-player" aria-live="polite">Eröffnungswurf</p>
                </aside>
            </div>
            <section class="controls">
                <button id="roll">Würfeln</button>
                <button id="undo" disabled>Rückgängig</button>
                <button id="reset">Neu aufstellen</button>
                <p id="status" aria-live="polite">Bitte Eröffnungswurf durchführen.</p>
            </section>
            <section class="history">
                <h2>Spielzugprotokoll</h2>
                <ol id="history"></ol>
            </section>
            <footer>Ersteller: ChatGPT / Dr. R. Urban</footer>
        </main>
    </body>
</html>
