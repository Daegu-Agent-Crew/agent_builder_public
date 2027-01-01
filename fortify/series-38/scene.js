/* Illustrative positions only. Every effect is a pure function of scene time. */
(function(root){
'use strict';
const clamp=v=>Math.max(0,Math.min(1,v));
const phase=(t,a,b)=>clamp((t-a)/(b-a));
const ease=v=>v*v*(3-2*v);
const mix=(a,b,q)=>a+(b-a)*q;
function unit(kind,x,y,label='',o={}){
 const large=['trebuchet','wagon'].includes(kind), scale=o.scale??1, opacity=o.opacity??1;
 return `<div class="unit ${large?'large':'regular'} ${o.enemy?'enemy':''} ${o.focus?'focused':''}" data-kind="${kind}" style="left:${x}%;top:${y}%;opacity:${opacity};--unit-scale:${scale};--lift:${o.lift||0}px"><img src="assets/icon-${kind}.png" alt="${label||kind}">${label?`<span class="tag">${label}</span>`:''}</div>`;
}
function ring(x,y,q,color='blue',radius=40){
 if(q<=0||q>=1)return '';
 return `<circle class="fx-ring ${color}" cx="${x*10}" cy="${y*5.625}" r="${8+radius*q}" opacity="${1-q}"/>`;
}
function svg(body){return `<svg class="effects" viewBox="0 0 1000 562.5" aria-hidden="true">${body}</svg>`}
function pathPoint(points,q){const n=points.length-1,u=clamp(q)*n,i=Math.min(n-1,Math.floor(u));return [mix(points[i][0],points[i+1][0],u-i),mix(points[i][1],points[i+1][1],u-i)]}
function scene(index,time,focus='',reduced=false){
 const t=reduced?24:Math.max(0,Math.min(24,time));let html='',fx='',label='';
 if(index===0){
  const swap=ease(phase(t,5,8)),travel=ease(phase(t,2,11)),observe=ease(phase(t,7,13));
  html+=unit('captain',10,52,'대장')+unit('builder',22,76,'빌더')+unit('falconer',13,19,'매 ×4')+unit('infantry',34,77,'보병 ×12')+unit('wagon',23,61,'보급 ×2');
  [[25,26],[36,26],[25,43],[36,43]].forEach(([x,y],i)=>{html+=unit('trebuchet',x,y,'',i===3?{opacity:1-swap,scale:1-.65*swap}:{})});
  html+=`<span class="map-callout" style="left:30%;top:12%">투석기 ${swap>=1?'3':'4'}기</span>`;
  html+=unit('scout-sapper',mix(34,44,travel),mix(60,50,travel),'폭파 담당');
  if(swap>0)html+=unit('scout-spotter',mix(38,40,observe),mix(62,68,observe),'관측 담당',{opacity:swap,scale:.6+.4*swap});
  if(!reduced)fx+=ring(mix(38,40,observe),mix(62,68,observe),phase(t,5,9),'blue',55);
  label=t<5?'지난 경기: 정찰 1기 · 투석기 4기':t<13?'폭파병은 다리 입구로 · 새 관측병은 강가로':'이번 경기: 정찰 2기 분업 · 투석기 3기';
 }
 if(index===1){
  const target=[73,43],vision=ease(phase(t,.5,3));
  html+=unit('scout-spotter',42,28,'6판 모두 생존')+unit('wagon',13,72,'보급 유지');
  html+='<span class="map-callout" style="left:24%;top:15%">투석기 ×3</span>';
  [32,49,66].forEach((y,i)=>{html+=unit('trebuchet',25,y);if(!reduced){
   const elapsed=t-(3+i*.7);if(elapsed>=0){const cycle=elapsed%4.4,q=cycle/2.2;
    const d=`M 250 ${y*5.625} Q 490 ${Math.min(y,43)*5.625-140} 730 ${43*5.625}`;
    if(q<=1){fx+=`<path class="shot-track" d="${d}"/>`;const a=1-q,x=a*a*250+2*a*q*490+q*q*730,py=a*a*y*5.625+2*a*q*(Math.min(y,43)*5.625-140)+q*q*43*5.625;fx+=`<circle class="projectile" cx="${x}" cy="${py}" r="5"/>`;}
    else if(cycle<3.2){const hit=(cycle-2.2);fx+=ring(...target,hit,'gold',42);for(let j=0;j<5;j++){const ang=j*1.256;fx+=`<circle class="dust" cx="${730+Math.cos(ang)*hit*38}" cy="${43*5.625+Math.sin(ang)*hit*26}" r="${2+hit*6}" opacity="${(1-hit)*.7}"/>`;}}
   }
  }});
  fx+=`<path class="sight-line" pathLength="1" stroke-dasharray="1" stroke-dashoffset="${1-vision}" d="M 420 157.5 L 730 241.875"/><path class="sight-dashes" opacity="${vision}" d="M 420 157.5 L ${mix(420,730,vision)} ${mix(157.5,241.875,vision)}"/>`;
  if(!reduced&&t>2)fx+=ring(...target,(t-2)%1.8/1.8,'red',26);
  else fx+='<circle class="target-static" cx="730" cy="241.875" r="16"/>';
  const nums=[42,63,109],starts=[5.2,9.6,14],ends=[8.5,13,19],names=['전담 관측','전체 관측 유도','총 포격'];
  label='<span class="count-caption">집계 소개 연출 · 실시간 계수 아님</span><span class="count-row">'+nums.map((n,i)=>`<span class="count-badge ${t>=starts[i]&&t<ends[i]?'emphasis':''}">${names[i]} <b>${Math.round(n*ease(phase(t,starts[i],ends[i])))}</b>발</span>`).join('<span aria-hidden="true"> → </span>')+'</span>';
 }
 if(index===2){
  const approach=ease(phase(t,0,4)),death=phase(t,4,6);
  html+=unit('captain',10,49,t<9?'본진':'');
  html+=unit('scout-sapper',mix(37,44,approach),mix(64,50,approach),death<1?'폭파병':'',{opacity:1-death,scale:1-.3*death});
  if(!reduced&&death>0&&death<1)fx+=ring(44,50,(t-4)%0.65/.65,'red',28);
  for(let i=0;i<12;i++){
   const row=Math.floor(i/3),lane=i%3,q=ease(phase(t,9+row*.55,17+row*.55));
   const points=[[70+row*6.8,37+lane*12],[57+row*.5,47+lane*3],[44-row*.5,47+lane*3],[21-row*6,36+lane*13]];
   const [x,y]=pathPoint(points,q);html+=unit('infantry',x,y,'',{enemy:true});
  }
  if(t>=18){const opacity=reduced?1:.55+.35*(.5+.5*Math.sin(t*5));fx+=`<rect class="home-warning" x="8" y="190" width="185" height="220" rx="18" opacity="${opacity}"/>`;html+='<span class="home-label">540틱 · 본진 상실</span>';}
  if(t>=21)html+='<div class="outcome split"><span><b>경기 승리</b><strong>35 : 25</strong></span><span><b>본진 방어</b><strong>실패</strong></span></div>';
  label=t<4?'폭파병, 다리 입구로 접근':t<9?'99틱 · 폭파병 사망, 다리는 남았다':t<18?'502~514틱 · 적 보병 12기, 우측에서 좌측 본진으로':t<21?'540틱 · 본진 피점령':'600틱 · 경기 승리와 본진 방어 실패';
 }
 if(index===3){
  const units=[['scout-spotter',40,29,'관측 유지','observe'],['trebuchet',27,40,'포의 정체 해소','artillery'],['trebuchet',27,62,'','artillery'],['builder',14,64,'본진 공백 보완','home'],['captain',10,43,'','home'],['infantry',43,72,'오사 감소','friendly']];
  for(const [kind,x,y,name,key] of units){const active=focus===key;html+=unit(kind,x,y,name,{opacity:focus&&!active?.35:1,focus:active,lift:active&&!reduced?-Math.abs(Math.sin(t*2.6))*3:0})}
  label=focus==='artillery'?'포의 정체 해소 · 포의 수보다 실제 발사 기회':focus==='home'?'본진 공백 보완 · 공격과 수비의 균형':focus==='friendly'?'오사 감소 · 동맹의 생존도 화력입니다':'아래 과제를 선택하면 관련 유닛에 시선이 모입니다';
 }
 return {html:html+svg(fx),label};
}
root.Scene38={scene,unit};if(typeof module!=='undefined')module.exports=root.Scene38;
})(typeof window!=='undefined'?window:globalThis);
