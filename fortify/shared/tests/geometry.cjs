const assert=require('node:assert/strict');
const {unit,validate}=require('../scene-template.js');
for(const size of [[1743,1065],[1000,1000],[1920,1080]]){
 const layout={coordinateSpace:'percent',background:{width:size[0],height:size[1]}};
 const html=unit(layout,'captain',50,25,'<caption "quoted">');
 assert(html.includes(`data-source-x="${size[0]/2}"`));
 assert(html.includes(`data-source-y="${size[1]/4}"`));
 assert(html.includes('&lt;caption &quot;quoted&quot;&gt;'));
 assert(!html.includes('<caption'));
}
assert.throws(()=>validate({coordinateSpace:'pixels',background:{width:1,height:1}}));
assert.throws(()=>unit({coordinateSpace:'percent',background:{width:0,height:1}},'captain',1,2));
assert.throws(()=>unit({coordinateSpace:'percent',background:{width:1,height:1}},'../bad',1,2));
for(const n of [38,42]){
 const {layout,scene}=require(`../../series-${n}/scene.js`);
 assert.deepEqual([layout.background.width,layout.background.height],[1743,1065]);
 for(let i=0;i<4;i++)for(const t of [0,6,12,18,24])assert(!/NaN|undefined/.test(scene(i,t).html));
}
console.log('GEOMETRY_PASS: 3 aspect ratios, escaped labels, invalid inputs, 40 episode frames');
