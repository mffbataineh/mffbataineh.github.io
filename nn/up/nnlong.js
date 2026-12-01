window.nnLong=async function(n,pub){
const S=ms=>new Promise(r=>setTimeout(r,ms)); const log=['ep'+n];
for(let i=0;i<40 && !document.querySelector('#action-1, ytcp-uploads-dialog #textbox');i++) await S(500);
if(!window.NNMETA) window.NNMETA=await (await fetch('https://mffbataineh.github.io/nn/up/en/meta.json')).json();
const meta=NNMETA[n];
let d=document.querySelector('ytcp-uploads-dialog');
if(!d||!d.querySelector('#textbox')){const b=[...document.querySelectorAll('ytcp-button')].find(x=>/Edit draft/i.test(x.textContent)); b&&b.click(); for(let i=0;i<20;i++){await S(500); d=document.querySelector('ytcp-uploads-dialog'); if(d&&d.querySelector('#textbox'))break;}}
function setTB(el,t){el.focus();document.execCommand('selectAll');document.execCommand('insertText',false,t);}
const tbs=d.querySelectorAll('#textbox');
await S(2500);
for(let k=0;k<4;k++){ setTB(tbs[0],meta.title); await S(400); setTB(tbs[1],meta.desc); await S(800);
 if(tbs[0].textContent.trim()===meta.title && tbs[1].textContent.trim().length>200) break; await S(1500);}
const titleok=tbs[0].textContent.trim()===meta.title; log.push('title:'+titleok);
const blob=await (await fetch('https://mffbataineh.github.io/nn/up/en/'+String(n).padStart(2,'0')+'_thumb.jpg')).blob();
const inp=d.querySelector('input[type=file][accept*=image]');
const dt=new DataTransfer(); dt.items.add(new File([blob],'thumbnail.jpg',{type:'image/jpeg'})); inp.files=dt.files; inp.dispatchEvent(new Event('change',{bubbles:true}));
await S(2500);
const pl=d.querySelector('ytcp-video-metadata-playlists');
if(!/Neural Networks from Zero/.test(pl.textContent)){
 (pl.querySelector('ytcp-dropdown-trigger')||pl.querySelector('ytcp-text-dropdown-trigger')).click(); let lab;
 for(let i=0;i<60;i++){lab=[...document.querySelectorAll('label[id^=checkbox-item]')].find(x=>(x.getClientRects().length>0) && x.textContent.trim().startsWith('Neural Networks from Zero')); if(lab)break; await S(500);}
 lab.click(); await S(500); [...lab.closest('tp-yt-paper-dialog').querySelectorAll('ytcp-button')].find(x=>/Done/.test(x.textContent)).click(); await S(800);
}
const plok=/Neural Networks from Zero/.test(pl.textContent); log.push('pl:'+plok);
d.querySelector('tp-yt-paper-radio-button[name=VIDEO_MADE_FOR_KIDS_NOT_MFK]').click();
const tg=d.querySelector('#toggle-button'); if(tg && /Show more/i.test(tg.textContent)){tg.click(); await S(1200);}
d.querySelector('tp-yt-paper-radio-button[name=VIDEO_HAS_ALTERED_CONTENT_YES]').click();
const tc=d.querySelector('#tags-container'); const clr=tc.querySelector('#clear-button'); if(clr && clr.getClientRects().length) {clr.click(); await S(500);}
const ti=tc.querySelector('input'); ti.focus(); document.execCommand('insertText',false,meta.tags+','); ti.dispatchEvent(new KeyboardEvent('keydown',{key:'Enter',keyCode:13,bubbles:true})); await S(500);
const chips=[...tc.querySelectorAll('ytcp-chip')].map(c=>c.textContent.trim()); const tagok=chips[0]===meta.tags.split(',')[0].trim() && chips.length<=meta.tags.split(',').length; log.push('tags:'+chips.length+':'+tagok);
const lf=[...d.querySelectorAll('ytcp-form-select')].find(x=>/Video language/.test(x.textContent));
if(!/English/.test(lf.textContent)){ lf.querySelector('ytcp-dropdown-trigger').click(); await S(1000);
 const it=[...document.querySelectorAll('tp-yt-paper-item')].filter(x=>(x.getClientRects().length>0)).find(x=>x.textContent.trim()==='English'); it&&it.click(); await S(600);}
const langok=/English/.test(lf.textContent); log.push('lang:'+langok);
const nt=[...d.querySelectorAll('ytcp-checkbox-lit')].find(x=>/notify subscribers/i.test(x.textContent));
if(nt){const cb=nt.querySelector('[role=checkbox]')||nt; if(cb.getAttribute('aria-checked')==='true'){cb.click(); await S(300);} log.push('notify:'+cb.getAttribute('aria-checked'));}
const thok=!!d.querySelector('ytcp-video-thumbnail-editor img[src^="data:"]'); log.push('thumb:'+thok);
await S(1500); const titleok2=d.querySelector('#textbox').textContent.trim()===meta.title; log.push('title2:'+titleok2);
if(pub && plok && langok && thok && titleok && titleok2 && tagok){
 for(let i=0;i<3;i++){d.querySelector('#next-button').click(); await S(1500);}
 d.querySelector('tp-yt-paper-radio-button[name=PUBLIC]').click(); await S(800);
 d.querySelector('#done-button').click();
 for(let i=0;i<40;i++){await S(500); if([...document.querySelectorAll('ytcp-video-share-dialog')].some(x=>(x.getClientRects().length>0))) {log.push('PUBLISHED'); break;}}
}
return log.join(' | ');
};
window.nnLongLoaded=1;
