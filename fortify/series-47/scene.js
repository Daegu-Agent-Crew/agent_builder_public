/* Conceptual animation, never replay coordinates or game-clock reconstruction. */
(function(root){'use strict';
const clamp=x=>Math.max(0,Math.min(1,x)),phase=(t,a,b)=>clamp((t-a)/(b-a)),ease=x=>x*x*(3-2*x),mix=(a,b,q)=>a+(b-a)*q;
function unit(kind,x,y,label='',opacity=1,focus=false){return `<div class="unit ${['trebuchet','wagon'].includes(kind)?'large':'regular'} ${focus?'focused':''}" data-kind="${kind}" style="left:${x}%;top:${y}%;opacity:${opacity}"><img width="1024" height="1024" src="assets/icon-${kind}.png" alt="${label||kind}">${label?`<span class="tag">${label}</span>`:''}</div>`}
function score(name,own,allies,enemy,win,note){return `<div class="score-card"><small>${name} · 600틱 최종 집계</small><div class="score-sum"><span>우리 <b>${own}</b></span><span>+ 동맹 <b>${allies}</b></span><span>= <b>${own+allies}</b></span></div><div class="score-bar"><i style="width:${(own+allies)/(own+allies+enemy)*100}%"></i></div><strong class="score-result ${win?'win':'loss'}">${own+allies} : ${enemy} · ${win?'승리':'패배'}</strong><p>${note}</p></div>`}
function scene(index,time,focus='',reduced=false){const t=reduced?24:Math.max(0,Math.min(24,time));let html='',label='',fx='';
if(index===0){const q=ease(phase(t,1,9)),done=phase(t,10,15);
 for(let i=0;i<5;i++)html+=unit('trebuchet',22,18+i*15);
 html+=unit('scout-sapper',mix(30,43,q),mix(82,51,q));
 html+=unit('builder',10,50,'본진 방어')+unit('infantry',35,24,'포대 분산');
 html+=`<span class="map-callout" style="left:43%;top:72%">전선 중계 · 설명용 배치</span>`;
 if(t>=10)fx+=`<circle cx="490" cy="300" r="${reduced?28:10+done*30}" fill="none" stroke="#ffe391" stroke-width="4" opacity="${reduced?1:1-done*.7}"/>`;
 html+=`<div class="stat-card"><small>6판 집계 · 설명용 연출</small><strong>${t<10?'선택':'5승 1패'}</strong><p>${t<10?'조기 보급 · 포대 분산':'공식 47차 · +48점'}</p><b>5위 → 2위 · 당시 순위</b></div>`;
 label=t<10?'조기 보급 · 포대 분산':'5승 1패 · 승리와 보급의 빈틈';
}
if(index===1){
 const q=ease(phase(t,2,12));
 for(let i=0;i<3;i++)html+=unit('trebuchet',mix(24,34,q),24+i*20);
 html+=unit('wagon',mix(24,34,q),84);
 html+=unit('builder',10,50,'본진');
 html+=`<span class="map-callout" style="left:32%;top:9%">재충전 정체 · 원인은 추정</span>`;
 html+=`<div class="stat-card"><small>6판 지원 합계 · 설명용 배치</small><strong>${Math.round(74*q)}회</strong><p>투석 탄약 +99발</p><b>본진 재충전 0회</b></div>`;
 label='마차 → 투석 지원 74회와 본진 재충전 0회는 별개입니다';
}
if(index===2){
 html='<div class="score-stage">'+score('3경기',19,38,60,false,'투석 5기·마차 1기 손실 · 근접 공격')+score('4경기',9,34,38,true,'우리 16기 손실에도 진영은 승리')+'</div>';
 label=t<12?'3경기 · 우리 19기 생존에도 패배':'4경기 · 우리 9기 생존으로 진영 승리';
 html+=`<div class="score-focus" style="left:${t<12?'4':'52'}%;opacity:${reduced?0:1}"></div>`;
}
if(index===3){const groups=[['trebuchet',24,32,'포대 생존','artillery'],['trebuchet',24,64,'','artillery'],['infantry',44,45,'','scout'],['infantry',44,75,'포격 대응','scout'],['infantry',72,34,'팀전 평가','team'],['captain',72,66,'','team']];for(const [kind,x,y,name,key] of groups)html+=unit(kind,x,y,name,focus&&focus!==key?.35:1,focus===key);label=focus==='artillery'?'본진 재충전 접근성과 후반 포대 생존을 확인':focus==='scout'?'적 투석이 있는 대진에서 새 회피 기능 확인':focus==='team'?'자군 생존과 연합 승패를 따로 평가':'아래 관전 과제를 선택하면 관련 유닛을 강조합니다';}
return{html:html+`<svg class="effects" viewBox="0 0 1000 611" aria-hidden="true">${fx}</svg>`,label}}
root.Scene47={scene};if(typeof module!=='undefined')module.exports=root.Scene47;
})(typeof window!=='undefined'?window:globalThis);
