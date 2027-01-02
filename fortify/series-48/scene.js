/* Conceptual animation, never replay coordinates or game-clock reconstruction. */
(function(root){'use strict';
const clamp=x=>Math.max(0,Math.min(1,x)),phase=(t,a,b)=>clamp((t-a)/(b-a)),ease=x=>x*x*(3-2*x),mix=(a,b,q)=>a+(b-a)*q;
function unit(kind,x,y,label='',opacity=1,focus=false){return `<div class="unit ${['trebuchet','wagon'].includes(kind)?'large':'regular'} ${focus?'focused':''}" data-kind="${kind}" style="left:${x}%;top:${y}%;opacity:${opacity}"><img width="1024" height="1024" src="assets/icon-${kind}.png" alt="${label||kind}">${label?`<span class="tag">${label}</span>`:''}</div>`}
function scene(index,time,focus='',reduced=false){const t=reduced?24:Math.max(0,Math.min(24,time));let html='',label='',fx='';
if(index===0){const q=ease(phase(t,1,9)),done=phase(t,10,15);
 for(let i=0;i<5;i++)html+=unit('trebuchet',22,18+i*15);
 html+=unit('scout-sapper',mix(30,43,q),mix(82,51,q));
 html+=unit('builder',10,50,'본진 방어')+unit('infantry',35,24,'후퇴 선택');
 html+=`<span class="map-callout" style="left:43%;top:72%">전선 중계 · 설명용 배치</span>`;
 if(t>=10)fx+=`<circle cx="490" cy="300" r="${reduced?28:10+done*30}" fill="none" stroke="#ffe391" stroke-width="4" opacity="${reduced?1:1-done*.7}"/>`;
 html+=`<div class="stat-card"><small>6판 집계 · 설명용 연출</small><strong>${t<10?'선택':'2승 4패'}</strong><p>${t<10?'빈 탄약 부대 · 후방 후퇴':'공식 48차 · −53점'}</p><b>3위 → 6위 · 당시 순위</b></div>`;
 label=t<10?'빈 탄약 부대 · 후방 후퇴':'2승 4패 · 생존 개선과 패배';
}
if(index===1){
 const q=ease(phase(t,2,12));
 for(let i=0;i<3;i++)html+=unit('trebuchet',mix(40,24,q),24+i*20);
 html+=unit('wagon',mix(40,24,q),84);
 html+=unit('builder',10,50,'본진');
 html+=`<span class="map-callout" style="left:42%;top:9%">빈 마차 · 후방 후퇴</span>`;
 html+=`<div class="stat-card"><small>6판 지원 합계 · 설명용 배치</small><strong>${Math.round(87*q)}회</strong><p>투석 탄약 +105발</p><b>본진 재충전 0회</b></div>`;
 label='본진 앞 정체 0틱 · 전장 전체 정체 해소를 뜻하지 않습니다';
}
if(index===2){
 const away=ease(phase(t,3,9)),back=ease(phase(t,12,18));
 const x=mix(mix(40,24,away),40,back),y=mix(mix(48,66,away),48,back);
 html+=unit('trebuchet',x,y,'회피 → 복귀',t>=20?.45:1);
 html+=unit('scout-spotter',24,25,'관측병');
 fx+=`<circle cx="400" cy="293" r="65" fill="#fa705633" stroke="#fa7056" stroke-width="3" stroke-dasharray="8 8"/>`;
 html+=`<span class="map-callout" style="left:45%;top:9%">위험 지점 · 설명용 표시</span>`;
 html+=`<div class="stat-card"><small>보고서 동선 해석 · 실제 좌표 아님</small><strong>${t<12?'회피':'되걸음'}</strong><p>2경기 · 459틱 사망</p><b>회피 해제 원인은 추정</b></div>`;
 label='2경기 동선 설명 · 위험값은 근사, 실제 회피 분기 직접 관측 아님';
}
if(index===3){const groups=[['trebuchet',24,32,'포대 생존','artillery'],['trebuchet',24,64,'','artillery'],['infantry',44,45,'','scout'],['infantry',44,75,'관측병 보호','scout'],['infantry',72,34,'팀전 평가','team'],['captain',72,66,'','team']];for(const [kind,x,y,name,key] of groups)html+=unit(kind,x,y,name,focus&&focus!==key?.35:1,focus===key);label=focus==='artillery'?'착탄까지 회피 유지와 사격 지속을 함께 확인':focus==='scout'?'정찰 생존과 유도 사격 지속을 함께 확인':focus==='team'?'자군 생존과 연합 승패를 따로 평가':'아래 관전 과제를 선택하면 관련 유닛을 강조합니다';}
return{html:html+`<svg class="effects" viewBox="0 0 1000 611" aria-hidden="true">${fx}</svg>`,label}}
root.Scene48={scene};if(typeof module!=='undefined')module.exports=root.Scene48;
})(typeof window!=='undefined'?window:globalThis);
