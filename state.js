import {DEFAULT_STATE as D,PALETTES,FONTS,LAYOUTS,FONT_SIZE,FONT_WEIGHT} from './data.js';
import {loadDraft,saveDraft} from './storage.js';
const LIM={name:30,slogan:70,audience:200,goal:240,character:60,previewText:80};
let state={...D},err=null;const subs=new Set();
const has=(l,id)=>l.some(x=>x.id===id);
const num=(v,r,d)=>{v=Number(v);return Number.isFinite(v)?Math.min(r.max,Math.max(r.min,Math.round(v/r.step)*r.step)):d};
function clean(s){
  const o={};
  for(const k in LIM)o[k]=typeof s[k]==='string'?s[k].slice(0,LIM[k]):D[k];
  o.paletteId=has(PALETTES,s.paletteId)?s.paletteId:D.paletteId;
  o.fontId=has(FONTS,s.fontId)?s.fontId:D.fontId;
  o.layoutId=has(LAYOUTS,s.layoutId)?s.layoutId:D.layoutId;
  o.fontSize=num(s.fontSize,FONT_SIZE,D.fontSize);
  o.fontWeight=num(s.fontWeight,FONT_WEIGHT,D.fontWeight);
  return o;
}
export function initState(){const r=loadDraft();err=r.error;state=clean({...D,...r.data})}
export const getState=()=>state;
export const getStorageError=()=>err;
export const subscribe=f=>subs.add(f);
export function updateState(patch){state=clean({...state,...patch});err=saveDraft(state);subs.forEach(f=>f(state))}
export const resetState=()=>updateState(D);
