import {getPalette,getFont,getLayout,FONT_WEIGHT} from './data.js';
import {initCommon,esc,applyTheme,nameOf,sloganOf} from './ui.js';
import {getState,subscribe} from './state.js';
import {renderPoster,renderSocial} from './mockups.js';
initCommon();
const $=id=>document.getElementById(id);
const ROLES=[['Фон','bg'],['Текст','text'],['Акцент','accent'],['Поверхность','surface'],['Текст на акценте','onAccent']];
const dash=v=>v.trim()||'—';
$('print').onclick=$('print2').onclick=()=>window.print();
function render(s){
  const p=getPalette(s.paletteId),f=getFont(s.fontId),l=getLayout(s.layoutId);
  applyTheme($('cover'),s);applyTheme($('b-type'),s);
  document.title=nameOf(s)+' — брендбук';
  $('b-name').textContent=$('b-name2').textContent=nameOf(s);
  $('b-slogan').textContent=$('b-slogan2').textContent=sloganOf(s);
  for(const k of['audience','goal','character'])$('b-'+k).textContent=dash(s[k]);
  $('b-palette').textContent=`Палитра «${p.name}». ${p.note}.`;
  $('b-colors').innerHTML=ROLES.map(([n,k])=>`<li><span class="book-chip" style="background:${esc(p[k])}" aria-hidden="true"></span><strong>${n}</strong><code>${esc(p[k]).toUpperCase()}</code></li>`).join('');
  $('b-font').textContent=`${f.name} — ${f.note.toLowerCase()}. Размер заголовка ${s.fontSize} px, насыщенность ${s.fontWeight} из ${FONT_WEIGHT.max}.`;
  $('b-preview').textContent=dash(s.previewText);
  $('b-layout').textContent=`Композиция «${l.name}»: ${l.note.toLowerCase()}.`;
  $('poster').replaceChildren(renderPoster(s));$('social').replaceChildren(renderSocial(s));
}
subscribe(render);render(getState());
