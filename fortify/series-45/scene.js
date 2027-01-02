/* Conceptual animation, never replay coordinates or game-clock reconstruction. */
(function(root){'use strict';
const clamp=x=>Math.max(0,Math.min(1,x)),phase=(t,a,b)=>clamp((t-a)/(b-a)),ease=x=>x*x*(3-2*x),mix=(a,b,q)=>a+(b-a)*q;
function unit(kind,x,y,label='',opacity=1,focus=false){return `<div class="unit ${['trebuchet','wagon'].includes(kind)?'large':'regular'} ${focus?'focused':''}" data-kind="${kind}" style="left:${x}%;top:${y}%;opacity:${opacity}"><img width="1024" height="1024" src="assets/icon-${kind}.png" alt="${label||kind}">${label?`<span class="tag">${label}</span>`:''}</div>`}
function score(name,own,allies,enemy,win,note){return `<div class="score-card"><small>${name} · 600틱 최종 집계</small><div class="score-sum"><span>우리 <b>${own}</b></span><span>+ 동맹 <b>${allies}</b></span><span>= <b>${own+allies}</b></span></div><div class="score-bar"><i style="width:${(own+allies)/(own+allies+enemy)*100}%"></i></div><strong class="score-result ${win?'win':'loss'}">${own+allies} : ${enemy} · ${win?'승리':'패배'}</strong><p>${note}</p></div>`}
function scene(index,time,focus='',reduced=false){const t=reduced?24:Math.max(0,Math.min(24,time));let html='',label='',fx='';
if(index===0){const q=ease(phase(t,1,9)),done=phase(t,10,15);
 for(let i=0;i<5;i++)html+=unit('trebuchet',22,18+i*15);
 html+=unit('scout-sapper',mix(30,43,q),mix(82,51,q));
 html+=unit('builder',10,50,'본진 방어 과제')+unit('infantry',35,24,'숲 회피');
 html+=`<span class="map-callout" style="left:43%;top:72%">전선 중계 · 설명용 배치</span>`;
 if(t>=10)fx+=`<circle cx="490" cy="300" r="${reduced?28:10+done*30}" fill="none" stroke="#ffe391" stroke-width="4" opacity="${reduced?1:1-done*.7}"/>`;
 html+=`<div class="stat-card"><small>6판 집계 · 설명용 연출</small><strong>${t<10?'선택':'5승 1패'}</strong><p>${t<10?'숲 회피 · 고정 포대':'공식 45차 · +50점'}</p><b>14위 → 11위 · 당시 순위</b></div>`;
 label=t<10?'숲 회피 · 강제 왕복 제거 · 전선 중계':'5승 1패 · 포대 생존과 지원은 별개';
}
if(index===1){
 for(let i=0;i<5;i++){const y=18+i*15;html+=unit('trebuchet',24,y);if(!reduced&&t>2){let q=(t-2-i*.3)%3.5/2;if(q>=0&&q<=1){let x=mix(240,750,q),py=mix(y*6.11,270,q)-140*4*q*(1-q);fx+=`<circle class="projectile" cx="${x}" cy="${py}" r="6"/>`}}}
 html+=unit('scout-spotter',43,16,'관측')+unit('wagon',43,83,'보급');
 html+=`<div class="stat-card"><small>6판 총합 · 집계 소개 연출</small><strong>${Math.round(64*ease(phase(t,2,12)))}발</strong><p>이전 119발 → 이번 64발</p><b>5승 1패 · +50점</b></div>`;
 label='투석기 생존 15/30 → 23/30 · 대진이 달라 단독 인과 미확정';
}
if(index===2){
 html='<div class="score-stage">'+score('6경기',24,33,47,true,'투석기 5기 모두 생존 · 총 발사 0발')+'<div class="score-card"><small>5·6경기 · 본진 침입</small><strong class="score-result loss">홈 성 2판 상실</strong><p>성벽 밖 폭약 → 벽 파괴 → 기병 진입</p><p>5경기 442틱 · 6경기 427틱 점령</p><p>두 판 모두 진영 생존 수에서는 승리</p></div></div>';
 label=t<12?'6경기 · 다섯 기 모두 생존했지만 0발':'5·6경기 · 본진을 잃고도 팀전에서는 승리';
 html+=`<div class="score-focus" style="left:${t<12?'4':'52'}%;opacity:${reduced?0:1}"></div>`;
}
if(index===3){const groups=[['trebuchet',24,32,'포대 생존','artillery'],['trebuchet',24,64,'','artillery'],['infantry',44,45,'','scout'],['infantry',44,75,'본진 방어','scout'],['infantry',72,34,'팀전 평가','team'],['captain',72,66,'','team']];for(const [kind,x,y,name,key] of groups)html+=unit(kind,x,y,name,focus&&focus!==key?.35:1,focus===key);label=focus==='artillery'?'총 발사량과 판별 포대 생존을 함께 확인':focus==='scout'?'성벽 밖 폭약과 본진 침입 대응을 확인':focus==='team'?'자군 생존과 연합 승패를 따로 평가':'아래 관전 과제를 선택하면 관련 유닛을 강조합니다';}
return{html:html+`<svg class="effects" viewBox="0 0 1000 611" aria-hidden="true">${fx}</svg>`,label}}
root.Scene45={scene};if(typeof module!=='undefined')module.exports=root.Scene45;
})(typeof window!=='undefined'?window:globalThis);
