// Keying diagnostic: a project operationalisation of Wana Derge's six "guides"
// (Color, Form and Composition, 1966) using the tilted-ring reading proposed by
// Peter Donahue (Color Nerd, 2026). See knowledge/references/derge-keying.md.
// OKLCH stands in for the unspecified space; thresholds are project defaults,
// not values from either source. A studio heuristic, never a beauty metric.
import {readFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {convert} from './spaces.mjs';

// Hue of the light pole of the tilt (green-yellow). Its opposite, 290, is violet-blue.
export const LIGHT_POLE=110;
const DEFAULTS=Object.freeze({tilt:1,neutralChroma:.03,lightnessTolerance:.06,chromaTolerance:.25,sameHue:15});
const HEX=/^#[0-9a-f]{6}$/i;
const rad=d=>d*Math.PI/180;
const round=(v,n=3)=>Number(v.toFixed(n));
const hueGap=(a,b)=>{const d=Math.abs(a-b)%360;return d>180?360-d:d;};
// +1 at green-yellow (should be lightest), -1 at violet-blue (should be darkest).
export const yellowness=h=>Math.cos(rad(h-LIGHT_POLE));

function toOklch(hex){
 if(typeof hex!=='string'||!HEX.test(hex))throw new Error('Expected opaque #rrggbb colors');
 const [L,C,h]=convert({from:'srgb',to:'oklch',coords:[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16)/255)}).coords;
 return {L,C,h};
}
function toHex(L,C,h){
 if(L<0||L>1)return null;
 const r=convert({from:'oklch',to:'srgb',coords:[L,C,h]});
 if(!r.gamut.srgb)return null;
 return '#'+r.coords.map(v=>Math.round(Math.min(1,Math.max(0,v))*255).toString(16).padStart(2,'0')).join('');
}
function options(o={}){
 if(typeof o!=='object'||o===null||Array.isArray(o))throw new Error('options must be an object');
 const out={...DEFAULTS};
 for(const [k,v] of Object.entries(o)){
  if(!(k in DEFAULTS))throw new Error('Unknown option: '+k);
  if(typeof v!=='number'||!Number.isFinite(v)||v<0)throw new Error('Option must be a non-negative finite number: '+k);
  out[k]=v;
 }
 return out;
}
// Ring position shared with the key: equal chroma, lightness tilted by hue.
const targetFor=(key,h,tilt)=>({L:key.L+tilt*key.C*(yellowness(h)-yellowness(key.h)),C:key.C,h});

/**
 * Audit whether a set of colors "keys" with a chosen key color.
 * input: {colors:[{name,hex}], key?: name, options?}
 */
export function auditKeying(input){
 if(!input||typeof input!=='object'||!Array.isArray(input.colors)||input.colors.length<2)throw new Error('Expected {colors:[{name,hex},...]} with at least two colors');
 const opt=options(input.options);
 const seen=new Set();
 const colors=input.colors.map(c=>{
  if(!c||typeof c.name!=='string'||!c.name.trim())throw new Error('Every color needs a name');
  if(seen.has(c.name))throw new Error('Duplicate color name: '+c.name);
  seen.add(c.name);
  return {name:c.name,hex:c.hex.toLowerCase(),...toOklch(c.hex)};
 });
 const chromatic=colors.filter(c=>c.C>=opt.neutralChroma);
 if(input.key!==undefined&&!seen.has(input.key))throw new Error('Unknown key color: '+input.key);
 const key=input.key!==undefined?colors.find(c=>c.name===input.key):chromatic[0];
 if(!key||key.C<opt.neutralChroma)throw new Error('The key color must be chromatic; neutrals sit outside the keyed ring');
 const results=colors.map(c=>{
  const base={name:c.name,hex:c.hex,oklch:[round(c.L),round(c.C),round(c.h,1)]};
  if(c.C<opt.neutralChroma)return {...base,verdict:'neutral',note:'Below the chroma floor; not judged. Neutrals carry structure outside the keyed ring.'};
  if(c===key)return {...base,verdict:'key'};
  const gap=hueGap(c.h,key.h);
  if(gap<opt.sameHue)return {...base,verdict:'same-hue',hueGap:round(gap,1),note:'Second guide: light/dark or dull/vivid steps of one hue do not key. Use it as a structural tint, or move its hue.'};
  const t=targetFor(key,c.h,opt.tilt);
  const dL=c.L-t.L,dC=c.C-t.C,cTol=opt.chromaTolerance*key.C;
  const faults=[];
  if(dC>cTol)faults.push('crude');
  if(dC<-cTol)faults.push('greyer');
  if(dL>opt.lightnessTolerance)faults.push('thin');
  if(dL<-opt.lightnessTolerance)faults.push('thick');
  return {...base,verdict:faults.length?faults.join('+'):'keyed',hueGap:round(gap,1),deltaL:round(dL),deltaC:round(dC),target:{oklch:[round(t.L),round(t.C),round(t.h,1)],hex:toHex(t.L,t.C,t.h)}};
 });
 // Guides 3-5 as a pairwise order check, independent of the chosen key and tilt.
 const inversions=[];
 for(let i=0;i<chromatic.length;i++)for(let j=i+1;j<chromatic.length;j++){
  const a=chromatic[i],b=chromatic[j];
  if(hueGap(a.h,b.h)<opt.sameHue)continue;
  const dy=yellowness(a.h)-yellowness(b.h),dL=a.L-b.L;
  if(Math.abs(dy)>=.15&&Math.abs(dL)>=.02&&Math.sign(dy)!==Math.sign(dL)){
   const [bluer,yellower]=dy<0?[a,b]:[b,a];
   inversions.push({bluer:bluer.name,yellower:yellower.name,note:'The bluer color is the lighter one; this reverses the natural value order.'});
  }
 }
 const judged=results.filter(r=>!['neutral','key','same-hue'].includes(r.verdict));
 return {
  key:key.name,
  options:opt,
  results,
  inversions,
  summary:{keyed:judged.filter(r=>r.verdict==='keyed').length,judged:judged.length,neutral:results.filter(r=>r.verdict==='neutral').length,sameHue:results.filter(r=>r.verdict==='same-hue').length,inversions:inversions.length},
  limits:'Heuristic reading of Derge via Donahue in OKLCH/sRGB. A deliberate inversion or chroma accent can be the right choice; this reports departures, it does not rule on quality, contrast or accessibility.'
 };
}

/**
 * Propose colors that key with a key color at the requested hues.
 * input: {key:'#rrggbb', hues:[degrees...], options?}
 * If a mate cannot reach the key's chroma in sRGB, nearestInGamut trims that
 * mate's chroma only, and sharedChroma reports the largest chroma every member
 * (key included) can hold on the ring.
 */
export function keyedSet(input){
 if(!input||typeof input!=='object'||!Array.isArray(input.hues)||!input.hues.length)throw new Error('Expected {key:"#rrggbb", hues:[...]}');
 const opt=options(input.options);
 const key=toOklch(input.key);
 if(key.C<opt.neutralChroma)throw new Error('The key color must be chromatic');
 const hues=input.hues.map(h=>{if(typeof h!=='number'||!Number.isFinite(h))throw new Error('Hues are OKLCH degrees');return ((h%360)+360)%360;});
 const build=C=>{const k={...key,C};return [key.h,...hues].map(h=>{const t=targetFor(k,h,opt.tilt);return {h,L:t.L,C,hex:toHex(t.L,C,h)};});};
 const fits=C=>build(C).every(m=>m.hex!==null);
 let shared=key.C;
 if(!fits(shared)){let lo=0,hi=key.C;for(let i=0;i<30;i++){const m=(lo+hi)/2;fits(m)?lo=m:hi=m;}shared=lo;}
 const show=m=>({hue:round(m.h,1),oklch:[round(m.L),round(m.C),round(m.h,1)],hex:m.hex});
 // Keep the ring's lightness; give up only as much chroma as this hue needs to fit sRGB.
 const nearest=m=>{if(m.hex!==null)return show(m);if(m.L<=0||m.L>=1)return {...show(m),note:'Ring lightness is outside 0..1 at this tilt; lower the tilt or the key chroma.'};let lo=0,hi=m.C;for(let i=0;i<30;i++){const c=(lo+hi)/2;toHex(m.L,c,m.h)?lo=c:hi=c;}return show({...m,C:lo,hex:toHex(m.L,lo,m.h)});};
 return {
  key:{hex:input.key.toLowerCase(),oklch:[round(key.L),round(key.C),round(key.h,1)]},
  options:opt,
  atKeyChroma:build(key.C).slice(1).map(show),
  nearestInGamut:build(key.C).slice(1).map(nearest),
  sharedChroma:round(shared),
  atSharedChroma:build(shared).map(show),
  limits:'Starting points on one tilted ring, not a finished palette. atKeyChroma is the ring itself (hex null where sRGB cannot show it); nearestInGamut keeps the key and the ring lightness and trims chroma per hue, usually the most useful set; atSharedChroma greys every member, key included, to a ring that fits. Apply at real size and area, then adjust by eye.'
 };
}

if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
 try{
  if(process.argv.length!==3)throw new Error('Usage: node tools/keying.mjs request.json  ({colors:[...]} audits; {key,hues:[...]} proposes)');
  const req=JSON.parse(readFileSync(process.argv[2],'utf8'));
  console.log(JSON.stringify(Array.isArray(req.colors)?auditKeying(req):keyedSet(req),null,2));
 }catch(e){console.error(e.message);process.exitCode=2;}
}
