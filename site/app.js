'use strict';
const state = { language: 'en', metric: 'score', phase: 18, filter: 'all', resources: null };
const tasks = [
  { id:'hang-mugs', en:'Hang mugs', zh:'悬挂杯子', group:'generalization', description:['Standard & randomized scenes','标准与随机场景'], scores:[22.2,25.6,23.1] },
  { id:'arrange-numbers', en:'Arrange largest number', zh:'排列最大数', group:'generalization', description:['Standard & randomized scenes','标准与随机场景'], scores:[3.9,2.6,3.3] },
  { id:'build-tower', en:'Build tower', zh:'搭塔', group:'precision', description:['Multi-layer stacking','多层堆叠'], scores:[54.8,67.9,61.3] },
  { id:'deposit-coin', en:'Deposit coin', zh:'投币', group:'precision', description:['Slot insertion','狭槽插入'], scores:[3.1,4.4,7.9] },
  { id:'insert-key', en:'Insert key', zh:'插钥匙', group:'precision', description:['Key and lock alignment','钥匙与锁孔对齐'], scores:[11.1,12.5,12.7] },
  { id:'insert-tubes', en:'Insert tubes', zh:'插管', group:'precision', description:['Three-tube rack','三管插入'], scores:[60.7,45.6,48.4] },
  { id:'fasten-screws', en:'Fasten screws', zh:'拧紧螺丝', group:'precision', description:['Fine alignment and fastening','精密对齐与紧固'], scores:[31.9,32.6,43.6] },
  { id:'pour-balls', en:'Pour balls into vase', zh:'向花瓶倒球', group:'precision', description:['Pouring and placement','倾倒与放置'], scores:[75.3,76.0,79.3] },
  { id:'plug-charger', en:'Plug in charger', zh:'插入充电器', group:'precision', description:['Connector seating','连接器插入'], scores:[2.0,2.7,6.0] }
];
const aggregate = [{ name:'Base (π₀.₅)', score:29.44, success:22.52 }, { name:'Fixed–TCP', score:29.99, success:22.01 }, { name:'EventVLA', score:31.73, success:23.47 }];
const $ = selector => document.querySelector(selector);
const text = (en,zh) => state.language === 'zh' ? zh : en;

function barRow(model, value, max, suffix, digits) {
  const row = document.createElement('div');
  row.className = 'bar-row' + (model === 'EventVLA' ? ' ours' : '');
  const label = document.createElement('span'); label.className='bar-label'; label.textContent=model;
  const track = document.createElement('div'); track.className='bar-track'; track.setAttribute('aria-hidden','true');
  const fill = document.createElement('div'); fill.className='bar-fill'; fill.style.width=(value/max*100)+'%'; track.append(fill);
  const number = document.createElement('span'); number.className='bar-value'; number.textContent=value.toFixed(digits)+suffix;
  row.append(label,track,number); return row;
}
function renderAggregate() {
  const chart=$('#aggregate-chart'); chart.replaceChildren();
  for(const m of aggregate) chart.append(barRow(m.name,m[state.metric],100,state.metric==='success'?'%':'',2));
  $('#chart-unit').textContent=state.metric==='score'?text('Macro task score · 0–100','宏平均任务得分 · 0–100'):text('Macro binary success rate · 0–100%','宏平均二元成功率 · 0–100%');
  for(const b of document.querySelectorAll('[data-metric]')) { const active=b.dataset.metric===state.metric; b.classList.toggle('active',active); b.setAttribute('aria-pressed',String(active)); }
}
function renderTaskSelect() {
  const select=$('#task-select'); const selected=select.value||'fasten-screws'; select.replaceChildren();
  for(const task of tasks) { const o=document.createElement('option');o.value=task.id;o.textContent=text(task.en,task.zh);select.append(o); }
  select.value=selected; renderTaskChart();
}
function renderTaskChart() {
  const task=tasks.find(t=>t.id===$('#task-select').value)||tasks[6]; const chart=$('#task-chart');chart.replaceChildren();
  aggregate.forEach((m,i)=>chart.append(barRow(m.name,task.scores[i],100,'',1)));
}
function renderTasks() {
  const gallery=$('#task-gallery');gallery.replaceChildren();
  for(const task of tasks.filter(t=>state.filter==='all'||t.group===state.filter)) {
    const card=document.createElement('article'); card.className='task-card video-card';
    const trigger=document.createElement('button');trigger.className='library-trigger';trigger.type='button';trigger.dataset.clip=task.id;trigger.setAttribute('aria-label',text('Watch '+task.en, '播放'+task.zh));
    const img=document.createElement('img');img.src='assets/motion/'+task.id+'.jpg';img.alt=text(task.en+' historical simulation rollout',task.zh+'的历史仿真运行');img.width=640;img.height=480;img.loading='lazy';
    const icon=document.createElement('span');icon.className='library-play';icon.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 5 11 7-11 7Z"/></svg>';
    const duration=document.createElement('span');duration.className='library-duration';const clip=motionData.find(x=>x.id===task.id);duration.textContent=clip?formatDuration(clip.duration):text('Full rollout','完整录像');
    trigger.append(img,icon,duration);trigger.addEventListener('click',()=>openClip(task.id));
    const title=document.createElement('div');title.className='task-title';
    const h=document.createElement('h3');h.textContent=text(task.en,task.zh);
    const tag=document.createElement('span');tag.textContent=task.group==='precision'?text('Precision','精密操作'):text('Generalization','空间泛化');title.append(h,tag);
    const description=document.createElement('p');description.textContent=task.description[state.language==='zh'?1:0];card.append(trigger,title,description);gallery.append(card);
  }
  for(const b of document.querySelectorAll('[data-filter]')) {const active=b.dataset.filter===state.filter;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active));}
}
function renderPhase() {
  const v=state.phase; let label,description,color;
  if(v<32) {label=text('Target A','目标 A');description=text('Observations before grasping share the upcoming grasp location.','抓取前的观测指向即将发生的抓取位置。');color='var(--orange)';}
  else if(v<82) {label=text('Target B','目标 B');description=v<60?text('After closing, the next event is opening at the release location.','夹爪闭合后，下一个事件是在释放位置张开。'):text('During opening, the settling endpoint remains the future target until the event is complete.','夹爪张开过程中，稳定端点仍为未来目标，直到该事件完成。');color='var(--teal)';}
  else {label=text('Masked','已屏蔽');description=text('No future gripper event remains. Only the auxiliary spatial loss is masked.','后续没有夹爪事件，只屏蔽空间辅助损失。');color='var(--muted)';}
  $('#target-value').textContent=label;$('#target-value').style.color=color;$('#phase-explanation').textContent=description;
  $('.target-readout').style.borderColor=color;$('.target-stage').classList.toggle('masked',v>=82);
  $('#site-a').style.opacity=v<32?'1':'.25';$('#site-b').style.opacity=v>=32&&v<82?'1':'.25';
  $('#event-time').value=v;$('#event-time').setAttribute('aria-valuetext',label+'. '+description);
  const index=v<32?0:v<60?1:v<82?2:3;
  [...document.querySelectorAll('[data-phase]')].forEach((b,i)=>{b.classList.toggle('active',i===index);b.setAttribute('aria-pressed',String(i===index));});
}
function safeURL(value) {
  if(!value)return null;
  try { const url=new URL(value);return url.protocol==='https:'?url.href:null; } catch { return null; }
}
function applyResources() {
  if(!state.resources)return;
  const paper=safeURL(state.resources.paperUrl);const dataset=safeURL(state.resources.datasetUrl);
  if(paper) for(const link of document.querySelectorAll('.resource-paper')) {
    link.href=paper;link.target='_blank';link.rel='noopener noreferrer';link.classList.remove('disabled');link.removeAttribute('aria-disabled');link.textContent=text('Read the paper','阅读论文');
  }
  if(dataset) {const link=$('#dataset-link');link.href=dataset;link.target='_blank';link.rel='noopener noreferrer';link.classList.remove('disabled');link.removeAttribute('aria-disabled');link.textContent=text('Access dataset','获取数据');}
  const bib=state.resources.bibtex;
  if(typeof bib==='string'&&bib.trim()) {$('#citation').hidden=false;$('#citation-text').textContent=bib;}
}
function setLanguage(language) {
  state.language=language;document.documentElement.lang=language==='zh'?'zh-CN':'en';
  document.querySelectorAll('[data-en][data-zh]').forEach(el=>{el.innerHTML=language==='zh'?el.dataset.zh:el.dataset.en;});
  $('#language').textContent=language==='zh'?'EN':'中文';$('#language').setAttribute('aria-label',language==='zh'?'Switch to English':'切换为中文');
  renderAggregate();renderTaskSelect();renderTasks();renderPhase();applyResources();updateMotionButton();updateClipLabels();
  try{localStorage.setItem('eventvla-language',language);}catch{}
}
$('#language').addEventListener('click',()=>setLanguage(state.language==='en'?'zh':'en'));
for(const b of document.querySelectorAll('[data-metric]'))b.addEventListener('click',()=>{state.metric=b.dataset.metric;renderAggregate();});
$('#task-select').addEventListener('change',renderTaskChart);
for(const b of document.querySelectorAll('[data-filter]'))b.addEventListener('click',()=>{state.filter=b.dataset.filter;renderTasks();});
$('#event-time').addEventListener('input',e=>{state.phase=Number(e.target.value);renderPhase();});
for(const b of document.querySelectorAll('[data-phase]'))b.addEventListener('click',()=>{state.phase=Number(b.dataset.phase);renderPhase();});
$('#jump-release').addEventListener('click',async()=>{
 const video=$('#demo-video');
 try {if(video.readyState<1)await new Promise((resolve,reject)=>{video.addEventListener('loadedmetadata',resolve,{once:true});video.addEventListener('error',reject,{once:true});video.load();});video.currentTime=18.8;await video.play();}catch {video.controls=true;}
});
$('#copy-citation').addEventListener('click',async()=>{try{await navigator.clipboard.writeText($('#citation-text').textContent);$('#copy-status').textContent=text('Copied.','已复制。');}catch{$('#copy-status').textContent=text('Please select and copy the citation above.','请选中并复制上方引用内容。');}});

const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)');
let motionPaused=reducedMotion.matches;
let motionData=[];
let selectedClip=null;
let wallVisible=false;
const wall=$('.motion-wall');
const dialog=$('#video-dialog');
const clipPlayer=$('#clip-player');
function formatDuration(seconds){const s=Math.round(seconds);return Math.floor(s/60)+':'+String(s%60).padStart(2,'0');}
function updateMotionButton(){const b=$('#motion-toggle');b.setAttribute('aria-pressed',String(motionPaused));b.setAttribute('aria-label',text(motionPaused?'Play video previews':'Pause video previews',motionPaused?'播放视频预览':'暂停视频预览'));b.querySelector('span').textContent=text(motionPaused?'Play previews':'Pause',motionPaused?'播放预览':'暂停');b.classList.toggle('is-paused',motionPaused);}
function syncWall(){
  wall.querySelectorAll('video').forEach(video=>{
    if(wallVisible&&!motionPaused&&!dialog.open&&!document.hidden){
      if(!video.getAttribute('src')){video.src=video.dataset.src;video.load();}
      video.play().catch(()=>{});
    }else video.pause();
  });updateMotionButton();
}
function updateClipLabels(){
 if(!selectedClip)return;const task=tasks.find(t=>t.id===selectedClip);const clip=motionData.find(t=>t.id===selectedClip);
 $('#clip-title').textContent=task?text(task.en,task.zh):selectedClip;
 $('#clip-outcome').textContent=clip?text('Recorded outcome: '+(clip.recordedSuccess?'success':'unsuccessful'),'记录结果：'+(clip.recordedSuccess?'成功':'未成功')):'';
}
function openClip(id){
 selectedClip=id;updateClipLabels();clipPlayer.src='assets/motion/'+id+'.mp4';clipPlayer.poster='assets/motion/'+id+'.jpg';
 if(!dialog.open)dialog.showModal();document.body.classList.add('dialog-open');syncWall();$('#demo-video').pause();clipPlayer.play().catch(()=>{});
}
function closeClip(){if(dialog.open)dialog.close();}
$('#close-video').addEventListener('click',closeClip);
dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closeClip();}});
dialog.addEventListener('close',()=>{clipPlayer.pause();clipPlayer.removeAttribute('src');clipPlayer.load();document.body.classList.remove('dialog-open');syncWall();});
for(const button of wall.querySelectorAll('[data-clip]'))button.addEventListener('click',()=>openClip(button.dataset.clip));
$('#motion-toggle').addEventListener('click',()=>{motionPaused=!motionPaused;syncWall();});
const wallObserver=new IntersectionObserver(entries=>{wallVisible=entries.some(e=>e.isIntersecting);syncWall();},{threshold:.08});wallObserver.observe(wall);
document.addEventListener('visibilitychange',syncWall);
reducedMotion.addEventListener('change',e=>{if(e.matches){motionPaused=true;syncWall();}});
fetch('assets/motion/manifest.json').then(r=>{if(!r.ok)throw Error('No media manifest');return r.json();}).then(data=>{motionData=data;renderTasks();updateClipLabels();}).catch(()=>{});

let initial='en';try{if(localStorage.getItem('eventvla-language')==='zh')initial='zh';}catch{}setLanguage(initial);
fetch('resources.json').then(r=>{if(!r.ok)throw new Error('Resources unavailable');return r.json();}).then(data=>{state.resources=data;applyResources();}).catch(()=>{});
