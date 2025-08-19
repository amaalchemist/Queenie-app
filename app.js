const KEY='queenie.notes.v1';const MODE='queenie.mode';
const elForm=document.getElementById('noteForm');
const elInput=document.getElementById('noteInput');
const elList=document.getElementById('noteList');
const elInstall=document.getElementById('installBtn');
const darkToggle=document.getElementById('darkToggle');
const exportBtn=document.getElementById('exportBtn');
const importBtn=document.getElementById('importBtn');
const importFile=document.getElementById('importFile');
let notes=JSON.parse(localStorage.getItem(KEY)||'[]');
let isLight=localStorage.getItem(MODE)==='light';
function applyMode(){document.body.classList.toggle('light',isLight);darkToggle.checked=isLight;}
function save(){localStorage.setItem(KEY,JSON.stringify(notes));}
function render(){elList.innerHTML='';notes.forEach((n,i)=>{const li=document.createElement('li');li.className='note';const span=document.createElement('span');span.className='text';span.textContent=n.text;const actions=document.createElement('div');actions.className='actions';const del=document.createElement('button');del.className='ghost';del.textContent='Delete';del.onclick=()=>{notes.splice(i,1);save();render();};const edit=document.createElement('button');edit.className='ghost';edit.textContent='Edit';edit.onclick=()=>{const t=prompt('Edit note',n.text);if(t!==null){n.text=t.trim();save();render();}};actions.appendChild(edit);actions.appendChild(del);li.appendChild(span);li.appendChild(actions);elList.appendChild(li);});}
elForm.addEventListener('submit',e=>{e.preventDefault();const text=elInput.value.trim();if(!text)return;notes.unshift({text,ts:Date.now()});save();render();elInput.value='';});
applyMode();
darkToggle.addEventListener('change',()=>{isLight=darkToggle.checked;localStorage.setItem(MODE,isLight?'light':'dark');applyMode();});
let deferredPrompt=null;window.addEventListener('beforeinstallprompt',(e)=>{e.preventDefault();deferredPrompt=e;elInstall.hidden=false;});
elInstall.addEventListener('click',async()=>{if(!deferredPrompt)return;deferredPrompt.prompt();await deferredPrompt.userChoice;deferredPrompt=null;elInstall.hidden=true;});
exportBtn.addEventListener('click',()=>{const blob=new Blob([JSON.stringify({notes,isLight},null,2)],{type:'application/json'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='queenie-app-data.json';a.click();URL.revokeObjectURL(url);});
importBtn.addEventListener('click',()=>importFile.click());
importFile.addEventListener('change',async()=>{const file=importFile.files[0];if(!file)return;const text=await file.text();try{const data=JSON.parse(text);notes=data.notes||[];isLight=!!data.isLight;localStorage.setItem(MODE,isLight?'light':'dark');save();applyMode();render();}catch(e){alert('Invalid file');}});
render();