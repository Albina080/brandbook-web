export const STORAGE_KEY='brandbook-draft';
export const PALETTES=[
{id:'clay',name:'Глина',note:'Тёплая терракота на сливочном фоне',bg:'#FBF1E6',text:'#3B2A22',accent:'#B8502B',onAccent:'#FFFFFF',surface:'#F3DFCB'},
{id:'glaze',name:'Мятная глазурь',note:'Свежая зелень и спокойный лес',bg:'#E8F5EA',text:'#1F3A2E',accent:'#2F7D5B',onAccent:'#FFFFFF',surface:'#CFE8D6'},
{id:'blush',name:'Розовый обжиг',note:'Яркий розовый для смелых акцентов',bg:'#FFE8EE',text:'#4A1830',accent:'#C2275F',onAccent:'#FFFFFF',surface:'#FFCADA'},
{id:'lime',name:'Лаймовая эмаль',note:'Кислотный лайм на тёплом белом',bg:'#F7F6F1',text:'#1E1E1A',accent:'#E2F03F',onAccent:'#1E1E1A',surface:'#E9E8DA'}];
export const FONTS=[
{id:'unbounded',name:'Unbounded',note:'Широкий и игривый',family:"'Unbounded','Arial Black',sans-serif"},
{id:'manrope',name:'Manrope',note:'Спокойный и современный',family:"'Manrope',system-ui,sans-serif"},
{id:'lora',name:'Lora',note:'Мягкая антиква, «ручной» характер',family:"'Lora',Georgia,serif"}];
export const LAYOUTS=[
{id:'center',name:'По центру',note:'Иллюстрация в круге, текст по центру'},
{id:'side',name:'Заголовок слева',note:'Крупный заголовок слева, иллюстрация справа сверху'}];
export const FONT_SIZE={min:20,max:64,step:2};
export const FONT_WEIGHT={min:400,max:700,step:100};
export const DEFAULT_STATE={name:'Потеплеет',slogan:'Лепим тепло руками',
audience:'Горожане 25–40 лет, которые хотят чашку или вазу ручной работы и учатся лепить без спешки.',
goal:'Показать студию как тёплое место: звать на мастер-классы и продавать посуду малыми сериями.',
character:'Тёплый, игривый, ручной',paletteId:'clay',fontId:'unbounded',fontSize:32,fontWeight:600,layoutId:'center',
previewText:'Чашка, которая согревает руки'};
const by=l=>id=>l.find(x=>x.id===id)||l[0];
export const getPalette=by(PALETTES),getFont=by(FONTS),getLayout=by(LAYOUTS);
