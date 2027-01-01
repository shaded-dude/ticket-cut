// All poster candidates are attached to a specific TMDB film, never a title search.
const artFiles=new Map(),artDialog=$('posterDialog');
let editionToken=0;
function posterBucket(id){
 if(!id||!onlineEnabled())return Promise.resolve([]);
 const slot=id%128;
 if(!artFiles.has(slot)){
  const task=(async()=>{
   const ctl=new AbortController(),timeout=setTimeout(()=>ctl.abort(),9500);
   try{
    const r=await fetch('https://shaded-dude.github.io/ticket-cut/lookup/v1/posters/'+slot+'.bin',
     {credentials:'omit',redirect:'error',referrerPolicy:'no-referrer',signal:ctl.signal});
    if(!r.ok||!r.body)throw Error('Missing poster group');
    const data=await new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).json();
    return data;
   }catch{artFiles.delete(slot);return {}}
   finally{clearTimeout(timeout)}
  })();
  artFiles.set(slot,task);
  if(artFiles.size>10)artFiles.delete(artFiles.keys().next().value);
 }
 return artFiles.get(slot).then(rows=>Array.isArray(rows[id])?rows[id].slice(0,20).map(posterPath).filter(Boolean):[]);
}
function variantURL(path){
 return 'https://image.tmdb.org/t/p/w342'+path;
}
function probe(src){
 return new Promise(resolve=>{
  const img=new Image();img.referrerPolicy='no-referrer';img.crossOrigin='anonymous';
  const done=result=>{clearTimeout(timer);img.onload=img.onerror=null;resolve(result)};
  const timer=setTimeout(()=>done(null),11000);
  img.onerror=()=>done(null);
  img.onload=()=>{
   if(img.naturalWidth<50||img.naturalHeight<50){done(null);return}
   // Compare small color samples so alternate encodings of the same poster appear once.
   const small=document.createElement('canvas');small.width=18;small.height=27;
   const g=small.getContext('2d');g.imageSmoothingQuality='high';
   g.drawImage(img,0,0,18,27);
   done(g.getImageData(0,0,18,27).data);
  };
  img.src=src;
 });
}
function looksSame(a,b){
 let sum=0;
 for(let i=0;i<a.length;i+=4){
  sum+=Math.abs(a[i]-b[i])+Math.abs(a[i+1]-b[i+1])+Math.abs(a[i+2]-b[i+2]);
 }
 return sum/(a.length*.75)<5;
}
function pickPoster(c,path){
 if(c!==card())return;
 saveEdit(c);
 c.poster=path;
 c.preferPoster=true;
 if(artDialog.open)artDialog.close();
 sync();refresh();
}
function tile(c,path,number){
 const button=document.createElement('button'),img=new Image();
 const selected=c.poster;
 const name='TMDB poster '+number;
 button.type='button';button.title=name;button.setAttribute('aria-label',name);
 button.setAttribute('aria-pressed',String(selected===path));
 img.alt='';img.referrerPolicy='no-referrer';img.crossOrigin='anonymous';img.src=variantURL(path);
 button.onclick=()=>pickPoster(c,path);button.append(img);return button;
}
async function listPosters(c){
 const token=++editionToken,shelf=$('variants'),grid=$('posterGrid');
 $('posterMovie').textContent=label(c);
 $('browse').hidden=!c.filmId;
 $('browse').href='https://www.themoviedb.org/movie/'+c.filmId+'/images/posters';
 $('posterHint').textContent='Looking for artwork…';
 $('moreArt').textContent='More posters';
 shelf.replaceChildren();grid.replaceChildren();
 const chosen=c.poster;
 const seen=[];
 function show(path,sample){
  if(!sample||seen.some(prev=>looksSame(prev,sample)))return;
  seen.push(sample);
  const n=seen.length;
  if(n<=5)shelf.append(tile(c,path,n));
  grid.append(tile(c,path,n));
  $('moreArt').textContent=n>5?'All '+n+' posters':'More posters';
 }
 const paths=posterBucket(c.filmId);
 const main=chosen&&await probe(variantURL(chosen));
 if(token!==editionToken)return;
 if(main)show(chosen,main);
 const all=new Set([c.cover,...(await paths),...c.extra,c.poster]);
 all.delete(chosen);all.delete('');
 if(token!==editionToken)return;
 const queue=Array.from(all);
 async function worker(){
  while(queue.length&&token===editionToken){
   const path=queue.shift(),sample=await probe(variantURL(path));
   if(token===editionToken)show(path,sample);
  }
 }
 await Promise.all([worker(),worker(),worker()]);
 if(token!==editionToken)return;
 $('posterHint').textContent=seen.length>1?'':seen.length?'One match. Open More posters to add another.':c.filmId?'No preview available. Try More posters.':'Choose a film or add a TMDB poster.';
}
$('moreArt').onclick=()=>{
 $('posterURL').value='';$('posterResult').textContent='';artDialog.showModal();
};
$('closePosters').onclick=()=>artDialog.close();
function pastedPaths(text){
 const links=text.matchAll(/https:\/\/(?:image\.tmdb\.org|media\.themoviedb\.org|www\.themoviedb\.org)\/t\/p\/[\w-]+(\/[\w-]{5,90}\.(?:jpg|jpeg|png|webp))(?=$|[\s"'<>,?#])/gi);
 return [...new Set(Array.from(links,m=>posterPath(m[1])).filter(Boolean))].slice(0,30);
}
function acceptPosters(e,data){
 if(!data)return;
 const paths=pastedPaths(['text/uri-list','text/plain','text/html'].map(t=>data.getData(t)).join('\n'));
 if(!paths.length){$('posterResult').textContent='Use a TMDB poster image address.';return}
 e.preventDefault();addPosters(paths);
}
async function addPosters(paths){
 const c=card();
 if(!paths.length){$('posterResult').textContent='Use a TMDB poster image address.';return}
 $('posterResult').textContent='Checking artwork…';
 const good=[];
 const queue=paths.slice();
 async function worker(){
  while(queue.length&&artDialog.open&&c===card()){
   const path=queue.shift();
   if(await probe(variantURL(path)))good.push(path);
  }
 }
 await Promise.all([worker(),worker(),worker()]);
 if(!artDialog.open||c!==card())return;
 if(!good.length){$('posterResult').textContent='Could not load the artwork. Try another image address.';return}
 c.extra=[...new Set([...good,...c.extra])].slice(0,50);
 $('posterURL').value='';
 if(good.length===1){pickPoster(c,good[0]);return}
 $('posterResult').textContent='Choose a poster above.';listPosters(c);
}
$('addPoster').onsubmit=e=>{e.preventDefault();addPosters(pastedPaths($('posterURL').value))};
