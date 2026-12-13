import {PALETTES,getPalette} from './data.js';
import {initCommon,esc,choice,setRadio,applyTheme,nameOf,sloganOf} from './ui.js';
import {getState,updateState,subscribe} from './state.js';
initCommon();
const $=id=>document.getElementById(id);
$('list').innerHTML=PALETTES.map(p=>choice('palette',p.id,`<span class="swatches" aria-hidden="true">${[p.bg,p.text,p.accent].map(c=>`<i style="background:${c}"></i>`).join('')}</span><span class="choice__name">${esc(p.name)}</span><span class="choice__note">${esc(p.note)}</span>`)).join('');
$('list').onchange=e=>updateState({paletteId:e.target.value});
const lum=h=>{const n=parseInt(h.slice(1),16);const[r,g,b]=[n>>16&255,n>>8&255,n&255].map(v=>{v/=255;return v<=.03928?v/12.92:((v+.055)/1.055)**2.4});return .2126*r+.7152*g+.0722*b};
const ratio=(a,b)=>{const[x,y]=[lum(a),lum(b)].sort((m,n)=>n-m);return(x+.05)/(y+.05)};
function render(s){const p=getPalette(s.paletteId);setRadio('palette',s.paletteId);applyTheme($('sample'),s);
$('s-name').textContent=nameOf(s);$('s-slogan').textContent=sloganOf(s);
$('contrast').innerHTML=[['Текст на фоне',p.text,p.bg],['Текст на карточке',p.text,p.surface],['Текст на кнопке',p.onAccent,p.accent]].map(([l,a,b])=>{const r=ratio(a,b);return`<li>${l}: ${r.toFixed(1)} : 1 — ${r>=7?'отлично':r>=4.5?'читается (AA)':'слабо'}</li>`}).join('')}
subscribe(render);render(getState());
