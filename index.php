<?php
/** Backgammon 0.1.4 | Ersteller: ChatGPT / Dr. R. Urban */
declare(strict_types=1);
?>
<!DOCTYPE html>
<html lang="de"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Online-Backgammon</title><link rel="stylesheet" href="css/style.css?v=0.1.4"><script src="js/backgammon.js?v=0.1.4" defer></script></head>
<body><main><header><h1>Backgammon</h1><p>Version 0.1.4 · Lokaler Prototyp</p></header><div class="game"><aside class="tray"><span>Schwarz</span><div>0 / 15</div><span>Weiß</span><div>0 / 15</div></aside><div id="board" class="board" aria-label="Backgammon-Spielfeld"><div id="dice" hidden aria-live="polite"><span class="die">–</span><span class="die">–</span></div></div></div><section class="controls"><button id="roll">Würfeln</button><button id="reset">Neu aufstellen</button><p id="status" aria-live="polite">Startaufstellung – Spielzüge folgen in Phase 2.</p></section><footer>Ersteller: ChatGPT / Dr. R. Urban</footer></main></body></html>
