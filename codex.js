const endpoint='https://graphql.anilist.co';
export const query=`query ($search: String!) { Media(search: $search, type: ANIME) { title { romaji english } episodes genres description(asHtml: false) coverImage { large } siteUrl streamingEpisodes { title url site } } }`;
export async function fetchAnime(search, request=fetch) {
 const response=await request(endpoint,{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify({query,variables:{search}})});
 if(!response.ok) throw Error('AniList returned HTTP '+response.status);
 const result=await response.json();
 if(result.errors?.length || !result.data?.Media) throw Error('No matching anime or API error');
 return result.data.Media;
}
function safeURL(value){try{const u=new URL(value);return u.protocol==='https:'?u.href:null}catch{return null}}
export function mountCodex(root){
 const form=root.querySelector('form'), output=root.querySelector('[data-result]');
 form.addEventListener('submit',async e=>{
 e.preventDefault();const search=form.elements.search.value.trim();if(!search)return;
 const button=form.querySelector('button');button.disabled=true;output.textContent='Retrieving anime data…';
 try{const data=await fetchAnime(search);output.replaceChildren();
 const add=(tag,value)=>{const el=document.createElement(tag);el.textContent=value;output.append(el);return el};
 const cover=safeURL(data.coverImage?.large);if(cover){const img=document.createElement('img');img.src=cover;img.alt='Anime cover';img.className='codex-cover';output.append(img)}
 add('h3',data.title?.english||data.title?.romaji||'Unknown title');add('p',`${data.episodes??'Unknown'} episodes · ${(data.genres||[]).join(', ')}`);
 add('p',(data.description||'No description available').replace(/<[^>]*>/g,''));
 const links=(data.streamingEpisodes||[]).filter(x=>safeURL(x.url));add('h3',`Streaming links (${links.length})`);
 add('small','Availability, episode numbering and English audio are not verified.');
 if(!links.length)add('p','No streaming links returned. Existing playback buttons are unchanged.');
 for(const item of links){const a=add('a',`${item.site||'Streaming'} · ${item.title||'Episode'}`);a.href=safeURL(item.url);a.className='codex-link'}
 const page=safeURL(data.siteUrl);if(page){const a=add('a','View on AniList');a.href=page;a.className='codex-link'}
 }catch(err){output.textContent='Codex unavailable: '+err.message+'. Try again later. Your programming is unchanged.'}finally{button.disabled=false}
 });
}
