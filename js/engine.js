/**
 * Projekt: Online-Backgammon
 * Datei: js/engine.js
 * Version: 0.7.5
 * Ersteller: ChatGPT / Dr. R. Urban
 * Erstellt am: 11.12.2026
 * Letzte Änderung: 11.12.2026
 * Copyright: (c) 2026 Dr. R. Urban
 * Lizenz: MIT
 * Beschreibung: Austauschbare heuristische Computer-Engine.
 */
'use strict';
window.BackgammonEngine = {
    evaluate(state, player, level) {
        function value(p) {
            let pip = state.bar[p] * 25;
            let made = 0;
            let home = 0;
            let exposed = 0;
            let prime = 0;
            let run = 0;
            for (let d = 1; d <= 24; d++) {
                const i = p === 1 ? d : 25 - d;
                const count = state.points[i] * p;
                if (count > 0) pip += count * d;
                if (count >= 2) {
                    made++;
                    if (d <= 6) home++;
                    run++;
                    prime = Math.max(prime, run);
                } else {
                    run = 0;
                }
                if (count === 1) {
                    for (let step = 1; step <= 6; step++) {
                        const j = i - p * step;
                        if (j >= 1 && j <= 24 && state.points[j] * p < 0) exposed++;
                    }
                    if (d <= 6 && state.bar[-p]) exposed++;
                }
            }
            return -pip + state.off[p] * 8 - state.bar[p] * 12 +
                level * (made * 2 + home * 3 + prime * 2 - exposed * 2);
        }
        if (state.off[player] === 15) return 100000;
        return value(player) - value(-player);
    },
    choose(state, player, candidates, apply, level) {
        let best = null;
        let bestScore = -Infinity;
        for (const sequence of candidates) {
            let position = state;
            for (const move of sequence) position = apply(position, player, move);
            const score = this.evaluate(position, player, level) + Math.random() * (6 - level);
            if (score > bestScore) {
                bestScore = score;
                best = sequence;
            }
        }
        return best;
    }
};
