import {FONTS,FONT_SIZE,FONT_WEIGHT} from './data.js';
import {initCommon,esc,choice,setRadio,applyTheme,nameOf,sloganOf} from './ui.js';
import {getState,updateState,subscribe} from './state.js';
initCommon();
const $=id=>document.getElementById(id);
$('fonts').innerHTML=FONTS.map(f=>choice('font',f.id,`<span class="choice__name" style="font-family:${f.family}">Аа ${esc(f.name)}</span><span class="choice__note">${esc(f.note)}</span>`)).join('');
$('fonts').onchange=e=>updateState({fontId:e.target.value});
for(const[id,r]of[['t-size',FONT_SIZE],['t-weight',FONT_WEIGHT]]){Object.assign($(id),r)}
$('t-text').oninput=e=>updateState({previewText:e.target.value});
$('t-size').oninput=e=>updateState({fontSize:e.target.value});
$('t-weight').oninput=e=>updateState({fontWeight:e.target.value});
function render(s){setRadio('font',s.fontId);applyTheme($('tp'),s);
if($('t-text').value!==s.previewText)$('t-text').value=s.previewText;
$('t-size').value=s.fontSize;$('t-weight').value=s.fontWeight;$('o-size').textContent=s.fontSize+' px';$('o-weight').textContent=s.fontWeight;
$('tp-main').textContent=s.previewText.trim()||'Введите текст для пробы';$('tp-name').textContent=nameOf(s)+' — '+sloganOf(s)}
subscribe(render);render(getState());

