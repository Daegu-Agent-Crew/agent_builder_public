const $=id=>document.getElementById(id);
const source='https://github.com/Daegu-Agent-Crew/fortify-dojo/blob/015e19cc53f87d82a8c710a530e2bb0e6ca38016/analysis/ranked-series-38-aegis-v13-battery-2027-01-01.md';
const slides=[
{title:'포를 줄이고, 눈을 늘리다.',dek:'4기의 포보다, 끝까지 관측하는 1명이 더 필요했다.',side:'폭파와 관측을 분리한 선택',metrics:[['4 → 3','투석기'],['1 → 2','정찰병']],analysis:'37차 → 38차. 3 vs 3 팀전에서 폭파와 관측을 분리했습니다. 왼쪽 빨강 3성과 오른쪽 파랑 3성 사이, 강을 건너는 나무다리는 하나입니다. 보급마차 2기는 유지했습니다.',lines:['포를 줄이고, 눈을 늘렸습니다. 지난 경기의 투석기 네 기는 이번에 세 기가 됐습니다.','우리 한 팀과 동맹 두 팀이 적 세 팀을 상대합니다. 총 여섯 팀, 백오십 기입니다. 정찰병 두 명은 폭파와 관측을 나눠 맡습니다.','화면은 더 브로큰 포드의 실제 맵 구조 예시입니다. 빨강 세 성과 파랑 세 성 사이의 강은 나무다리 하나로 이어집니다. 팀명은 이번 경기의 참가 명단이 아닙니다.'],choices:[['왜 분리했나?','폭파 역할이 위험에 노출돼도 관측을 계속할 수 있도록 역할을 나눴습니다. 효과는 다음 장의 실전 기록으로 확인합니다.']]},
{title:'끝까지 살아남은 눈.',dek:'관측병 6판 생존 · 공식전 4승 2패 · Elo +5',side:'더 오래 보고, 더 자주 쐈다',metrics:[['6 / 6','전담 관측병 생존'],['42발','전담 관측병 유도']],analysis:'전체 포격 109발, 그중 관측 유도 63발. 전담 관측병이 유도한 42발은 그 일부입니다. 네 번째 경기에서 44발을 발사했습니다.',lines:['전담 관측병은 여섯 경기 모두 살아남아 마흔두 발을 유도했습니다.','전체 포격은 총 109발입니다. 공식 경기에서는 네 번 이기고 두 번 졌고, 점수는 다섯 점 올랐습니다.','다만 대진이 달라졌으므로, 증가분 모두를 전술 변경의 효과로 볼 수는 없습니다.'],choices:[['숫자의 범위','42발은 전담 관측병의 기여, 63발은 전체 관측 유도 사격, 109발은 전체 포격입니다. 움직이는 탄환 수와 실제 발사 수는 대응하지 않습니다.']]},
{title:'이겼다. 본진은 내줬다.',dek:'마지막 경기 · 폭파병 사망 → 도하 → 본진 상실',side:'승리와 방어 성공은 다르다',metrics:[['35 : 25','3팀 합산 생존 · 승리'],['540틱','본진 상실']],analysis:'99틱 폭파병 사망으로 다리가 남았습니다. 502~514틱 적 보병 12기가 유일한 다리를 건너고 540틱 본진이 함락됐습니다. 그래도 600틱 종료 시 우리 진영 3팀 합산 생존 수는 35 : 25로 앞섰습니다.',lines:['마지막 경기는 이겼지만, 본진은 지키지 못했습니다.','구십구 틱에 폭파병이 쓰러져 다리가 남았습니다. 보병 열두 기가 강을 건넜고, 오백사십 틱에는 본진을 빼앗겼습니다.','육백 틱 종료 시 세 팀 합산 생존 수는 삼십오 대 이십오였습니다. 본진을 잃었어도 우리 진영이 이겼습니다.'],choices:[['다리의 규칙','나무다리가 폭약통으로 폭파되면 물 타일이 되어 보병·기병은 건널 수 없습니다. 빌더가 남아 있으면 재건할 수도 있습니다.'],['99틱','폭파병 사망. 폭약통을 설치하지 못해 다리가 남았습니다.'],['502~514틱','보병 12기 도하. 화면 이동은 실제 동선이 아닌 사건 순서 설명입니다.'],['540틱','우리 본진 피점령. 승패는 600틱 종료 시 각 진영 3팀 합산 생존 수로 갈렸습니다.']]},
{title:'다음 승부는, 빈틈을 줄이는 일.',dek:'더 많은 포보다 움직이는 포. 우리 생존을 넘어 팀의 승리로.',side:'어디부터 고칠까요?',metrics:[['공동 19위','15:59 경기 직후'],['1,662','Elo · 실시간 아님']],analysis:'관측의 지속성을 얻었지만 동맹 오사 4기, 일부 포의 무발사, 본진 공백이 남았습니다. 아군 1기 오사는 우리 진영 합산 생존 수 1기 손실입니다. 다리를 끊어도 적 빌더가 재건할 가능성을 살펴야 합니다.',lines:['다음 질문은 분명합니다. 관측을 유지하면서 포의 정체와 본진 공백을 줄일 수 있을까요?','다리가 폭약통으로 파괴되면 물 타일이 되어 보병과 기병은 건널 수 없습니다. 하지만 빌더가 남으면 다시 지을 수도 있습니다. 동맹 한 기를 오사하면 우리 진영의 생존 수가 하나 줄어듭니다.','공동 십구 위는 경기 직후 기록입니다. 배경은 실제 경기 캡처이고, 병력 아이콘과 화살표 움직임은 전술 설명용 재구성입니다.'],choices:[['포의 정체 해소','5번째 경기의 투석기 한 기는 발사 0회. 포의 숫자만큼 실제 화력이 나오는지 확인해야 합니다.'],['본진 공백 보완','6번째 경기에서 도하 뒤 540틱 본진 상실. 공격과 본진 수비의 균형이 다음 관전 포인트입니다.'],['동맹 오사','이번 6판에서 동맹 4기가 포격으로 사망했습니다. 우리 진영 합산 생존 수에서도 4기가 사라진 것입니다. 오사 방지 기능의 존재와 실전 무피해는 다릅니다.']]}
];
const tracks=window.NARRATION.tracks;
let current=0,t=0,duration=tracks[0].duration,playing=false,muted=false,last=0,audioReady=false,audioFailed=false,playRequest=0;const narrator=$('narrator');narrator.muted=false;
function clockTime(s){return `${String(Math.floor(s/60)).padStart(2,'0')}:${(s%60).toFixed(1).padStart(4,'0')}`}
function captionAt(time){const cues=tracks[current].cues;return [...cues].reverse().find(c=>time>=c.start&&time<c.end)?.text||(!playing&&time<cues[0].start?cues[0].text:'')}
let focus='',lastRendered='';
const motionPreference=matchMedia('(prefers-reduced-motion: reduce)');
function render(){
 const reduced=motionPreference.matches, key=[current,Math.round(t*30),duration,focus,reduced].join(':');
 if(key===lastRendered)return;lastRendered=key;
 const scene=Scene38.scene(current,t/duration*24,focus,reduced);
 BriefingScene.mount($('scene'),$('sceneLegend'),scene,Scene38.layout);$('sceneLabel').innerHTML=scene.label;
 $('seek').max=duration;$('seek').value=t;$('clock').textContent=`${clockTime(t)} / ${clockTime(duration)}`;
 $('subtitle').textContent=captionAt(t);
}
motionPreference.addEventListener?.('change',()=>{lastRendered='';render()});
function setSlide(n,resume=false){n=Math.max(0,Math.min(3,n));playRequest++;narrator.pause();current=n;t=0;duration=tracks[n].duration;audioFailed=false;focus='';lastRendered='';playing=false;audioReady=false;narrator.src=tracks[n].src;narrator.load();const s=slides[n];$('title').textContent=s.title;$('dek').textContent=s.dek;$('chapterNo').textContent=`0${n+1} / 04`;$('sideTitle').textContent=s.side;$('analysis').textContent=s.analysis;$('metrics').innerHTML=s.metrics.map(([a,b])=>`<div class="metric"><strong>${a}</strong><span>${b}</span></div>`).join('');$('choices').innerHTML='';s.choices.forEach(([a,b],i)=>{const btn=document.createElement('button');btn.textContent=a;if(n===3)btn.setAttribute('aria-pressed','false');btn.onclick=()=>{$('note').textContent=b;if(n===3){focus=['artillery','home','friendly'][i];$('choices').querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',String(x===btn)));render();if(!playing&&!motionPreference.matches)$('scene').querySelectorAll('.focused img').forEach(img=>img.animate?.([{transform:'translateY(0)'},{transform:'translateY(-3px)'},{transform:'translateY(0)'}],{duration:360,easing:'ease-out'}));}if(n===2&&i>0)seek([4.5,12,18][i-1]/24*duration);};$('choices').append(btn)});$('note').textContent='선택 항목을 누르면 해설을 더 볼 수 있습니다.';$('source').href=source;$('prev').disabled=n===0;$('next').disabled=n===3;document.querySelectorAll('[data-slide]').forEach(b=>{b.classList.toggle('active',Number(b.dataset.slide)===n);b.setAttribute('aria-current',Number(b.dataset.slide)===n?'step':'false')});$('audioStatus').textContent='';render();syncPlay();if(resume)start();}
function syncPlay(){$('play').textContent=playing?'❚❚ 일시정지':t>=duration?'↻ 다시 재생':'▶ 중계 시작'}
function start(){
 if(t>=duration)t=0;playing=true;last=performance.now();lastRendered='';
 const request=++playRequest;narrator.muted=muted;
 if(audioReady)narrator.currentTime=t;
 if(!audioFailed)narrator.play().catch(()=>{if(request!==playRequest)return;$('audioStatus').textContent='음성을 시작하려면 재생 버튼을 다시 눌러 주세요.';pause()});
 syncPlay();render();
}
function pause(){playRequest++;playing=false;narrator.pause();syncPlay()}
function seek(v){t=Math.max(0,Math.min(duration,Number(v)));if(audioReady)narrator.currentTime=t;render();syncPlay()}
narrator.onloadedmetadata=()=>{if(Number.isFinite(narrator.duration)&&narrator.duration>0){duration=narrator.duration;audioReady=true;t=Math.min(t,duration);narrator.currentTime=t;lastRendered='';render()}};
narrator.onerror=()=>{$('audioStatus').textContent='음성 파일을 불러오지 못했습니다. 자막으로 계속 볼 수 있습니다.';audioReady=false;audioFailed=true};
let captionsVisible=true;
$('captions').onclick=()=>{captionsVisible=!captionsVisible;$('subtitle').hidden=!captionsVisible;$('captions').textContent=captionsVisible?'자막 켜짐':'자막 꺼짐';$('captions').setAttribute('aria-pressed',String(captionsVisible))};
$('play').onclick=()=>playing?pause():start();$('prev').onclick=()=>setSlide(current-1,playing);$('next').onclick=()=>setSlide(current+1,playing);$('seek').oninput=e=>seek(e.target.value);$('mute').onclick=()=>{muted=!muted;narrator.muted=muted;$('mute').textContent=muted?'음성 꺼짐':'음성 켜짐';$('mute').setAttribute('aria-pressed',String(muted))};document.querySelectorAll('[data-slide]').forEach(b=>b.onclick=()=>setSlide(+b.dataset.slide,playing));
function proof(kind){pause();$('proofTitle').textContent=`실제 ${kind==='result'?'결과':'순위'} 화면 · 2027-01-01 15:59 경기 직후`;$('proofImage').src=`assets/s38-${kind==='result'?'result':'leaderboard'}.png`;$('proof').showModal()};$('result').onclick=()=>proof('result');$('rank').onclick=()=>proof('rank');$('closeProof').onclick=()=>$('proof').close();$('proof').onclick=e=>{if(e.target===$('proof'))$('proof').close()};
document.onkeydown=e=>{if($('proof').open||['INPUT','BUTTON','A'].includes(document.activeElement.tagName))return;if(e.key==='ArrowRight')setSlide(current+1,playing);if(e.key==='ArrowLeft')setSlide(current-1,playing);if(e.code==='Space'){e.preventDefault();playing?pause():start()}};
function frame(now){if(playing){
 if(audioFailed)t=Math.min(duration,t+(now-last)/1000);
 else if(audioReady)t=Math.min(duration,narrator.currentTime);
 render();
 if(narrator.ended||(audioFailed&&t>=duration)){t=duration;pause();render();if($('auto').checked&&current<3)setSlide(current+1,true)}
 }last=now;requestAnimationFrame(frame)}setSlide(0);requestAnimationFrame(frame);
