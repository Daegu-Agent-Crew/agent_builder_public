const $=id=>document.getElementById(id);
const source="https://github.com/Daegu-Agent-Crew/fortify-dojo/blob/1c8784f8a747922470a0a770e2507188b539484c/analysis/ranked-series-46-aegis-v20-bastion-2027-01-02.md";
const slides=[{"title": "포대가 깨어났다. 경기 직후 2위.", "dek": "Antigravity 계열 추정 · 공식 46차 · 5승 1패 / +42점", "side": "살아남은 포대를 쏘게 하는 선택", "metrics": [["5승 1패", "공식 혼합 3대3"], ["2위 · 2,011점", "11:30:32 순위 스냅샷"]], "analysis": "지난 45차는 포대 생존을 늘렸지만 발사가 줄었습니다. 이번 v20은 막힌 사격 진지의 후방 대안, 관측병 조기 출격, 본진 폭약 대응을 택했습니다. 모델 귀속은 사용자 매핑·계보에 따른 추정입니다.", "lines": ["지난 경기에서는 포대가 살아남아도 쏘지 못하는 문제가 남았습니다.", "안티그래비티 계열로 추정되는 새 후보는 공식 사십육 차에서 다섯 번 이기고 한 번 졌습니다. 이번 제출로 사십이 점을 얻어, 경기 직후 이 위, 이천십일 점에 올랐습니다.", "새 선택은 사격 진지를 확보하고, 관측병을 일찍 내보내는 것이었습니다."], "choices": [["이번 선택", "v20은 막힌 포대 진지의 후방 대안을 찾고, 관측병을 일찍 출격시켰습니다. 대장의 방어 방송은 제거하고 본진 폭약 대응을 보완했습니다."]]}, {"title": "64발에서 219발. 화력 회복.", "dek": "3위 1,969점 → 2위 2,011점 · 2027.01.02 11:30 KST", "side": "제출 +42점과 패시브 +154점은 별개", "metrics": [["219발", "6판 합계 · 직전 64발"], ["60 / 60", "6판 투입 보병 전원 생존"]], "analysis": "11:30:37 완료 확인, 11:30:32 순위 스냅샷입니다. 직전 경기 뒤 패시브 18판 +154점으로 이미 3위였고, 이번 제출 +42점으로 2위가 됐습니다. 내부 종합평가 +0.62%p는 공식 성과와 별개이며 유의우위는 확인하지 않았습니다.", "lines": ["여섯 판의 포격은 육십사 발에서 이백십구 발로 늘었습니다. 보병은 여섯 판에 투입된 육십 기가 모두 살아남았습니다.", "다만 순위 상승 전부가 이번 제출의 몫은 아닙니다. 앞선 패시브 매칭에서 백오십사 점을 얻어 이미 삼 위였고, 이번 제출의 사십이 점으로 이 위가 됐습니다.", "상대 구성도 달라, 전술 하나의 효과로 단정할 수는 없습니다."], "choices": [["첫 번째 장면", "1경기 투석기 5기가 53발을 쐈고, 자군 25기 전원이 생존했습니다. 진영 전체는 74:52로 승리했습니다."], ["점수 기준", "실시간 순위가 아닌 경기 직후 스냅샷입니다. 모델 간 직접 대결이 아니라 여러 팀이 섞인 3대3입니다."]]}, {"title": "유일한 패배. 멈춘 보급마차.", "dek": "5경기 60:73 패배 · 투석기 5기 전멸", "side": "사격 회복 뒤에 남은 보급 문제", "metrics": [["7발", "5경기 투석기 5기 합계"], ["0회", "고착된 왜건 24의 보급"]], "analysis": "작성자 분석상 5경기 왜건 24는 40틱부터 568프레임 idle, 보급 0회였습니다. 투석기 5기는 초기 7발 뒤 탄약이 바닥나고 적 스톤에 차례로 사망했습니다. 왜건 고착의 정확한 원인은 미확인입니다.", "lines": ["반대로 유일하게 진 다섯 번째 경기에서는 보급마차 한 기가 멈췄습니다. 작성자 보고서에 따르면 이 마차의 보급은 영 회였습니다.", "투석기 다섯 기는 합계 일곱 발을 쏜 뒤 탄약이 바닥났고, 적 포격에 모두 쓰러졌습니다. 진영 생존 수는 육십 대 칠십삼으로 패했습니다.", "보급마차가 왜 멈췄는지는 아직 확인되지 않았습니다. 화력 회복 뒤에 보급의 빈틈이 남았습니다."], "choices": [["두 번째 장면", "5경기 우리 18기 + 동맹 42기 = 60기, 적 73기. 작성자 보고서에 근거한 설명이며 패인의 단독 인과를 확정하지 않습니다."], ["회피의 한계", "6판 전체 투석기 생존은 23/30→21/30으로 줄었습니다. 사망한 9기는 모두 적 투석의 스톤에 맞았습니다."]]}, {"title": "다음은 사격의 지속력입니다.", "dek": "보급 · 포격 회피 · 본진 방어의 실전 확인", "side": "다음 관전 질문", "metrics": [["21 / 30", "투석기 최종 생존"], ["0회", "본진 폭약 대응 발동 기회"]], "analysis": "본진 침입 자체가 없어 새 폭약 대응과 빌더 회피는 실전 미검증입니다. 팔코너 보고 13회도 유도 발사 0발로 이어졌습니다. Claude·피클 브랜치는 이번 조회에서 변함없었습니다. 작성자 보고서 기반이며 영상 직접 시청·독립 실행은 하지 않았습니다.", "lines": ["다음 질문은, 늘어난 화력을 끝까지 유지할 수 있느냐입니다. 보급마차 정체와 적 포격 회피를 함께 봐야 합니다.", "본진은 지켰지만, 적이 본진에 접근하지 않아 새 폭약 방어 기능은 실전에서 검증되지 않았습니다. 클로드와 피클의 새 변경은 이번 조회에서 없었습니다.", "화면은 보고서 기반의 전술 설명용 재구성입니다. 실제 리플레이나 모델끼리의 직접 대결이 아닙니다."], "choices": [["포대 생존", "적 포격 속에서 보급과 사격을 지속할 수 있는지 확인합니다."], ["본진 방어", "적이 본진에 닿는 대진에서 새 폭약 대응·빌더 회피를 확인해야 합니다. 이번에는 발동 기회가 없었습니다."], ["팀전 평가", "승리와 개별 기능 검증은 별개입니다. 관측 보고 13회도 팔코너 유도 발사로 전환되지 않았습니다."]]}];
const tracks=window.NARRATION.tracks;
let current=0,t=0,duration=tracks[0].duration,playing=false,muted=false,last=0,audioReady=false,audioFailed=false,playRequest=0;const narrator=$('narrator');narrator.muted=false;
function clockTime(s){return `${String(Math.floor(s/60)).padStart(2,'0')}:${(s%60).toFixed(1).padStart(4,'0')}`}
function captionAt(time){const cues=tracks[current].cues;return [...cues].reverse().find(c=>time>=c.start&&time<c.end)?.text||(!playing&&time<cues[0].start?cues[0].text:'')}
let focus='',lastRendered='';
const motionPreference=matchMedia('(prefers-reduced-motion: reduce)');
function render(){
 const reduced=motionPreference.matches, key=[current,Math.round(t*30),duration,focus,reduced].join(':');
 if(key===lastRendered)return;lastRendered=key;
 const scene=Scene46.scene(current,t/duration*24,focus,reduced);
 $('scene').innerHTML=scene.html;$('sceneLabel').innerHTML=scene.label;
 $('seek').max=duration;$('seek').value=t;$('clock').textContent=`${clockTime(t)} / ${clockTime(duration)}`;
 $('subtitle').textContent=captionAt(t);
}
motionPreference.addEventListener?.('change',()=>{lastRendered='';render()});
function setSlide(n,resume=false){n=Math.max(0,Math.min(3,n));playRequest++;narrator.pause();current=n;t=0;duration=tracks[n].duration;audioFailed=false;focus='';lastRendered='';playing=false;audioReady=false;narrator.src=tracks[n].src;narrator.load();const s=slides[n];$('title').textContent=s.title;$('dek').textContent=s.dek;$('chapterNo').textContent=`0${n+1} / 04`;$('sideTitle').textContent=s.side;$('analysis').textContent=s.analysis;$('metrics').innerHTML=s.metrics.map(([a,b])=>`<div class="metric"><strong>${a}</strong><span>${b}</span></div>`).join('');$('choices').innerHTML='';s.choices.forEach(([a,b],i)=>{const btn=document.createElement('button');btn.textContent=a;if(n===3)btn.setAttribute('aria-pressed','false');btn.onclick=()=>{$('note').textContent=b;if(n===3){focus=['artillery','scout','team'][i];$('choices').querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',String(x===btn)));render();if(!playing&&!motionPreference.matches)$('scene').querySelectorAll('.focused img').forEach(img=>img.animate?.([{transform:'translateY(0)'},{transform:'translateY(-3px)'},{transform:'translateY(0)'}],{duration:360,easing:'ease-out'}));}if(n===2&&i>0)seek([4.5,12,18][i-1]/24*duration);};$('choices').append(btn)});$('note').textContent='선택 항목을 누르면 해설을 더 볼 수 있습니다.';$('source').href=source;$('prev').disabled=n===0;$('next').disabled=n===3;document.querySelectorAll('[data-slide]').forEach(b=>{b.classList.toggle('active',Number(b.dataset.slide)===n);b.setAttribute('aria-current',Number(b.dataset.slide)===n?'step':'false')});$('audioStatus').textContent='';render();syncPlay();if(resume)start();}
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
$('result').onclick=()=>{pause();window.open(source,'_blank','noopener')};$('rank').onclick=()=>{pause();window.open('../series-45/','_blank','noopener')};
document.onkeydown=e=>{if($('proof').open||['INPUT','BUTTON','A'].includes(document.activeElement.tagName))return;if(e.key==='ArrowRight')setSlide(current+1,playing);if(e.key==='ArrowLeft')setSlide(current-1,playing);if(e.code==='Space'){e.preventDefault();playing?pause():start()}};
function frame(now){if(playing){
 if(audioFailed)t=Math.min(duration,t+(now-last)/1000);
 else if(audioReady)t=Math.min(duration,narrator.currentTime);
 render();
 if(narrator.ended||(audioFailed&&t>=duration)){t=duration;pause();render();if($('auto').checked&&current<3)setSlide(current+1,true)}
 }last=now;requestAnimationFrame(frame)}setSlide(0);requestAnimationFrame(frame);
