import {LAYOUTS} from './data.js';
import {initCommon,esc,choice,setRadio} from './ui.js';
import {getState,updateState,subscribe} from './state.js';
import {renderPoster,renderSocial} from './mockups.js';
initCommon();
const $=id=>document.getElementById(id);
$('layouts').innerHTML=LAYOUTS.map(l=>choice('layout',l.id,`<span class="choice__name">${esc(l.name)}</span><span class="choice__note">${esc(l.note)}</span>`)).join('');
$('layouts').onchange=e=>updateState({layoutId:e.target.value});
function render(s){setRadio('layout',s.layoutId);$('poster').replaceChildren(renderPoster(s));$('social').replaceChildren(renderSocial(s))}
subscribe(render);render(getState());
