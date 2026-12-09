import {initCommon,esc,nameOf,sloganOf} from './ui.js';
import {getState,updateState,subscribe} from './state.js';
initCommon();
const F={name:['Название','Введите название бренда.',30],slogan:['Слоган','Добавьте слоган.',70],audience:['Для кого (аудитория)','Опишите, для кого бренд.',200],goal:['Цель бренда','Напишите, какую задачу решает бренд.',240],character:['Характер (3 слова)','Укажите характер бренда.',60]};
const $=id=>document.getElementById(id),touched=new Set();
$('brief-form').innerHTML=Object.entries(F).map(([k,[l,,m]])=>`<div class="field"><label for="f-${k}">${l}</label>${['audience','goal'].includes(k)?`<textarea id="f-${k}" maxlength="${m}" aria-describedby="e-${k}"></textarea>`:`<input id="f-${k}" maxlength="${m}" aria-describedby="e-${k}">`}<p class="field__err" id="e-${k}" role="alert" hidden></p></div>`).join('');
function check(k){const i=$('f-'+k),ok=!!i.value.trim(),bad=!ok&&touched.has(k);$('e-'+k).hidden=!bad;$('e-'+k).textContent=bad?F[k][1]:'';i.setAttribute('aria-invalid',bad);return ok}
$('brief-form').addEventListener('input',e=>{const k=e.target.id.slice(2);touched.add(k);updateState({[k]:e.target.value});check(k)});
$('brief-form').addEventListener('focusout',e=>{const k=e.target.id.slice(2);if(F[k]){touched.add(k);check(k)}});
$('next').onclick=e=>{let first;for(const k in F){touched.add(k);if(!check(k)&&!first)first=k}if(first){e.preventDefault();$('f-'+first).focus()}};
function render(s){for(const k in F)if($('f-'+k).value!==s[k])$('f-'+k).value=s[k];
$('hero-name').textContent=nameOf(s);$('hero-slogan').textContent=sloganOf(s);
$('l-name').textContent=nameOf(s)+' — '+sloganOf(s);for(const k of['audience','goal','character'])$('l-'+k).textContent=s[k]||'—'}
subscribe(render);render(getState());
