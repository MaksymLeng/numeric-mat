(()=>{
const questions = window.QUESTIONS || [];
const questionIds=new Set(questions.map(q=>q.id));
const STORAGE_PROGRESS='numericTheoryProgress_v1';
const STORAGE_ORDER='numericTheoryOrder_v1';
const state={mode:'cards',index:0,flipped:false,selected:new Set(),checked:false,progress:cleanProgress(safeParse(STORAGE_PROGRESS)),order:questions.map((_,i)=>i)};
const letters='abcdefghijklmnopqrstuvwxyz'.split('');
function $(id){return document.getElementById(id)}
function safeParse(key){try{return JSON.parse(localStorage.getItem(key)||'{}')||{}}catch{localStorage.removeItem(key);return {}}}
function cleanProgress(progress){const cleaned={}; for(const [id,v] of Object.entries(progress||{})){if(questionIds.has(id)&&(v==='known'||v==='repeat'))cleaned[id]=v} if(JSON.stringify(cleaned)!==JSON.stringify(progress||{}))localStorage.setItem(STORAGE_PROGRESS,JSON.stringify(cleaned)); return cleaned}
function saveProgress(){localStorage.setItem(STORAGE_PROGRESS,JSON.stringify(state.progress))}
function esc(s){return String(s??'').replace(/[&<>"]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]))}
function norm(s){return String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[×·⋅]/g,'*').replace(/[−–—]/g,'-').replace(/≤/g,'<=').replace(/≥/g,'>=').replace(/λ/g,'lambda').replace(/μ/g,'mu').replace(/σ/g,'sigma').replace(/∞/g,'inf').replace(/ε/g,'eps').replace(/₂/g,'2').replace(/₁/g,'1').replace(/[{}\s_]/g,'').replace(/\s+/g,'').replace(/∪/g,'u').replace(/∩/g,'n')}
function renderSelects(){
  const topics=[...new Set(questions.map(q=>q.topic))];
  const sources=[...new Set(questions.map(q=>q.source))];
  const topicVal=$('topicFilter').value||'all', sourceVal=$('sourceFilter').value||'all';
  $('topicFilter').innerHTML='<option value="all">Všetky témy</option>'+topics.map(v=>`<option value="${esc(v)}">${esc(v)}</option>`).join('');
  $('sourceFilter').innerHTML='<option value="all">Všetky fotky</option>'+sources.map(v=>`<option value="${esc(v)}">${esc(v)}</option>`).join('');
  $('topicFilter').value=topics.includes(topicVal)?topicVal:'all'; $('sourceFilter').value=sources.includes(sourceVal)?sourceVal:'all';
}
function filtered(){
 const query=norm($('search').value); const topic=$('topicFilter').value; const source=$('sourceFilter').value; const type=$('typeFilter').value;
 return state.order.filter(i=>{const q=questions[i]; const hay=norm([q.question,q.answer,q.explain,q.topic,q.source,(q.options||[]).join(' ')].join(' ')); return (!query||hay.includes(query))&&(topic==='all'||q.topic===topic)&&(source==='all'||q.source===source)&&(type==='all'||q.type===type)})
}
function current(){const arr=filtered(); if(!arr.length)return null; if(state.index>=arr.length)state.index=0; if(state.index<0)state.index=arr.length-1; return questions[arr[state.index]]}
function meta(q){const st=state.progress[q.id]; return `<span class="pill">${esc(q.topic)}</span><span class="pill">${esc(q.source)}</span><span class="pill">${q.type==='fill'?'dopĺňanie':'výber'}</span><span class="pill">${st==='known'?'viem':st==='repeat'?'zopakovať':'nová'}</span>`}
function answerHtml(q,cls='good',title='Odpoveď'){
  let shown=q.answerText||q.answer;
  let options='';
  if(q.type==='choice'){
    shown=q.answer.map(i=>`${letters[i].toUpperCase()}) ${q.options[i]}`).join('\n');
    options='<div class="options">'+optionHtml(q,new Set(q.answer),true,false)+'</div>';
  }
  return `<div class="answerTitle">${esc(title)}</div><span class="formula">${esc(shown)}</span>${options}<div class="small">${esc(q.explain||'')}</div>`
}
function optionHtml(q,selected=new Set(),showCorrect=false,clickable=true){return (q.options||[]).map((o,i)=>{const isSel=selected.has(i), isOk=(q.answer||[]).includes(i); let cls='option'; if(isSel)cls+=' selected'; if(showCorrect&&isOk)cls+=isSel?' correct':' missed'; if(showCorrect&&isSel&&!isOk)cls+=' wrong'; const tag=clickable?'button':'div'; return `<${tag} class="${cls}" data-opt="${i}"><span class="letter">${letters[i]}</span><span>${esc(o)}</span></${tag}>`}).join('')}
function renderStats(){const arr=filtered(), vals=arr.map(i=>state.progress[questions[i].id]); $('totalBadge').textContent=questions.length; $('shownStat').textContent=arr.length; $('knownStat').textContent=vals.filter(v=>v==='known').length; $('repeatStat').textContent=vals.filter(v=>v==='repeat').length; $('currentStat').textContent=arr.length?`${state.index+1}/${arr.length}`:'0/0'; $('progressBar').style.width=arr.length?`${((state.index+1)/arr.length)*100}%`:'0%'}
function renderCards(){renderStats(); const q=current(); if(!q){$('cardQuestion').textContent='Nič sa nenašlo'; $('cardMeta').innerHTML=''; return} $('cardMeta').innerHTML=meta(q); $('cardQuestion').textContent=q.question; $('cardChoiceOptions').classList.toggle('hide', q.type!=='choice'); $('cardChoiceOptions').innerHTML=q.type==='choice'?optionHtml(q,state.flipped?new Set(q.answer):new Set(),state.flipped,false):''; $('cardAnswer').innerHTML=answerHtml(q,'good','Správna odpoveď'); $('cardAnswer').className='answerBox good'+(state.flipped?'':' hide'); $('flipBtn').textContent=state.flipped?'Skryť':'Zobraziť'}
function bindPracticeOptions(q){document.querySelectorAll('#practiceOptions .option').forEach(btn=>btn.onclick=()=>{if(state.checked)return; const i=Number(btn.dataset.opt); if(q.answer.length>1){state.selected.has(i)?state.selected.delete(i):state.selected.add(i)}else{state.selected=new Set([i])} renderPracticeOptions(q,false)})}
function renderPracticeOptions(q,show=false){$('practiceOptions').innerHTML=optionHtml(q,state.selected,show,true); bindPracticeOptions(q)}
function renderPractice(){renderStats(); const q=current(); state.checked=false; state.selected=new Set(); $('practiceResult').className='answerBox hide'; if(!q){$('practiceQuestion').textContent='Nič sa nenašlo'; return} $('practiceMeta').innerHTML=meta(q); $('practiceQuestion').textContent=q.question; $('answerInput').value=''; $('practiceInputWrap').classList.toggle('hide',q.type!=='fill'); $('practiceOptions').classList.toggle('hide',q.type!=='choice'); if(q.type==='choice')renderPracticeOptions(q,false); $('checkBtn').textContent=q.type==='fill'?'Skontrolovať':'Skontrolovať výber'}
function sameSet(a,b){if(a.size!==b.length)return false; return b.every(x=>a.has(x))}
function checkFill(q,input){const n=norm(input); if(!n)return {ok:false,empty:true}; const variants=[q.answer,...(q.aliases||[])].map(norm).filter(Boolean); if(variants.some(v=>n===v||n.includes(v)||(v.includes(n)&&n.length>4)))return {ok:true}; for(const group of (q.contains||[])){const tokens=group.map(norm).filter(Boolean); if(tokens.length&&tokens.every(t=>n.includes(t)))return {ok:true}} return {ok:false}}
function checkPractice(){const q=current(); if(!q)return; let ok=false, title=''; if(q.type==='fill'){const res=checkFill(q,$('answerInput').value); ok=res.ok; title=res.empty?'Zatiaľ prázdne':ok?'✅ Vyzerá správne':'⚠️ Porovnaj s odpoveďou'} else {ok=sameSet(state.selected,q.answer); title=ok?'✅ Správne':'❌ Chyba'; renderPracticeOptions(q,true)} state.progress[q.id]=ok?'known':'repeat'; saveProgress(); $('practiceResult').className='answerBox '+(ok?'good':q.type==='fill'?'warn':'bad'); $('practiceResult').innerHTML=answerHtml(q,ok?'good':'warn',title); state.checked=true; renderStats()}
function revealPractice(){const q=current(); if(!q)return; if(q.type==='choice')renderPracticeOptions(q,true); $('practiceResult').className='answerBox good'; $('practiceResult').innerHTML=answerHtml(q,'good','Správna odpoveď')}
function renderList(){renderStats(); const arr=filtered(); $('list').innerHTML=arr.length?arr.map((idx,n)=>{const q=questions[idx]; return `<article class="item"><div class="meta">${meta(q)}</div><h3>${n+1}. ${esc(q.question)}</h3>${q.type==='choice'?`<div class="options">${optionHtml(q,new Set(q.answer),true,false)}</div>`:''}<div class="answerBox good">${answerHtml(q,'good','Odpoveď')}</div></article>`}).join(''):'<div class="item muted">Nič sa nenašlo</div>'}
function render(){document.querySelectorAll('main').forEach(m=>m.classList.add('hide')); $('cardsMode').classList.toggle('hide',state.mode!=='cards'); $('practiceMode').classList.toggle('hide',state.mode!=='practice'); $('listMode').classList.toggle('hide',state.mode!=='list'); document.querySelectorAll('.tab').forEach(b=>b.classList.toggle('active',b.dataset.mode===state.mode)); if(state.mode==='cards')renderCards(); if(state.mode==='practice')renderPractice(); if(state.mode==='list')renderList()}
function move(delta){const arr=filtered(); if(!arr.length)return; state.index=(state.index+delta+arr.length)%arr.length; state.flipped=false; render()}
function mark(v){const q=current(); if(!q)return; state.progress[q.id]=v; saveProgress(); renderStats(); if(v==='known')move(1); else renderCards()}
function shuffle(){for(let i=state.order.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1)); [state.order[i],state.order[j]]=[state.order[j],state.order[i]]} state.index=0; state.flipped=false; render()}
function resetAll(){state.progress={}; localStorage.removeItem(STORAGE_PROGRESS); localStorage.removeItem(STORAGE_ORDER); state.order=questions.map((_,i)=>i); state.index=0; state.flipped=false; state.selected=new Set(); state.checked=false; $('search').value=''; $('topicFilter').value='all'; $('sourceFilter').value='all'; $('typeFilter').value='all'; render()}
['search','topicFilter','sourceFilter','typeFilter'].forEach(id=>$(id).addEventListener('input',()=>{state.index=0;state.flipped=false;render()}));
document.querySelectorAll('.tab').forEach(b=>b.onclick=()=>{state.mode=b.dataset.mode;state.flipped=false;render()});
$('prevBtn').onclick=()=>move(-1); $('nextBtn').onclick=()=>move(1); $('flipBtn').onclick=()=>{state.flipped=!state.flipped;renderCards()}; $('knownBtn').onclick=()=>mark('known'); $('repeatBtn').onclick=()=>mark('repeat');
$('practicePrev').onclick=()=>move(-1); $('practiceNext').onclick=()=>move(1); $('checkBtn').onclick=checkPractice; $('revealBtn').onclick=revealPractice;
$('shuffleBtn').onclick=shuffle; $('resetBtn').onclick=()=>{if(confirm('Resetovať progres, filtre a poradie?'))resetAll()};
document.addEventListener('keydown',e=>{if(e.target.matches('input,textarea,select'))return; if(e.key==='ArrowRight')move(1); if(e.key==='ArrowLeft')move(-1); if(e.key===' '&&state.mode==='cards'){e.preventDefault();state.flipped=!state.flipped;renderCards()}});
renderSelects(); render();
})();
