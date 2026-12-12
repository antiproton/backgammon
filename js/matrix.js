/**
 * Ersteller: ChatGPT / Dr. R. Urban
 * Copyright (c) 2026 Dr. R. Urban
 * Lizenz: MIT
 */
'use strict';
const $=id=>document.getElementById(id);
const pairs=[];for(let a=1;a<=7;a++)for(let b=a+1;b<=7;b++)pairs.push([a,b]);
let worker=null,index=0,n=0,paused=false,results=[];
function draw(){
 const table=$('matrix');table.replaceChildren();
 for(let a=0;a<=7;a++){
 const tr=document.createElement('tr');
 for(let b=0;b<=7;b++){
 const cell=document.createElement(a&&b?'td':'th');
 cell.style.padding='8px';
 if(!a||!b)cell.textContent=a||b?'Stufe '+(a||b):'';
 else if(a===b)cell.textContent='—';
 else{
 const r=results.find(r=>r.a===Math.min(a,b)&&r.b===Math.max(a,b));
 if(r&&r.count){const p=100*r.wins[a<b?0:1]/r.count;cell.textContent=p.toFixed(1)+' %';cell.title=r.count+' Partien';cell.style.background=p>50?'#386d40':p<50?'#943e38':'#666';cell.style.color='#fff';}else cell.textContent='–';
 }
 tr.append(cell);
 }table.append(tr);
 }
}
function finish(msg){if(worker)worker.terminate();worker=null;paused=false;$('status').textContent=msg;$('start').disabled=$('games').disabled=false;$('pause').disabled=$('stop').disabled=true;$('pause').textContent='Pause';}
function next(){
 if(index===pairs.length){finish('Matrix abgeschlossen: '+(21*n)+' Partien');return;}
 const [a,b]=pairs[index];const r={a,b,count:0,wins:[0,0],stats:[[0,0,0],[0,0,0]]};results.push(r);
 try{worker=new Worker('js/turnier-worker.js?v=0.9.0-dev.19');}catch(e){finish(String(e));return;}
 $('status').textContent='Paarung '+(index+1)+'/21: Stufe '+a+' gegen '+b;
 worker.onmessage=({data})=>{
 if(data.error){finish(data.error);return;}
 if(data.done){worker.terminate();worker=null;index++;next();return;}
 r.count=data.count;r.stats=data.stats;r.wins=data.stats.map(s=>s.reduce((x,y)=>x+y,0));
 $('progress').value=index*n+r.count;$('status').textContent='Paarung '+(index+1)+'/21: Stufe '+a+' gegen '+b+' · '+r.count+'/'+n+' Partien · Gesamt '+(index*n+r.count)+'/'+(21*n);
 $('export').disabled=false;draw();
 };
 worker.onerror=e=>finish('Fehler: '+e.message);
 worker.postMessage({type:'start',levels:[a,b],games:n,swap:true});
}
$('start').onclick=()=>{if(!$('games').reportValidity())return;n=Number($('games').value);if(!Number.isInteger(n)||n<1||n>100000)return;index=0;results=[];paused=false;draw();$('progress').max=21*n;$('progress').value=0;$('start').disabled=$('games').disabled=true;$('pause').disabled=$('stop').disabled=false;$('export').disabled=true;next();};
$('pause').onclick=()=>{if(!worker)return;paused=!paused;worker.postMessage({type:paused?'pause':'resume'});$('pause').textContent=paused?'Fortsetzen':'Pause';};
$('stop').onclick=()=>finish('Matrix abgebrochen');
$('export').onclick=()=>{const rows=[['Stufe',...Array.from({length:7},(_,i)=>i+1)]];for(let a=1;a<=7;a++){const row=[a];for(let b=1;b<=7;b++){const r=results.find(r=>r.a===Math.min(a,b)&&r.b===Math.max(a,b));row.push(a!==b&&r&&r.count?(100*r.wins[a<b?0:1]/r.count).toFixed(3).replace('.',','):'');}rows.push(row);}rows.push([],['Stufe A','Stufe B','Partien','Siege A','Siege B','Einfach A','Gammon A','Backgammon A','Einfach B','Gammon B','Backgammon B']);for(const r of results)if(r.count)rows.push([r.a,r.b,r.count,...r.wins,...r.stats[0],...r.stats[1]]);const url=URL.createObjectURL(new Blob(['\uFEFF'+rows.map(r=>r.join(';')).join('\r\n')],{type:'text/csv;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download='backgammon-matrix.csv';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);};
draw();
