# Online Backgammon

## Play online

The project is publicly hosted at:

**[https://netreal.de/backgammon/](https://netreal.de/backgammon/)**

Open the link to play Backgammon directly in your browser.


English | [Deutsch](README.de.md)

**Version:** 0.9.0 (local game)  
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

Version 0.9.0 requires **no database**.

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
3. **0.9.0:** Game state and match history
4. **Later:** User accounts, multiplayer and computer opponents

## Security
This is not yet a complete online game. Server-side move validation, authentication and further security testing are required before public deployment.

## License
[MIT License](LICENSE) — Copyright (c) 2026 Dr. R. Urban.


Bearing off: select a legal checker and click its highlighted tray half, or drag it there.

## Local test mode
Use the white or black home-board test button to start with all 15 checkers of each color in their respective home boards. The selected color starts. Reset restores the standard starting position.

Borne-off checkers are displayed graphically in the left tray, separately for each color.

## Scoring
Normal wins score 1, gammons 2, and backgammons 3. Scores persist across new games within the current page session. Test games show the result but do not change the score. Reloading the page resets scores.

## Doubling cube
Before rolling, the eligible player may offer a double up to 64. Acceptance transfers cube ownership to the opponent; refusal awards the offerer the current cube value. Normal wins are multiplied by the cube value. Test games remain unscored.

Double-click an eligible checker to bear it off directly. All normal move and dice restrictions apply.

Double-click detection now works at point level, including stacked checkers.

## Match play
Choose 3, 5, 7, 9, 11 or 15 points (default 5). New games retain scores. The first game after either player reaches one point short of the target is the Crawford game, with doubling disabled. Subsequent games allow doubling again. Reaching the target ends the match; New Match resets it. Test games do not count.

## Configuration
Set `match_enabled` and `doubling_enabled` independently in `config.php` (true/false). Both default to true. Without match play, games are scored individually; Crawford applies only when both options are enabled. Reload the page after editing.

The `test_enabled` and `history_enabled` options independently enable or disable test mode and move logging. Both default to true. Undo remains available without logging.

Click either die to roll when a roll is permitted. The roll button remains available.

New games automatically roll for the starting player; ties are rerolled. The higher roller starts and rolls again for the first move (house rule). Dice retain their faces between turns until clicked to roll again.

New Game starts immediately without an abandonment confirmation. Unfinished games are not scored.

During the starting-player selection, White's die is shown on the right and Black's on the left. The first and subsequent playing rolls show both dice on the active player's side.

After the first manual playing roll, the next player rolls automatically at each turn change, except when a doubling offer is available. Blocked turns are skipped automatically.

The `roll_button_enabled` and `undo_button_enabled` configuration options independently control the Roll and Undo buttons. Both default to false in the supplied configuration. Clicking dice and automatic rolls remain available.

The New Game button is located centered at the top of the active-player panel, with a green background.

The game status appears above the board; version and author share the footer line.

The `title_enabled` option controls the Backgammon heading. It is disabled in the supplied configuration; the game status remains visible.

Checkers use original CSS styling with matte charcoal and ivory surfaces and subtle bevels.

The active-player checker matches the board checker diameter, including on resize.

The frame, bar and side panels feature a CSS-generated walnut wood grain.

Refined reddish-brown wood grain with fine vertical fibers and beveled panel edges.

Set `background_color` in config.php: 1 = dark green (default), 2 = dark brown, 3 = dark blue, 4 = charcoal. Invalid values fall back to brown.

Wooden frames have narrow beveled edges with highlights and dark outer seams.

After the opening roll, the status prompts the starting player to click the dice.

The opening dice-click instruction also appears below the active-player checker until the first playing roll.

## Languages
Set `language` to `de` or `en` in config.php. Enable `language_switch_enabled` to switch during play without resetting the game. Dictionaries are in languages/de.php and languages/en.php.

## Computer opponent
Internal heuristic engine in js/engine.js. Configure bot_enabled, bot_color, bot_level (1–5) and bot_delay in config.php. Doubling is temporarily disabled in bot mode. Strength is not benchmarked.

The checkbox in the right panel selects the opponent for the next new game.

The computer's color is labeled in the left checker tray.

Default computer delay: 2500 ms per individual move.

Bar checkers use the same diameter as board checkers.

The opponent checkbox is framed to match the wooden panel.

The active player display has a matching frame.

Both checker tray information areas have matching individual frames.

Human opponents are labeled Player, or use the optional player_name setting.

The game is saved in browser localStorage and restored after reload on the same browser and URL. Clearing site data removes the save.

Select human vs. human, vs. Bot, or Bot vs. Bot before starting a new game. Both bots use the internal engine.

Game modes are selected using three mutually exclusive radio buttons.

The active player's color and name glow in the left tray.

Engine 0.9.0: independent bot levels per color; level 4 samples nine opponent rolls, level 5 evaluates all 21 unordered rolls for the five highest-ranked distinct positions. Strength is not benchmarked.
