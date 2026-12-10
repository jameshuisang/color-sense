import test from 'node:test';
import assert from 'node:assert/strict';
import {auditKeying,keyedSet,yellowness,LIGHT_POLE} from '../../skills/color-expert/tools/keying.mjs';
import {convert} from '../../skills/color-expert/tools/spaces.mjs';

// Independent expectations: hues are built here from OKLCH, never from the tool's own targets.
const hex=(L,C,h)=>{const r=convert({from:'oklch',to:'srgb',coords:[L,C,h]});assert.ok(r.gamut.srgb,`fixture out of gamut ${L} ${C} ${h}`);return '#'+r.coords.map(v=>Math.round(Math.min(1,Math.max(0,v))*255).toString(16).padStart(2,'0')).join('');};
const verdict=(out,name)=>out.results.find(r=>r.name===name).verdict;

test('light pole is green-yellow and its opposite is the dark pole',()=>{
 assert.equal(LIGHT_POLE,110);
 assert.ok(Math.abs(yellowness(110)-1)<1e-12);
 assert.ok(Math.abs(yellowness(290)+1)<1e-12);
 assert.ok(yellowness(95)>yellowness(40)&&yellowness(40)>yellowness(265));
});

test('a blue key accepts a lighter orange of equal chroma and names each way of falling off the ring',()=>{
 const key={L:.5,C:.08,h:260};
 const onRing=h=>key.L+key.C*(Math.cos((h-110)*Math.PI/180)-Math.cos((key.h-110)*Math.PI/180));
 const out=auditKeying({key:'blue',colors:[
  {name:'blue',hex:hex(key.L,key.C,key.h)},
  {name:'orange',hex:hex(onRing(50),.08,50)},
  {name:'thin orange',hex:hex(onRing(50)+.12,.08,50)},
  {name:'thick orange',hex:hex(onRing(50)-.12,.08,50)},
  {name:'crude red',hex:hex(onRing(25),.15,25)},
  {name:'grey green',hex:hex(onRing(150),.04,150)},
  {name:'navy',hex:hex(.25,.06,262)},
  {name:'paper',hex:'#f7f3ea'}
 ]});
 assert.equal(verdict(out,'blue'),'key');
 assert.equal(verdict(out,'orange'),'keyed');
 assert.equal(verdict(out,'thin orange'),'thin');
 assert.equal(verdict(out,'thick orange'),'thick');
 assert.equal(verdict(out,'crude red'),'crude');
 assert.equal(verdict(out,'grey green'),'greyer');
 assert.equal(verdict(out,'navy'),'same-hue');
 assert.equal(verdict(out,'paper'),'neutral');
 assert.deepEqual(out.summary,{keyed:1,judged:5,neutral:1,sameHue:1,inversions:out.inversions.length});
 assert.ok(onRing(50)>key.L,'the yellower mate must sit lighter than the blue key');
});

test('a pale blue beside a deep orange is reported as a reversed value order, whatever the key',()=>{
 const colors=[{name:'pale blue',hex:hex(.85,.06,250)},{name:'deep orange',hex:hex(.5,.12,55)},{name:'violet',hex:hex(.45,.12,300)}];
 for(const key of ['pale blue','deep orange','violet']){
  const out=auditKeying({key,colors});
  assert.ok(out.inversions.some(i=>i.bluer==='pale blue'&&i.yellower==='deep orange'),key);
  assert.ok(!out.inversions.some(i=>i.bluer==='violet'),'a dark violet below a lighter orange is the natural order');
 }
});

test('proposed mates share one chroma, follow the value order and stay in sRGB',()=>{
 const out=keyedSet({key:'#2346d5',hues:[40,95,330]});
 assert.equal(out.atSharedChroma.length,4);
 assert.ok(out.sharedChroma<=out.key.oklch[1]+1e-9);
 for(const m of out.atSharedChroma){assert.match(m.hex,/^#[0-9a-f]{6}$/);assert.equal(m.oklch[1],out.sharedChroma);}
 const L=h=>out.atSharedChroma.find(m=>m.hue===h).oklch[0];
 assert.ok(L(95)>L(40)&&L(40)>L(330)&&L(330)>out.atSharedChroma[0].oklch[0]);
 // The vivid key is kept; each mate keeps its ring lightness and never exceeds the key's chroma.
 assert.equal(out.nearestInGamut.length,3);
 out.nearestInGamut.forEach((m,i)=>{assert.match(m.hex,/^#[0-9a-f]{6}$/);assert.equal(m.oklch[0],out.atKeyChroma[i].oklch[0]);assert.ok(m.oklch[1]<=out.key.oklch[1]+1e-9);});
 assert.ok(out.nearestInGamut.some(m=>m.oklch[1]>out.sharedChroma+.01),'trimming per hue must keep more chroma than the shared ring');
 // Round trip: what the generator proposes, the audit accepts.
 const audit=auditKeying({colors:out.atSharedChroma.map((m,i)=>({name:'c'+i,hex:m.hex}))});
 assert.equal(audit.summary.keyed,3);assert.equal(audit.summary.inversions,0);
 // tilt 0 is a flat, equal-lightness ring.
 const flat=keyedSet({key:'#4f7d5c',hues:[30,250],options:{tilt:0}});
 for(const m of flat.atSharedChroma)assert.ok(Math.abs(m.oklch[0]-flat.key.oklch[0])<.002);
});

test('invalid requests fail instead of guessing',()=>{
 assert.throws(()=>auditKeying({colors:[{name:'a',hex:'#fff'}]}));
 assert.throws(()=>auditKeying({colors:[{name:'a',hex:'#336699'},{name:'a',hex:'#993333'}]}),/Duplicate/);
 assert.throws(()=>auditKeying({colors:[{name:'a',hex:'#336699'},{name:'b',hex:'rgb(1,2,3)'}]}));
 assert.throws(()=>auditKeying({key:'grey',colors:[{name:'grey',hex:'#808080'},{name:'b',hex:'#336699'}]}),/chromatic/);
 assert.throws(()=>auditKeying({key:'missing',colors:[{name:'a',hex:'#336699'},{name:'b',hex:'#993333'}]}),/Unknown key/);
 assert.throws(()=>auditKeying({colors:[{name:'a',hex:'#336699'},{name:'b',hex:'#993333'}],options:{tolerance:1}}),/Unknown option/);
 assert.throws(()=>keyedSet({key:'#808080',hues:[10]}),/chromatic/);
 assert.throws(()=>keyedSet({key:'#336699',hues:[]}));
 assert.throws(()=>keyedSet({key:'#336699',hues:['red']}));
});
