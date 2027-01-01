/* Shared scene geometry and off-map label renderer. No replay facts inferred here. */
(function(root){
'use strict';
const escape = value => String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function validate(layout){
 if(layout.coordinateSpace!=='percent' || !Number.isFinite(layout.background.width) || !Number.isFinite(layout.background.height) || layout.background.width<=0 || layout.background.height<=0) throw new Error('Invalid scene background/coordinate contract');
 return layout;
}
function unit(layout,kind,x,y,label='',options={}){
 validate(layout);
 if(!/^[a-z-]+$/.test(kind)||![x,y].every(v=>Number.isFinite(v)&&v>=0&&v<=100))throw new Error('Invalid unit placement');
 const large=['trebuchet','wagon'].includes(kind),scale=options.scale??1,opacity=options.opacity??1,lift=options.lift??0;
 if(![scale,opacity,lift].every(Number.isFinite))throw new Error('Invalid unit presentation');
 const sourceX=x/100*layout.background.width,sourceY=y/100*layout.background.height;
 return `<div class="unit ${large?'large':'regular'} ${options.enemy?'enemy':''} ${options.focus?'focused':''}" data-kind="${kind}" data-source-x="${sourceX}" data-source-y="${sourceY}" style="left:${x}%;top:${y}%;opacity:${opacity};--unit-scale:${scale};--lift:${lift}px"><img width="1024" height="1024" src="assets/icon-${kind}.png" alt="${escape(label||kind)}">${label?`<span class="tag">${escape(label)}</span>`:''}</div>`;
}
function mount(sceneElement,legend,frame,layout){
 validate(layout);
 const board=sceneElement.parentElement,map=board.querySelector('.map');
 if(map.getAttribute('src')!==layout.background.src)throw new Error('Background source does not match scene layout');
 board.style.aspectRatio=`${layout.background.width} / ${layout.background.height}`;
 board.dataset.sourceWidth=layout.background.width;board.dataset.sourceHeight=layout.background.height;
 // Detect an accidentally replaced/cropped background rather than silently accepting bad geometry.
 if(map.complete && map.naturalWidth && (map.naturalWidth!==layout.background.width || map.naturalHeight!==layout.background.height)){
  throw new Error('Background dimensions do not match scene layout');
 }
 sceneElement.innerHTML=frame.html;
 const labels=[];
 for(const label of sceneElement.querySelectorAll('.tag,.map-callout,.home-label')){
  const owner=label.closest('.unit')||label;
  if(Number(owner.style.opacity||1)<.1)continue;
  const n=labels.length+1,pin=document.createElement('span');
  pin.className='briefing-pin';pin.textContent=String(n);pin.setAttribute('aria-hidden','true');
  if(owner.classList.contains('unit')) owner.append(pin);
  else {
   pin.classList.add('briefing-map-pin');
   // Copy the final computed anchor, including stylesheet-positioned home labels.
   const style=getComputedStyle(label);
   pin.style.left=style.left;pin.style.top=style.top;
   sceneElement.append(pin);
  }
  labels.push({number:n,text:label.textContent,kind:owner.dataset.kind||'',dimmed:Number(owner.style.opacity||1)<.5});
 }
 const signature=JSON.stringify(labels);
 if(legend.dataset.labels!==signature){
  legend.replaceChildren();
  const title=document.createElement('h3');title.textContent='지도 설명';legend.append(title);
  const list=document.createElement('ol');
  for(const item of labels){const li=document.createElement('li');li.value=item.number;li.textContent=item.text;if(item.dimmed)li.className='dimmed';list.append(li);}
  legend.append(list);legend.dataset.labels=signature;
 }
 legend.hidden=labels.length===0;
}
const api={unit,mount,validate};root.BriefingScene=api;
if(typeof module!=='undefined')module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
