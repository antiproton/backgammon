/* Backgammon 0.1.4 | Ersteller: ChatGPT / Dr. R. Urban */
'use strict';
const initial = {24: ['white',2],13:['white',5],8:['white',3],6:['white',5],1:['black',2],12:['black',5],17:['black',3],19:['black',5]};
const board = document.getElementById('board');
const dice = document.querySelectorAll('.die');
const status = document.getElementById('status');
function renderBoard(){
 board.replaceChildren(document.getElementById('dice'));
 const bar=document.createElement('div');bar.className='bar';board.append(bar);
 for(let row=0;row<2;row++){
  for(let i=0;i<12;i++){
   const n=row===0?13+i:12-i;
   const point=document.createElement('div');
   point.className='point '+(row?'bottom ':'')+((i+row)%2?'light':'');
   point.style.gridColumn=String(i+1+(i>=6?1:0));point.style.gridRow=String(row+1);
   const entry=initial[n];point.setAttribute('aria-label',`Point ${n}: ${entry?entry[1]+' '+(entry[0]==='white'?'weiße':'schwarze')+' Steine':'leer'}`);
   const label=document.createElement('span');label.className='number';label.textContent=n;point.append(label);
   if(entry)for(let j=0;j<entry[1];j++){const stone=document.createElement('div');stone.className='stone '+entry[0];point.append(stone);}
   board.append(point);
  }
 }
}
function roll(){return 1+Math.floor(Math.random()*6);}
document.getElementById('roll').addEventListener('click',()=>{const values=[roll(),roll()];document.getElementById('dice').hidden=false;dice.forEach((d,i)=>{d.replaceChildren();const layouts=[[],[5],[1,9],[1,5,9],[1,3,7,9],[1,3,5,7,9],[1,3,4,6,7,9]];for(const pos of layouts[values[i]]){const pip=document.createElement('span');pip.className='pip';pip.style.gridRow=String(Math.ceil(pos/3));pip.style.gridColumn=String((pos-1)%3+1);d.append(pip);}d.setAttribute('aria-label',String(values[i]));});status.textContent=`Gewürfelt: ${values.join(' und ')}${values[0]===values[1]?' – Pasch!':''}`;});
document.getElementById('reset').addEventListener('click',()=>{renderBoard();document.getElementById('dice').hidden=true;dice.forEach(d=>{d.textContent='–';d.removeAttribute('aria-label');});status.textContent='Startaufstellung – Spielzüge folgen in Phase 2.';});
renderBoard();
