'use strict';
const $=id=>document.getElementById(id);
// В каталоге оставляем только реальные практические задания.
// Уроки без заданий и пункты с ответом на теорию скрыты.
const basicSections=new Set(['Основы','Условия','Циклы','Массивы','Многомерность','Объекты','Стандартные методы','Пользовательские функции','Практика']);
const lessons=window.LESSONS
 .filter(l=>basicSections.has(l.section))
 .map(l=>({...l,tasks:(l.tasks||[]).filter(t=>t.mode!=='answer'&&t.code)}))
 .filter(l=>l.tasks.length);
let chosen=null, task=null, runToken=0;
const total=lessons.flatMap(l=>l.tasks).length;
$('progress').textContent=total+' практических заданий';
$('progressBar').style.width='100%';
function renderNav(){
 const oldOpen=new Set([...$('lessons').querySelectorAll('details[open]')].map(e=>e.dataset.name));
 const q=$('search').value.toLowerCase().trim();
 const groups=new Map();
 for(const l of lessons){
  if(q&&!((l.section+' '+l.title+' '+l.id).toLowerCase().includes(q)))continue;
  if(!groups.has(l.section))groups.set(l.section,[]);groups.get(l.section).push(l);
 }
 $('lessons').replaceChildren();
 for(const [name,list] of groups){
  const detail=document.createElement('details');detail.dataset.name=name;detail.open=!!q||oldOpen.has(name)||(!oldOpen.size&&name===lessons[0].section)||chosen?.section===name;
  const sum=document.createElement('summary');sum.textContent=name;const n=document.createElement('span');n.textContent=list.length;sum.append(n);detail.append(sum);
  for(const l of list){const b=document.createElement('button');b.className='lesson'+(chosen===l?' active':'');b.type='button';b.textContent=l.id+'. '+l.title;const count=document.createElement('span');count.className='count';count.textContent=l.tasks.length+' заданий';b.append(count);b.onclick=()=>choose(l);detail.append(b);}
  $('lessons').append(detail);
 }
}
function choose(l,n=1){chosen=l;task=null;$('crumb').textContent=l.section+' / Урок '+l.id;$('title').textContent=l.title;$('meta').replaceChildren(document.createTextNode(l.tasks.length+' заданий · '));const a=document.createElement('a');a.href=l.url;a.target='_blank';a.rel='noopener';a.textContent='Условия на Code.mu ↗';$('meta').append(a);$('tasks').replaceChildren();
 for(const t of l.tasks){const b=document.createElement('button');b.className='task-button'+(t.code?' done':'');b.textContent='№ '+t.n+(t.code?' ✓':'');b.onclick=()=>selectTask(t);b.dataset.n=t.n;$('tasks').append(b);}
 renderNav();if(l.tasks.length){selectTask(l.tasks[n-1]||l.tasks[0]);}else{$('workspace').hidden=true;$('empty').hidden=false;$('empty').textContent='В этом уроке нет отдельных практических заданий. Перейдите к следующей теме или откройте учебник.';stop();}
}
function selectTask(t){task=t;$('workspace').hidden=false;$('empty').hidden=true;for(const b of $('tasks').children)b.classList.toggle('active',Number(b.dataset.n)===t.n);$('taskTitle').textContent='Задание № '+t.n;$('status').textContent='Пример решения';$('notice').textContent='Измените код и нажмите «Запустить». Условие открывается по ссылке в названии урока.';$('editor').value=t.code||'';$('htmlPanel').hidden=!t.html;$('htmlEditor').value=t.html||'';location.hash=chosen.id+'-'+t.n;run();}
function stop(){runToken++;$('preview').srcdoc='<!doctype html><meta charset="utf-8"><body></body>';$('output').textContent='';}
function run(){
 const token=++runToken;const code=$('editor').value;const interactive=$('dialogs').checked;
 $('output').textContent='';
 const bootstrap=`const token=${token};const post=(type,text)=>parent.postMessage({token,type,text},'*');
 const format=x=>{if(typeof x==='string')return x;if(typeof x==='function')return x.toString();if(typeof x==='undefined')return 'undefined';if(typeof x==='number'||typeof x==='bigint'||typeof x==='symbol')return String(x);try{return JSON.stringify(x,null,2)}catch{return String(x)}};
 const log=(...args)=>post('log',args.map(format).join(' '));
 console.log=log;console.info=log;console.warn=(...args)=>post('log','⚠ '+args.map(format).join(' '));console.error=(...args)=>post('error',args.map(format).join(' '));
 window.alert=log;
 const nativePrompt=window.prompt?.bind(window)||((m,d)=>d),nativeConfirm=window.confirm?.bind(window)||(()=>true);
 window.prompt=(msg,def='')=>{if(${interactive})return nativePrompt(msg,def);log('Ввод: '+msg+' → '+def);return def};
 window.confirm=msg=>{if(${interactive})return nativeConfirm(msg);log('Подтверждение: '+msg+' → да');return true;};
 document.write=(...parts)=>document.getElementById('demo').insertAdjacentHTML('beforeend',parts.join('')); document.writeln=(...parts)=>document.write(...parts,'<br>');
 window.addEventListener('error',e=>post('error',e.message));
 window.addEventListener('unhandledrejection',e=>post('error',String(e.reason)));
 try{new Function(${JSON.stringify(code).replace(/</g,'\\u003c')})()}catch(e){post('error',e.name+': '+e.message)};`;
 $('preview').srcdoc='<!doctype html><html lang="ru"><meta charset="UTF-8"><style>body{font:15px/1.5 system-ui;margin:16px;color:#243340}button,input,select,textarea{font:inherit;margin:5px;padding:5px 8px}table{border-collapse:collapse}td,th{border:1px solid #aaa;padding:8px}p{margin:8px 0}.active{background:#def4e9}.red{color:red}.green{color:green}.hidden{display:none}</style><body><div id="demo">'+($('htmlEditor').value||'')+'</div><script>'+bootstrap.replace(/<\/script/gi,'<\\/script')+'<\/script></body></html>';
}
window.addEventListener('message',e=>{if(e.source!==$('preview').contentWindow||e.data?.token!==runToken)return;if(!['log','error'].includes(e.data.type))return;$('output').textContent+=(e.data.type==='error'?'Ошибка: ':'')+e.data.text+'\n';$('output').scrollTop=$('output').scrollHeight;});
$('run').onclick=run;$('clear').onclick=()=>$('output').textContent='';$('reset').onclick=()=>{if(task){$('editor').value=task.code;$('htmlEditor').value=task.html||'';run();}};
$('copy').onclick=async()=>{try{await navigator.clipboard.writeText($('editor').value)}catch{$('editor').select();document.execCommand('copy')}const old=$('copy').textContent;$('copy').textContent='Скопировано';setTimeout(()=>$('copy').textContent=old,1000);};
$('search').oninput=renderNav;
renderNav();const match=location.hash.match(/^#(\d+)-(\d+)$/);if(match&&lessons.find(l=>l.id===Number(match[1])))choose(lessons.find(l=>l.id===Number(match[1])),Number(match[2]));else choose(lessons[0]);
