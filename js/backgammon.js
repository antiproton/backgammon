/**
 * ============================================================
 * Projekt:           Online-Backgammon
 * Datei:             js/backgammon.js
 * Version:           0.2.1
 *
 * Ersteller:         ChatGPT / Dr. R. Urban
 * Erstellt am:       10.12.2026
 * Letzte Änderung:   10.12.2026
 * Copyright:         (c) 2026 Dr. R. Urban
 * Lizenz:            MIT
 *
 * Beschreibung:
 * Spielmechanik, Zugprüfung, Würfel und Benutzerinteraktion.
 *
 * Voraussetzungen:
 * Moderner Webbrowser mit JavaScript
 *
 * Repository:
 * https://github.com/antiproton/backgammon
 * ============================================================
 */
'use strict';
const initial={
    24:2,13:5,8:3,6:5,1:-2,12:-5,17:-3,19:-5
};
const board=document.getElementById('board'), diceBox=document.getElementById('dice'), dice=document.querySelectorAll('.die'), status=document.getElementById('status'), rollButton=document.getElementById('roll');
let state, player, remaining, selected, finished, faces;
let opening, snapshots, turn;
const undoButton = document.getElementById('undo');
const history = document.getElementById('history');
const activePlayer = document.getElementById('active-player');
const name=p=>p===1?'Weiß':'Schwarz';
function fresh(){
    return {
        points:Array.from({
            length:25
        },(_,i)=>initial[i]||0),bar:{
            1:0,'-1':0
        },off:{
            1:0,'-1':0
        }
    };
}
function moves(s,p,d){
    const out=[], sources=s.bar[p]?['bar']:Array.from({
        length:24
    },(_,i)=>i+1).filter(i=>s.points[i]*p>0);
    const home=!s.bar[p]&&s.points.every((v,i)=>v*p<=0||(p===1?i<=6:i>=19));
    for(const from of sources){
        const to=from==='bar'?(p===1?25-d:d):from-p*d;
        if(to>=1&&to<=24){
            if(s.points[to]*p>=-1)out.push({
                from,to,d
            });
        }
        else if(home&&from!=='bar'){
            const distance=p===1?from:25-from;
            const farther=s.points.some((v,i)=>v*p>0&&(p===1?i>from:i<from));
            if(d===distance||(d>distance&&!farther))out.push({
                from,to:'off',d
            });
        }
    }
    return out;
}
function apply(s,p,m){
    const n={
        points:s.points.slice(),bar:{
            ...s.bar
        },off:{
            ...s.off
        }
    };
    if(m.from==='bar')n.bar[p]--;
    else n.points[m.from]-=p;
    if(m.to==='off')n.off[p]++;
    else{
        if(n.points[m.to]===-p){
            n.points[m.to]=0;
            n.bar[-p]++;
        }
        n.points[m.to]+=p;
    }
    return n;
}
function removeDie(ds,d){
    const a=ds.slice();
    a.splice(a.indexOf(d),1);
    return a;
}
function sequences(s,p,ds){
    let best=[];
    for(const d of new Set(ds))for(const m of moves(s,p,d)){
        const rest=sequences(apply(s,p,m),p,removeDie(ds,d));
        for(const tail of rest.length?rest:[[]]){
            const seq=[m,...tail];
            if(!best.length||seq.length>best[0].length)best=[seq];
            else if(seq.length===best[0].length)best.push(seq);
        }
    }
    return best;
}
function legal(){
    let seq=sequences(state,player,remaining);
    if(seq.length&&seq[0].length===1&&new Set(remaining).size>1){
        const high=Math.max(...seq.map(a=>a[0].d));
        seq=seq.filter(a=>a[0].d===high);
    }
    return seq.map(a=>a[0]);
}
function stone(p,from,enabled){
    const e=document.createElement('div');
    e.className='stone '+(p===1?'white':'black');
    if(enabled){
        e.draggable=true;
        e.addEventListener('dragstart',ev=>{
            selected=from;ev.dataTransfer.setData('text/plain',String(from));ev.dataTransfer.effectAllowed='move';highlight();
        });
        e.addEventListener('dragend',()=>{
            selected=null;highlight();
        });
    }
    return e;
}
function target(e,to){
    e.addEventListener('click',()=>choose(to));
    e.addEventListener('dragover',ev=>{
        if(legal().some(m=>m.from===selected&&m.to===to))ev.preventDefault();
    });
    e.addEventListener('drop',ev=>{
        ev.preventDefault();play(to);
    });
}
function highlight(){
    const ms=legal();
    board.querySelectorAll('[data-point]').forEach(e=>{
        const n=e.dataset.point==='bar'?'bar':Number(e.dataset.point);e.classList.toggle('selected',n===selected);e.classList.toggle('available',ms.some(m=>m.from===n));e.classList.toggle('destination',ms.some(m=>m.from===selected&&m.to===n));
    });
    document.getElementById('off-'+player).classList.toggle('destination',ms.some(m=>m.from===selected&&m.to==='off'));
}
function render(){
    board.replaceChildren(diceBox);
    const bar=document.createElement('div');
    bar.className='bar';
    bar.dataset.point='bar';
    target(bar,'bar');
    for(const p of [-1,1]){
        const stack=document.createElement('div');
        stack.className='bar-stack';
        for(let j=0;j<state.bar[p];j++)stack.append(stone(p,'bar',p===player&&remaining.length>0));
        bar.append(stack);
    }
    board.append(bar);
    for(let row=0;row<2;row++)for(let i=0;i<12;i++){
        const n=row===0?13+i:12-i,v=state.points[n],e=document.createElement('div');
        e.className='point '+(row?'bottom ':'')+((i+row)%2?'light':'');
        e.dataset.point=n;
        e.style.gridColumn=String(i+1+(i>=6?1:0));
        e.style.gridRow=String(row+1);
        const label=document.createElement('span');
        label.className='number';
        label.textContent=n;
        e.append(label);
        for(let j=0;j<Math.min(5,Math.abs(v));j++)e.append(stone(Math.sign(v),n,v*player>0&&remaining.length>0));
        if(Math.abs(v)>5){
            const count=document.createElement('span');
            count.className='stack-count';
            count.textContent=Math.abs(v);
            e.append(count);
        }
        target(e,n);
        board.append(e);
    }
    for(const p of [-1,1]){
        const e=document.getElementById('off-'+p);
        e.textContent=state.off[p]+' / 15';
        e.classList.remove('destination');
    }
    highlight();
    rollButton.disabled=finished||remaining.length>0;
    undoButton.disabled = finished || !snapshots.length;
    activePlayer.textContent = opening ? 'Eröffnungswurf' : name(player) + (finished ? ' gewinnt' : ' ist am Zug');
    diceBox.classList.toggle('left', !opening && player === -1);
    diceBox.classList.toggle('opening', opening);
    dice.forEach((die, i) => {
        const used = faces && faces[0] === faces[1] ? remaining.length <= (i === 0 ? 2 : 0) : faces && !remaining.includes(faces[i]);
        die.classList.toggle('used', !opening && Boolean(used));
    });
}
function choose(n){
    if(finished||!remaining.length)return;
    if(selected!==null&&legal().some(m=>m.from===selected&&m.to===n)){
        play(n);
        return;
    }
    selected=legal().some(m=>m.from===n)?n:null;
    highlight();
}
// Spielerwechsel: Rücknahme des vorherigen Zuges ist danach gesperrt.
function next(message){
    snapshots = [];
    turn++;
    remaining=[];
    selected=null;
    player=-player;
    diceBox.hidden=true;
    render();
    status.textContent=message+' '+name(player)+' ist am Zug – bitte würfeln.';
}
function play(to){
    const m=legal().find(m=>m.from===selected&&m.to===to);
    if(!m)return;
    snapshots.push({ state, remaining: remaining.slice() });
    const entry = document.createElement('li');
    entry.textContent = 'Zug ' + turn + ' · ' + name(player) + ' · ' + m.d + ' Augen · ' + m.from + ' → ' + m.to;
    history.append(entry);
    state=apply(state,player,m);
    remaining=removeDie(remaining,m.d);
    selected=null;
    if(state.off[player]===15){
        finished=true;
        remaining=[];
        diceBox.hidden=true;
        render();
        status.textContent=name(player)+' gewinnt!';
        return;
    }
    if(!remaining.length||!legal().length){
        next('Zug beendet.');
        return;
    }
    render();
    status.textContent=name(player)+' – verbleibende Augen: '+remaining.join(', ');
}
function showDice(){
    diceBox.hidden=false;
    dice.forEach((e,i)=>{
        e.replaceChildren();const layouts=[[],[5],[1,9],[1,5,9],[1,3,7,9],[1,3,5,7,9],[1,3,4,6,7,9]];for(const pos of layouts[faces[i]]){
            const pip=document.createElement('span');pip.className='pip';pip.style.gridRow=String(Math.ceil(pos/3));pip.style.gridColumn=String((pos-1)%3+1);e.append(pip);
        }
        e.setAttribute('aria-label',String(faces[i]));
    });
}
// Eröffnungswurf und reguläre Würfe.
rollButton.addEventListener('click', () => {
    if (finished || remaining.length) return;
    faces = [1 + Math.floor(Math.random() * 6), 1 + Math.floor(Math.random() * 6)];
    showDice();
    if (opening) {
        if (faces[0] === faces[1]) {
            render();
            status.textContent = 'Eröffnungswurf: Gleichstand (' + faces[0] + '). Bitte erneut würfeln.';
            return;
        }
        player = faces[0] > faces[1] ? 1 : -1;
        opening = false;
        rollButton.textContent = 'Würfeln';
    }
    remaining = faces[0] === faces[1] ? Array(4).fill(faces[0]) : faces.slice();
    if (!legal().length) {
        next(name(player) + ' kann mit ' + faces.join(' und ') + ' nicht ziehen.');
        return;
    }
    render();
    status.textContent = name(player) + ' – verbleibende Augen: ' + remaining.join(', ');
});

// Einzelzug innerhalb des laufenden Spielzuges zurücknehmen.
undoButton.addEventListener('click', () => {
    if (!snapshots.length || finished) return;
    const previous = snapshots.pop();
    state = previous.state;
    remaining = previous.remaining;
    selected = null;
    history.lastElementChild?.remove();
    render();
    status.textContent = name(player) + ' – verbleibende Augen: ' + remaining.join(', ');
});

function reset(){
    opening = true;
    snapshots = [];
    turn = 1;
    faces = null;
    history.replaceChildren();
    rollButton.textContent = 'Eröffnungswurf';
    state=fresh();
    player=1;
    remaining=[];
    selected=null;
    finished=false;
    diceBox.hidden=true;
    render();
    status.textContent='Bitte Eröffnungswurf durchführen (erster Würfel Weiß, zweiter Schwarz).';
}
for(const p of [-1,1]){
    const e=document.getElementById('off-'+p);
    e.addEventListener('click',()=>{
        if(player===p)play('off');
    });
    e.addEventListener('dragover',ev=>{
        if(player===p&&legal().some(m=>m.from===selected&&m.to==='off'))ev.preventDefault();
    });
    e.addEventListener('drop',ev=>{
        ev.preventDefault();if(player===p)play('off');
    });
}
document.getElementById('reset').addEventListener('click',reset);
reset();

=======
/**
 * ============================================================
 * Projekt:           Online-Backgammon
 * Datei:             js/backgammon.js
 * Version:           0.2.2
 *
 * Ersteller:         ChatGPT / Dr. R. Urban
 * Erstellt am:       10.12.2026
 * Letzte Änderung:   10.12.2026
 * Copyright:         (c) 2026 Dr. R. Urban
 * Lizenz:            MIT
 *
 * Beschreibung:
 * Spielmechanik, Zugprüfung, Würfel und Benutzerinteraktion.
 *
 * Voraussetzungen:
 * Moderner Webbrowser mit JavaScript
 *
 * Repository:
 * https://github.com/antiproton/backgammon
 * ============================================================
 */
'use strict';
const initial={
    24:2,13:5,8:3,6:5,1:-2,12:-5,17:-3,19:-5
};
const board=document.getElementById('board'), diceBox=document.getElementById('dice'), dice=document.querySelectorAll('.die'), status=document.getElementById('status'), rollButton=document.getElementById('roll');
let state, player, remaining, selected, finished, faces;
let opening, snapshots, turn;
const undoButton = document.getElementById('undo');
const history = document.getElementById('history');
const activePlayer = document.getElementById('active-player');
const name=p=>p===1?'Weiß':'Schwarz';
function fresh(){
    return {
        points:Array.from({
            length:25
        },(_,i)=>initial[i]||0),bar:{
            1:0,'-1':0
        },off:{
            1:0,'-1':0
        }
    };
}
function moves(s,p,d){
    const out=[], sources=s.bar[p]?['bar']:Array.from({
        length:24
    },(_,i)=>i+1).filter(i=>s.points[i]*p>0);
    const home=!s.bar[p]&&s.points.every((v,i)=>v*p<=0||(p===1?i<=6:i>=19));
    for(const from of sources){
        const to=from==='bar'?(p===1?25-d:d):from-p*d;
        if(to>=1&&to<=24){
            if(s.points[to]*p>=-1)out.push({
                from,to,d
            });
        }
        else if(home&&from!=='bar'){
            const distance=p===1?from:25-from;
            const farther=s.points.some((v,i)=>v*p>0&&(p===1?i>from:i<from));
            if(d===distance||(d>distance&&!farther))out.push({
                from,to:'off',d
            });
        }
    }
    return out;
}
function apply(s,p,m){
    const n={
        points:s.points.slice(),bar:{
            ...s.bar
        },off:{
            ...s.off
        }
    };
    if(m.from==='bar')n.bar[p]--;
    else n.points[m.from]-=p;
    if(m.to==='off')n.off[p]++;
    else{
        if(n.points[m.to]===-p){
            n.points[m.to]=0;
            n.bar[-p]++;
        }
        n.points[m.to]+=p;
    }
    return n;
}
function removeDie(ds,d){
    const a=ds.slice();
    a.splice(a.indexOf(d),1);
    return a;
}
function sequences(s,p,ds){
    let best=[];
    for(const d of new Set(ds))for(const m of moves(s,p,d)){
        const rest=sequences(apply(s,p,m),p,removeDie(ds,d));
        for(const tail of rest.length?rest:[[]]){
            const seq=[m,...tail];
            if(!best.length||seq.length>best[0].length)best=[seq];
            else if(seq.length===best[0].length)best.push(seq);
        }
    }
    return best;
}
function legal(){
    let seq=sequences(state,player,remaining);
    if(seq.length&&seq[0].length===1&&new Set(remaining).size>1){
        const high=Math.max(...seq.map(a=>a[0].d));
        seq=seq.filter(a=>a[0].d===high);
    }
    return seq.map(a=>a[0]);
}
function stone(p,from,enabled){
    const e=document.createElement('div');
    e.className='stone '+(p===1?'white':'black');
    if(enabled){
        e.draggable=true;
        e.addEventListener('dragstart',ev=>{
            selected=from;ev.dataTransfer.setData('text/plain',String(from));ev.dataTransfer.effectAllowed='move';highlight();
        });
        e.addEventListener('dragend',()=>{
            selected=null;highlight();
        });
    }
    return e;
}
function target(e,to){
    e.addEventListener('click',()=>choose(to));
    e.addEventListener('dragover',ev=>{
        if(legal().some(m=>m.from===selected&&m.to===to))ev.preventDefault();
    });
    e.addEventListener('drop',ev=>{
        ev.preventDefault();play(to);
    });
}
function highlight(){
    const ms=legal();
    board.querySelectorAll('[data-point]').forEach(e=>{
        const n=e.dataset.point==='bar'?'bar':Number(e.dataset.point);e.classList.toggle('selected',n===selected);e.classList.toggle('available',ms.some(m=>m.from===n));e.classList.toggle('destination',ms.some(m=>m.from===selected&&m.to===n));
    });
    document.getElementById('off-'+player).classList.toggle('destination',ms.some(m=>m.from===selected&&m.to==='off'));
}
function render(){
    board.replaceChildren(diceBox);
    const bar=document.createElement('div');
    bar.className='bar';
    bar.dataset.point='bar';
    target(bar,'bar');
    for(const p of [-1,1]){
        const stack=document.createElement('div');
        stack.className='bar-stack';
        for(let j=0;j<state.bar[p];j++)stack.append(stone(p,'bar',p===player&&remaining.length>0));
        bar.append(stack);
    }
    board.append(bar);
    for(let row=0;row<2;row++)for(let i=0;i<12;i++){
        const n=row===0?13+i:12-i,v=state.points[n],e=document.createElement('div');
        e.className='point '+(row?'bottom ':'')+((i+row)%2?'light':'');
        e.dataset.point=n;
        e.style.gridColumn=String(i+1+(i>=6?1:0));
        e.style.gridRow=String(row+1);
        const label=document.createElement('span');
        label.className='number';
        label.textContent=n;
        e.append(label);
        for(let j=0;j<Math.min(5,Math.abs(v));j++)e.append(stone(Math.sign(v),n,v*player>0&&remaining.length>0));
        if(Math.abs(v)>5){
            const count=document.createElement('span');
            count.className='stack-count';
            count.textContent=Math.abs(v);
            e.append(count);
        }
        target(e,n);
        board.append(e);
    }
    for(const p of [-1,1]){
        const e=document.getElementById('off-'+p);
        e.textContent=state.off[p]+' / 15';
        e.classList.remove('destination');
    }
    highlight();
    rollButton.disabled=finished||remaining.length>0;
    undoButton.disabled = finished || !snapshots.length;
    activePlayer.textContent = opening ? 'Eröffnungswurf' : name(player) + (finished ? ' gewinnt' : ' ist am Zug');
    const activeStone = document.getElementById('active-stone');
    activeStone.hidden = opening;
    activeStone.classList.toggle('white', player === 1);
    activeStone.classList.toggle('black', player === -1);
    diceBox.classList.toggle('left', !opening && player === -1);
    diceBox.classList.toggle('opening', opening);
    dice.forEach((die, i) => {
        const used = faces && faces[0] === faces[1] ? remaining.length <= (i === 0 ? 2 : 0) : faces && !remaining.includes(faces[i]);
        die.classList.toggle('used', !opening && Boolean(used));
    });
}
function choose(n){
    if(finished||!remaining.length)return;
    if(selected!==null&&legal().some(m=>m.from===selected&&m.to===n)){
        play(n);
        return;
    }
    selected=legal().some(m=>m.from===n)?n:null;
    highlight();
}
// Spielerwechsel: Rücknahme des vorherigen Zuges ist danach gesperrt.
function next(message){
    snapshots = [];
    turn++;
    remaining=[];
    selected=null;
    player=-player;
    diceBox.hidden=true;
    render();
    status.textContent=message+' '+name(player)+' ist am Zug – bitte würfeln.';
}
function play(to){
    const m=legal().find(m=>m.from===selected&&m.to===to);
    if(!m)return;
    snapshots.push({ state, remaining: remaining.slice() });
    const entry = document.createElement('li');
    entry.textContent = 'Zug ' + turn + ' · ' + name(player) + ' · ' + m.d + ' Augen · ' + m.from + ' → ' + m.to;
    history.append(entry);
    state=apply(state,player,m);
    remaining=removeDie(remaining,m.d);
    selected=null;
    if(state.off[player]===15){
        finished=true;
        remaining=[];
        diceBox.hidden=true;
        render();
        status.textContent=name(player)+' gewinnt!';
        return;
    }
    if(!remaining.length||!legal().length){
        next('Zug beendet.');
        return;
    }
    render();
    status.textContent=name(player)+' – verbleibende Augen: '+remaining.join(', ');
}
function showDice(){
    diceBox.hidden=false;
    dice.forEach((e,i)=>{
        e.replaceChildren();const layouts=[[],[5],[1,9],[1,5,9],[1,3,7,9],[1,3,5,7,9],[1,3,4,6,7,9]];for(const pos of layouts[faces[i]]){
            const pip=document.createElement('span');pip.className='pip';pip.style.gridRow=String(Math.ceil(pos/3));pip.style.gridColumn=String((pos-1)%3+1);e.append(pip);
        }
        e.setAttribute('aria-label',String(faces[i]));
    });
}
// Eröffnungswurf und reguläre Würfe.
rollButton.addEventListener('click', () => {
    if (finished || remaining.length) return;
    faces = [1 + Math.floor(Math.random() * 6), 1 + Math.floor(Math.random() * 6)];
    showDice();
    if (opening) {
        if (faces[0] === faces[1]) {
            render();
            status.textContent = 'Eröffnungswurf: Gleichstand (' + faces[0] + '). Bitte erneut würfeln.';
            return;
        }
        player = faces[0] > faces[1] ? 1 : -1;
        opening = false;
        rollButton.textContent = 'Würfeln';
    }
    remaining = faces[0] === faces[1] ? Array(4).fill(faces[0]) : faces.slice();
    if (!legal().length) {
        next(name(player) + ' kann mit ' + faces.join(' und ') + ' nicht ziehen.');
        return;
    }
    render();
    status.textContent = name(player) + ' – verbleibende Augen: ' + remaining.join(', ');
});

// Einzelzug innerhalb des laufenden Spielzuges zurücknehmen.
undoButton.addEventListener('click', () => {
    if (!snapshots.length || finished) return;
    const previous = snapshots.pop();
    state = previous.state;
    remaining = previous.remaining;
    selected = null;
    history.lastElementChild?.remove();
    render();
    status.textContent = name(player) + ' – verbleibende Augen: ' + remaining.join(', ');
});

function reset(){
    opening = true;
    snapshots = [];
    turn = 1;
    faces = null;
    history.replaceChildren();
    rollButton.textContent = 'Eröffnungswurf';
    state=fresh();
    player=1;
    remaining=[];
    selected=null;
    finished=false;
    diceBox.hidden=true;
    render();
    status.textContent='Bitte Eröffnungswurf durchführen (erster Würfel Weiß, zweiter Schwarz).';
}
for(const p of [-1,1]){
    const e=document.getElementById('off-'+p);
    e.addEventListener('click',()=>{
        if(player===p)play('off');
    });
    e.addEventListener('dragover',ev=>{
        if(player===p&&legal().some(m=>m.from===selected&&m.to==='off'))ev.preventDefault();
    });
    e.addEventListener('drop',ev=>{
        ev.preventDefault();if(player===p)play('off');
    });
}
document.getElementById('reset').addEventListener('click',reset);
reset();

