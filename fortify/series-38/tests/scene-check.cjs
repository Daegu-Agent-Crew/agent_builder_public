const assert=require('node:assert/strict');const {scene,unit}=require('../scene.js');
for(let i=0;i<4;i++)for(const t of [0,4,6,12,19,24]){const a=scene(i,t);assert.deepEqual(a,scene(i,t));assert(!/NaN|undefined/.test(a.html));}
assert(unit('wagon',1,1).includes('large'));assert(unit('infantry',1,1).includes('regular'));
assert(scene(0,24).html.includes('관측 담당'));assert(scene(0,6).html.includes('fx-ring blue'));assert(scene(1,6).html.includes('projectile'));assert(scene(1,24).label.includes('109'));
assert(scene(2,24).label.includes('경기 승리'));assert(scene(2,24).label.includes('본진 방어'));assert(scene(2,12).html.includes('enemy'));
assert(scene(3,10,'home').html.includes('opacity:0.35'));assert(scene(3,10,'home').html.includes('focused'));
for(let i=0;i<4;i++){assert.deepEqual(scene(i,0,'',true),scene(i,24,'',true));assert(!/fx-ring|class="projectile"|class="dust"/.test(scene(i,12,'',true).html));}
const enemyX=t=>Number(scene(2,t).html.match(/enemy[^>]+left:([\d.]+)%/)[1]);assert(enemyX(0)>enemyX(24));
const fs=require('node:fs'),vm=require('node:vm');const bad={module:{exports:{}},BriefingScene:require('../../shared/scene-template.js')};vm.runInNewContext(fs.readFileSync(require.resolve('../scene.js'),'utf8').replace('reduced?24:','false?24:'),bad);assert.notDeepEqual(bad.module.exports.scene(0,0,'',true),bad.module.exports.scene(0,24,'',true),'negative control must expose reduced-motion regression');
console.log('SCENE_CHECK_PASS');
