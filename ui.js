import {initState,resetState,subscribe,getStorageError} from './state.js';
import {getPalette,getFont,FONT_SIZE} from './data.js';
const PAGES=[['index.html','Бриф'],['color.html','Цвет'],['typography.html','Шрифт'],['layouts.html','Макеты'],['book.html','Итог']];
const MSG={unavailable:'Браузер не даёт сохранять данные. Можно продолжать работу, но после обновления страницы настройки пропадут.',corrupted:'Сохранённый черновик повреждён, показаны демонстрационные данные. Можно продолжать работу.'};
export const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
export const nameOf=s=>s.name.trim()||'Название';
export const sloganOf=s=>s.slogan.trim()||'Слоган';
export const choice=(name,id,inner)=>`<label class="choice"><input class="choice__input" type="radio" name="${name}" value="${id}"><span class="choice__body">${inner}<span class="choice__badge">✓ Выбрано</span></span></label>`;
export const setRadio=(name,v)=>document.querySelectorAll(`input[name="${name}"]`).forEach(i=>{i.checked=i.value===v});
// Кладёт выбранные палитру и шрифт в CSS-переменные элемента (--b-*)
export function applyTheme(el,s){
  const p=getPalette(s.paletteId),f=getFont(s.fontId);
  const k=.7+(s.fontSize-FONT_SIZE.min)/(FONT_SIZE.max-FONT_SIZE.min)*.8;
  Object.entries({bg:p.bg,text:p.text,accent:p.accent,'on-accent':p.onAccent,surface:p.surface,font:f.family,weight:s.fontWeight,size:s.fontSize+'px',scale:k.toFixed(3)})
    .forEach(([n,v])=>el.style.setProperty('--b-'+n,v));
}
export function initCommon(page){
  initState();
  const here=location.pathname.split('/').pop()||'index.html';
  document.getElementById('site-header').className='site-header no-print';
  document.getElementById('site-header').innerHTML=`<a class="skip" href="#main">К содержимому</a><div class="bar"><a class="logo" href="index.html"><i></i>Потеплеет</a><nav aria-label="Разделы"><ul class="nav">${PAGES.map((p,i)=>`<li><a href="${p[0]}"${p[0]===here?' aria-current="page"':''}><b>${i+1}</b>${p[1]}</a></li>`).join('')}</ul></nav></div><div id="notice" class="notice" role="status" hidden></div>`;
  document.getElementById('site-footer').innerHTML=`<div class="save-box"><p><strong>Где хранится черновик.</strong> Настройки сохраняются только в этом браузере и никуда не отправляются. Ссылка не переносит их другому человеку.</p><button type="button" class="btn" id="reset">Сбросить к демо-данным</button><p id="reset-ok" role="status"></p></div>`;
  const show=()=>{const n=document.getElementById('notice'),e=getStorageError();n.hidden=!e;n.textContent=e?MSG[e]:''};
  show();subscribe(show);
  document.getElementById('reset').onclick=()=>{if(confirm('Вернуть демонстрационные данные? Ваши изменения пропадут.')){resetState();document.getElementById('reset-ok').textContent='Готово: демо-данные восстановлены.'}};
}
