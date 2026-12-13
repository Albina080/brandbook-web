import {applyTheme,esc,nameOf,sloganOf} from './ui.js';
const VASE='<svg viewBox="0 0 120 160" aria-hidden="true"><path fill="currentColor" d="M44 8H76V26C76 36 70 40 70 50C94 58 108 78 108 104C108 134 88 152 60 152C32 152 12 134 12 104C12 78 26 58 50 50C50 40 44 36 44 26Z"/><path d="M16 98C40 112 80 112 104 98" fill="none" stroke="var(--b-accent)" stroke-width="7" stroke-linecap="round"/></svg>';
const CUP='<svg viewBox="0 0 150 130" aria-hidden="true"><path fill="currentColor" d="M20 40H104V76C104 102 86 118 62 118C38 118 20 102 20 76Z"/><path d="M104 52H118C134 52 134 90 112 90H102M44 8C36 18 52 22 44 32M62 6C54 16 70 22 62 32M80 8C72 18 88 22 80 32" fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round"/><path d="M20 68H104" stroke="var(--b-accent)" stroke-width="6"/></svg>';
function make(kind,s,art,label){
  const el=document.createElement('article');
  el.className=`mockup mockup--${kind} is-${s.layoutId}`;el.setAttribute('aria-label',label);applyTheme(el,s);
  el.innerHTML=`<div class="mk"><span class="mk-blob" aria-hidden="true"></span><p class="mk-tag">Студия керамики</p><div class="mk-art">${art}</div><p class="mk-title">${esc(nameOf(s))}</p><p class="mk-slogan">${esc(sloganOf(s))}</p><p class="mk-foot">${esc(s.character)}</p></div>`;
  return el;
}
export const renderPoster=s=>make('poster',s,VASE,'Постер');
export const renderSocial=s=>make('social',s,CUP,'Карточка для соцсетей');
