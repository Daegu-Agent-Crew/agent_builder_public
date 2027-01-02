/* Conceptual animation, never replay coordinates or game-clock reconstruction. */
(function(root){'use strict';
const clamp=x=>Math.max(0,Math.min(1,x)),phase=(t,a,b)=>clamp((t-a)/(b-a)),ease=x=>x*x*(3-2*x),mix=(a,b,q)=>a+(b-a)*q;
function unit(kind,x,y,label='',opacity=1,focus=false){return `<div class="unit ${['trebuchet','wagon'].includes(kind)?'large':'regular'} ${focus?'focused':''}" data-kind="${kind}" style="left:${x}%;top:${y}%;opacity:${opacity}"><img width="1024" height="1024" src="assets/icon-${kind}.png" alt="${label||kind}">${label?`<span class="tag">${label}</span>`:''}</div>`}
function scene(index,time,focus='',reduced=false){const t=reduced?24:Math.max(0,Math.min(24,time));let html='',label='',fx='';
if(index===0){const q=ease(phase(t,1,9)),done=phase(t,10,15);
 for(let i=0;i<5;i++)html+=unit('trebuchet',22,18+i*15);
 html+=unit('scout-sapper',mix(30,43,q),mix(82,51,q));
 html+=unit('builder',10,50,'본진 방어')+unit('infantry',35,24,'회피 유지');
 html+=`<span class="map-callout" style="left:43%;top:72%">전선 중계 · 설명용 배치</span>`;
 if(t>=10)fx+=`<circle cx="490" cy="300" r="${reduced?28:10+done*30}" fill="none" stroke="#ffe391" stroke-width="4" opacity="${reduced?1:1-done*.7}"/>`;
 html+=`<div class="stat-card"><small>6판 집계 · 설명용 연출</small><strong>${t<10?'선택':'4승 2패'}</strong><p>${t<10?'착탄까지 · 안전거리 유지':'공식 49차 · +5점'}</p><b>8위 → 8위 · 당시 순위</b></div>`;
 label=t<10?'착탄까지 · 안전거리 유지':'4승 2패 · 회피 개선과 작은 반등';
}
if(index===1){
 const q=ease(phase(t,2,10));
 html+=unit('trebuchet',mix(42,24,q),56,'회피 후 유지');
 html+=unit('scout-spotter',mix(42,24,q),25,'관측 계속');
 fx+=`<circle cx="420" cy="342" r="60" fill="#fa705633" stroke="#fa7056" stroke-width="3" stroke-dasharray="8 8"/>`;
 html+=`<span class="map-callout" style="left:44%;top:8%">착탄 전 · 복귀 보류</span>`;
 html+=`<div class="stat-card"><small>6판 집계 · 설명용 배치</small><strong>13 → 1</strong><p>적 포격 사망 (기)</p><b>정찰 10/12 생존</b></div>`;
 label='2경기 관측 유지 설명 · 실제 좌표·착탄 시각 재현 아님';
}
if(index===2){
 const q=ease(phase(t,2,12));
 for(let i=0;i<3;i++)html+=unit('trebuchet',24,22+i*23,`${[1,0,0][i]}발`);
 for(let i=0;i<2;i++)html+=unit('trebuchet',44,33+i*31);
 html+=`<span class="map-callout" style="left:37%;top:8%">숲 쪽 사격 자리 정체</span>`;
 html+=`<div class="stat-card"><small>6경기 · 설명용 배치</small><strong>${Math.round(21*q)}발</strong><p>나머지 투석 2기</p><b>진영 70:47 승리</b></div>`;
 label='투석 5기 생존 · 3기 합계 1발, 나머지 2기 21발';
}
if(index===3){const groups=[['trebuchet',24,32,'포대 생존','artillery'],['trebuchet',24,64,'','artillery'],['trebuchet',44,45,'','scout'],['trebuchet',44,75,'사격 자리','scout'],['infantry',72,34,'팀전 평가','team'],['captain',72,66,'','team']];for(const [kind,x,y,name,key] of groups)html+=unit(kind,x,y,name,focus&&focus!==key?.35:1,focus===key);label=focus==='artillery'?'착탄까지 회피 유지와 사격 지속을 함께 확인':focus==='scout'?'숲에 막힌 포대의 대체 사격 위치를 확인':focus==='team'?'자군 생존과 연합 승패를 따로 평가':'아래 관전 과제를 선택하면 관련 유닛을 강조합니다';}
return{html:html+`<svg class="effects" viewBox="0 0 1000 611" aria-hidden="true">${fx}</svg>`,label}}
root.Scene49={scene};if(typeof module!=='undefined')module.exports=root.Scene49;
})(typeof window!=='undefined'?window:globalThis);
