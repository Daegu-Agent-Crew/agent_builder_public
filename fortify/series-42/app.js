const $=id=>document.getElementById(id);
const source="https://github.com/Daegu-Agent-Crew/fortify-dojo/blob/60e03e384afc43c814877cec863745be3dadec0e/analysis/ranked-series-42-aegis-v16-rampart-2027-01-01.md";
const slides=[{"title": "다섯 번 이겼다. 완성은 아니다.", "dek": "Antigravity 계열 추정 · 공식 42차 · 5승 1패 / +66점", "side": "같은 병력, 다른 방패벽", "metrics": [["10 + 5", "보병 + 투석기 · 편성 유지"], ["두 줄", "보병 대형 재배치"]], "analysis": "41차의 진격 지연을 유지하면서 보병을 두 줄로 재배치했습니다. 각 줄 안에서는 붙고, 두 줄 사이는 벌려 방어 연계와 포격 분산을 함께 노렸습니다.", "lines": ["지난 경기에서는 진격을 늦추고 포대를 지켜 반등했습니다.", "이번에는 병력 수를 유지한 채 보병을 두 줄 방패벽으로 재배치했습니다.", "안티그래비티 계열로 추정되는 후보는 공식 사십이 차에서 다섯 번 이겼습니다. 하지만 승리만으로 전술의 완성을 말할 수는 없습니다."], "choices": [["무엇이 달라졌나?", "보병 10기·투석기 5기는 그대로입니다. 보병은 각 줄 안에서 1타일 간격, 두 줄 사이는 3타일 간격으로 배치하도록 바꿨습니다. 화면은 개념 설명이며 실제 좌표가 아닙니다."]]}, {"title": "화력은 늘고, 순위는 올랐다.", "dek": "34위 → 20위 · 1,604 → 1,670점 · 경기 직후 기록", "side": "성과와 비용을 함께 보기", "metrics": [["155발", "총 포격 · 이전 119발"], ["19 / 30", "투석기 생존 · 이전 25/30"]], "analysis": "공식전 +66점과 이전 패시브 매칭 +28점은 별개입니다. 정찰병 자폭은 2→0기, 본진은 6판 모두 지켰습니다. 반면 투석기 생존은 줄었고 대진도 달라 단독 인과는 확정할 수 없습니다.", "lines": ["공식전에서 육십육 점을 얻었습니다. 경기 직후 순위는 열네 계단 올라, 스무 번째 자리에 도달했습니다.", "포격은 백십구 발에서 백오십오 발로 늘었고, 정찰병 자폭은 없었습니다.", "하지만 투석기 생존은 서른 기 중 스물다섯 기에서 열아홉 기로 줄었습니다. 상대 구성도 달라졌으므로, 성과 전부를 대형 변경의 효과로 볼 수는 없습니다."], "choices": [["점수의 범위", "이번 6판은 +66점입니다. 직전 41차 이후 다른 팀 경기로 얻은 +28점은 포함하지 않습니다. 순위는 2027-01-01 21:29 KST 스냅샷입니다."], ["포격의 범위", "155발은 6판 총합입니다. 화면의 투사체는 설명용으로 실제 발사 횟수·궤적과 대응하지 않습니다."]]}, {"title": "살아도 패하고, 무너져도 이겼다.", "dek": "3경기와 6경기 · 우리 생존과 진영 승리는 다르다", "side": "세 팀의 합계가 승부를 가른다", "metrics": [["33 : 44", "3경기 · 패배"], ["45 : 28", "6경기 · 승리"]], "analysis": "3경기는 우리 24기 + 동맹 9기 = 33기로 패배했습니다. 6경기는 우리 보병 10기·투석기 5기를 전부 잃었지만, 우리 7기 + 동맹 38기 = 45기로 승리했습니다.", "lines": ["세 번째 경기에서는 우리 병력 스물네 기가 살아남았습니다. 그러나 동맹은 아홉 기만 남아, 진영 합계 삼십삼 대 사십사로 졌습니다.", "마지막 경기에서는 보병 열 기와 투석기 다섯 기가 모두 전멸했습니다.", "그래도 우리 일곱 기에 동맹 서른여덟 기가 더해져, 사십오 대 이십팔로 이겼습니다. 다섯 번의 승리 안에도 큰 빈틈이 남았습니다."], "choices": [["3경기 보기", "우리 24 + 동맹 두 팀 7·2 = 33. 상대 세 팀 16·8·20 = 44. 우리 생존만으로 승리를 설명할 수 없습니다."], ["6경기 보기", "우리 7 + 동맹 두 팀 17·21 = 45. 상대 세 팀 11·7·10 = 28. 우리 보병·투석기 전멸을 승리 뒤에 숨기면 안 됩니다."]]}, {"title": "다음은, 동맹 없이도 버티는가.", "dek": "정찰 탈출 · 포대 생존 · 팀전 평가", "side": "다음 경기에서 확인할 세 가지", "metrics": [["0기", "이번 정찰병 자폭"], ["6 / 6", "우리 본진 방어"]], "analysis": "정찰 탈출은 이번 6판에서 개선됐지만 다른 대진에서도 재현되는지 확인해야 합니다. 큰 패배를 작게 보는 평가기의 한계와 포대 생존을 다음 검증 과제로 남깁니다.", "lines": ["이번에는 정찰병 자폭이 없었고, 본진도 여섯 판 모두 지켰습니다.", "다음 질문은, 동맹이 버텨 주지 않는 경기에서도 우리 보병과 포대를 지킬 수 있는가입니다.", "움직이는 장면은 전술 설명용 재구성입니다. 실제 경기 보고서에서 결과와 한계를 함께 확인해 주세요."], "choices": [["포대 생존", "마지막 판의 투석기 5기 전멸을 줄일 수 있을까요? 총 포격뿐 아니라 판별 생존과 무발사도 함께 봅니다."], ["정찰 탈출", "이번 6판의 자폭 0기는 긍정적 관측입니다. 다른 지형·대진에서도 점화 후 안전 이탈이 유지되는지 확인합니다."], ["팀전 평가", "자군 생존과 연합 승패를 분리합니다. 평가기가 큰 패배를 작게 보는지, 새로운 경기에서도 확인해야 합니다."]]}];
const tracks=window.NARRATION.tracks;
let current=0,t=0,duration=tracks[0].duration,playing=false,muted=false,last=0,audioReady=false,audioFailed=false,playRequest=0;const narrator=$('narrator');narrator.muted=false;
function clockTime(s){return `${String(Math.floor(s/60)).padStart(2,'0')}:${(s%60).toFixed(1).padStart(4,'0')}`}
function captionAt(time){const cues=tracks[current].cues;return [...cues].reverse().find(c=>time>=c.start&&time<c.end)?.text||(!playing&&time<cues[0].start?cues[0].text:'')}
let focus='',lastRendered='';
const motionPreference=matchMedia('(prefers-reduced-motion: reduce)');
function render(){
 const reduced=motionPreference.matches, key=[current,Math.round(t*30),duration,focus,reduced].join(':');
 if(key===lastRendered)return;lastRendered=key;
 const scene=Scene42.scene(current,t/duration*24,focus,reduced);
 BriefingScene.mount($('scene'),$('sceneLegend'),scene,Scene42.layout);$('sceneLabel').innerHTML=scene.label;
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
$('result').onclick=()=>{pause();window.open(source,'_blank','noopener')};$('rank').onclick=()=>{pause();window.open('../series-38/','_blank','noopener')};
document.onkeydown=e=>{if($('proof').open||['INPUT','BUTTON','A'].includes(document.activeElement.tagName))return;if(e.key==='ArrowRight')setSlide(current+1,playing);if(e.key==='ArrowLeft')setSlide(current-1,playing);if(e.code==='Space'){e.preventDefault();playing?pause():start()}};
function frame(now){if(playing){
 if(audioFailed)t=Math.min(duration,t+(now-last)/1000);
 else if(audioReady)t=Math.min(duration,narrator.currentTime);
 render();
 if(narrator.ended||(audioFailed&&t>=duration)){t=duration;pause();render();if($('auto').checked&&current<3)setSlide(current+1,true)}
 }last=now;requestAnimationFrame(frame)}setSlide(0);requestAnimationFrame(frame);
