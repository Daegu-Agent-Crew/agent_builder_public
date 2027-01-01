/* Conceptual animation, never replay coordinates or game-clock reconstruction. */
(function(root){'use strict';
const clamp=x=>Math.max(0,Math.min(1,x)),phase=(t,a,b)=>clamp((t-a)/(b-a)),ease=x=>x*x*(3-2*x),mix=(a,b,q)=>a+(b-a)*q;
const Template=root.BriefingScene||(typeof require!=='undefined'?require('../shared/scene-template.js'):null);
const layout=Object.freeze({coordinateSpace:'percent',background:Object.freeze({src:'assets/the-broken-ford-real.png',width:1743,height:1065}),placementMeaning:'illustration-not-replay'});
function unit(kind,x,y,label='',opacity=1,focus=false){return Template.unit(layout,kind,x,y,label,{opacity,focus});}
function score(name,own,allies,enemy,win){return `<div class="score-card"><small>${name} · 600틱 최종 집계</small><div class="score-sum"><span>우리 <b>${own}</b></span><span>+ 동맹 <b>${allies}</b></span><span>= <b>${own+allies}</b></span></div><div class="score-bar"><i style="width:${(own+allies)/(own+allies+enemy)*100}%"></i></div><strong class="score-result ${win?'win':'loss'}">${own+allies} : ${enemy} · ${win?'승리':'패배'}</strong><p>${win?'우리 보병 10기·투석기 5기 전멸':'우리 25기 중 24기 생존'}</p></div>`}
function scene(index,time,focus='',reduced=false){const t=reduced?24:Math.max(0,Math.min(24,time));let html='',label='',fx='';
if(index===0){const q=ease(phase(t,2,12));
 for(let i=0;i<10;i++){const col=i%2,row=Math.floor(i/2);html+=unit('infantry',mix(28+col*10,28+col*13,q),mix(24+row*13,33+row*7,q))}
 for(let i=0;i<5;i++)html+=unit('trebuchet',15,16+i*16);
 html+=`<span class="map-callout" style="left:32%;top:12%">보병 10기 · 두 줄 방패벽</span>`;
 html+=unit('scout-spotter',47,82,'정찰 2기')+unit('wagon',23,88,'보급 2기');
 label=t<12?'같은 병력 · 대형만 바꾸는 선택':'각 줄 안은 밀집 · 두 줄 사이는 분리';
}
if(index===1){
 for(let i=0;i<5;i++){const y=18+i*15;html+=unit('trebuchet',24,y);if(!reduced&&t>2){let q=(t-2-i*.3)%3.5/2;if(q>=0&&q<=1){let x=mix(240,750,q),py=mix(y*6.11,270,q)-140*4*q*(1-q);fx+=`<circle class="projectile" cx="${x}" cy="${py}" r="6"/>`}}}
 html+=unit('scout-spotter',43,16,'관측')+unit('wagon',43,83,'보급');
 html+=`<div class="stat-card"><small>6판 총합 · 집계 소개 연출</small><strong>${Math.round(155*ease(phase(t,2,12)))}발</strong><p>이전 119발 → 이번 155발</p><b>5승 1패 · +66점</b></div>`;
 label='투석기 생존 25/30 → 19/30 · 대진이 달라 단독 인과 미확정';
}
if(index===2){html='<div class="score-stage">'+score('3경기',24,9,44,false)+score('6경기',7,38,28,true)+'</div>';label=t<12?'3경기 · 우리 생존은 높았지만 진영 합계로 패배':'6경기 · 우리 포대는 전멸했지만 동맹과 합산해 승리';
 html+=`<div class="score-focus" style="left:${t<12?'4':'52'}%;opacity:${reduced?0:1}"></div>`;
}
if(index===3){const groups=[['trebuchet',24,32,'포대 생존','artillery'],['trebuchet',24,64,'','artillery'],['scout-sapper',44,45,'','scout'],['scout-spotter',44,75,'정찰 탈출','scout'],['infantry',72,34,'팀전 평가','team'],['captain',72,66,'','team']];for(const [kind,x,y,name,key] of groups)html+=unit(kind,x,y,name,focus&&focus!==key?.35:1,focus===key);label=focus==='artillery'?'총 발사량과 판별 포대 생존을 함께 확인':focus==='scout'?'자폭 0기가 다른 대진에서도 유지되는지 확인':focus==='team'?'자군 생존과 연합 승패를 따로 평가':'아래 관전 과제를 선택하면 관련 유닛을 강조합니다';}
return{html:html+`<svg class="effects" viewBox="0 0 1000 611" aria-hidden="true">${fx}</svg>`,label}}
root.Scene42={scene,layout};if(typeof module!=='undefined')module.exports=root.Scene42;
})(typeof window!=='undefined'?window:globalThis);
