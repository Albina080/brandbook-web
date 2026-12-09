import {STORAGE_KEY} from './data.js';
// Возвращает {data, error}; error: null | 'corrupted' | 'unavailable'
export function loadDraft(){
  try{
    const raw=localStorage.getItem(STORAGE_KEY);
    if(raw===null)return{data:null,error:null};
    const data=JSON.parse(raw);
    if(!data||typeof data!=='object'||Array.isArray(data))return{data:null,error:'corrupted'};
    return{data,error:null};
  }catch(e){return{data:null,error:e instanceof SyntaxError?'corrupted':'unavailable'}}
}
export function saveDraft(state){
  try{localStorage.setItem(STORAGE_KEY,JSON.stringify(state));return null}catch(e){return'unavailable'}
}
