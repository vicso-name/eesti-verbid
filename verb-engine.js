// ═══════════════════════════════════════════
// verb-engine.js — Verb trainer engine
// Hub → Verb intro → 7 sequential blocks → Mix
// Leitner 3-box per phrase, streakNeeded=3
// ═══════════════════════════════════════════

const SAVE_KEY = 'verbid_v1';
const STREAK_NEEDED = 3;
const TOTAL_BLOCKS = 7;

// ══ HELPERS ══
function $(id){ return document.getElementById(id); }
function shuffle(a){ const b=[...a]; for(let i=b.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]]; } return b; }
function pick(a){ return a[Math.floor(Math.random()*a.length)]; }
function cap(s){ return s.charAt(0).toUpperCase() + s.slice(1); }
function normalize(s){ return String(s||'').toLowerCase().replace(/[?.!,]/g,'').replace(/\s+/g,' ').trim(); }
function showScr(id){ document.querySelectorAll('.screen').forEach(s=>s.classList.remove('active')); $(id).classList.add('active'); }
function showToast(text){ const t=$('toast'); t.textContent=text; t.classList.add('show'); clearTimeout(showToast._t); showToast._t=setTimeout(()=>t.classList.remove('show'),1600); }

// ══ AUDIO ══
let currentAudio = null, audioGen = 0;
function getAudioFile(text){ let n=text.toLowerCase().trim().replace(/[?.!,]/g,'').trim().replace(/[^a-zõäöü0-9\s]/g,'').replace(/\s+/g,'_').trim(); return 'audio/'+n+'.mp3'; }
function playAudio(text){ stopAudio(); const g=++audioGen; return new Promise(r=>{ const a=new Audio(getAudioFile(text)); currentAudio=a; const d=()=>{if(g===audioGen)currentAudio=null;r();}; a.onended=d; a.onerror=d; a.play().catch(d); }); }
function stopAudio(){ if(currentAudio){currentAudio.onended=null;currentAudio.onerror=null;currentAudio.pause();currentAudio=null;} }

// ═══════════════════════════════════════════
// ══ STATE ══
// ═══════════════════════════════════════════
let state = {};  // {verbs: {verbId: {currentBlock, skills:{key:{box,streak,tc,tw}}}}}
let curVerb = null, curBlock = 0, isMixMode = false;
let blockPhrases = [], blockSkills = {};
let correct = 0, wrong = 0, streak = 0, best = 0, qNum = 0, ans = false, curEx = null;

function makeSkill(){ return {box:0, streak:0, tc:0, tw:0}; }

function saveState(){ try{localStorage.setItem(SAVE_KEY,JSON.stringify(state));}catch(e){} }
function loadState(){ try{const r=localStorage.getItem(SAVE_KEY); return r?JSON.parse(r):null;}catch(e){return null;} }

function getVerbState(verbId){
  if(!state.verbs) state.verbs = {};
  if(!state.verbs[verbId]) state.verbs[verbId] = { currentBlock:1, skills:{} };
  return state.verbs[verbId];
}

function isBlockComplete(verbId, blockNum){
  const vs = getVerbState(verbId);
  const verb = VERBS.find(v=>v.id===verbId);
  if(!verb) return false;
  const phrases = generateBlockPhrases(verb, blockNum);
  return phrases.every((_,i)=>{
    const k = `${verbId}:${blockNum}:${i}`;
    return vs.skills[k] && vs.skills[k].box >= 2;
  });
}

function getMaxUnlockedBlock(verbId){
  for(let b=1;b<=TOTAL_BLOCKS;b++){ if(!isBlockComplete(verbId, b)) return b; }
  return TOTAL_BLOCKS + 1; // all done
}

function isVerbComplete(verbId){ return getMaxUnlockedBlock(verbId) > TOTAL_BLOCKS; }

function getCompletedVerbs(){
  return VERBS.filter(v => isVerbComplete(v.id)).map(v => v.id);
}

function getVerbProgress(verbId){
  let done = 0;
  for(let b=1;b<=TOTAL_BLOCKS;b++){ if(isBlockComplete(verbId,b)) done++; }
  return done;
}

// ═══════════════════════════════════════════
// ══ HUB SCREEN ══
// ═══════════════════════════════════════════
function renderHub(){
  showScr('hubScreen');
  const wrap = $('verbGrid'); wrap.innerHTML = '';
  const completed = getCompletedVerbs();
  const PER_TAB = 10;
  const tabCount = Math.ceil(VERBS.length / PER_TAB);

  // Only show tabs if more than 1 tab needed
  if(tabCount > 1){
    const tabBar = document.createElement('div'); tabBar.className = 'hub-tabs';
    const panels = [];
    for(let t = 0; t < tabCount; t++){
      const start = t * PER_TAB + 1;
      const end = Math.min((t + 1) * PER_TAB, VERBS.length);
      const btn = document.createElement('button');
      btn.className = 'hub-tab' + (t === 0 ? ' active' : '');
      btn.textContent = `${start}–${end}`;
      const panel = document.createElement('div');
      panel.className = 'verb-grid';
      panel.style.display = t === 0 ? '' : 'none';
      btn.addEventListener('click', () => {
        tabBar.querySelectorAll('.hub-tab').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        panels.forEach(p => p.style.display = 'none');
        panel.style.display = '';
      });
      tabBar.appendChild(btn);
      panels.push(panel);
      // Fill panel with verb cards
      VERBS.slice(t * PER_TAB, (t + 1) * PER_TAB).forEach(v => {
        panel.appendChild(makeVerbCard(v));
      });
    }
    wrap.appendChild(tabBar);
    panels.forEach(p => wrap.appendChild(p));
  } else {
    // Single tab — no tab bar needed
    const grid = document.createElement('div'); grid.className = 'verb-grid';
    VERBS.forEach(v => grid.appendChild(makeVerbCard(v)));
    wrap.appendChild(grid);
  }

  // Mix card
  if(completed.length >= 2){
    const mix = document.createElement('div');
    mix.className = 'verb-card mix-card';
    mix.style.marginTop = '12px';
    mix.innerHTML = `
      <div class="vc-forms">🔄 Микс</div>
      <div class="vc-ru">${completed.length} глаголов вперемешку</div>
      <div class="vc-progress"><span class="vc-count" style="color:var(--accent)">Играть</span></div>`;
    mix.addEventListener('click', () => startMix());
    wrap.appendChild(mix);
  }
}

function makeVerbCard(v){
  const done = isVerbComplete(v.id);
  const prog = getVerbProgress(v.id);
  const card = document.createElement('div');
  card.className = 'verb-card' + (done ? ' mastered' : '');
  card.innerHTML = `
    <div class="vc-forms">${v.forms.join(' · ')}</div>
    <div class="vc-ru">${v.ru}</div>
    <div class="vc-progress">
      <div class="vc-bar"><div class="vc-bar-fill" style="width:${Math.round(prog / TOTAL_BLOCKS * 100)}%"></div></div>
      <span class="vc-count">${done ? '✓' : `${prog}/${TOTAL_BLOCKS}`}</span>
    </div>`;
  card.addEventListener('click', () => showVerbIntro(v.id));
  return card;
}

// ═══════════════════════════════════════════
// ══ VERB INTRO SCREEN ══
// ═══════════════════════════════════════════
function showVerbIntro(verbId){
  curVerb = VERBS.find(v => v.id === verbId);
  if(!curVerb) return;
  showScr('verbScreen');
  const c = $('verbIntro'); c.innerHTML = '';
  const v = curVerb, vs = getVerbState(v.id);
  const maxBlock = getMaxUnlockedBlock(v.id);

  // Title card
  c.innerHTML = `
    <div class="vi-header card">
      <div class="vi-forms">${v.forms[0]} — ${v.forms[1]} — ${v.forms[2]}</div>
      <div class="vi-meaning">${v.ru} — ${v.ruNote}</div>
    </div>
    <div class="vi-section">
      <div class="study-note"><strong>Спряжение</strong><br><br>
        <span style="font-family:'DM Mono',monospace;font-size:.88rem;">
        ${PRON.map(p=>`${p} <strong>${v.conj[p]}</strong> — ${PRON_RU[p]} ${v.conjRu[p]}`).join('<br>')}
        </span>
      </div>
      <div class="study-note"><strong>Отрицание:</strong> ei ${v.neg}<br><br>
        <span style="font-family:'DM Mono',monospace;font-size:.85rem;">Ma ei ${v.neg} — Я не ${v.conjRu.ma}</span>
      </div>
      <div class="study-note"><strong>Ключевое правило:</strong> ${v.rule}</div>
    </div>
    <div class="vi-blocks" id="verbBlocks"></div>`;

  // Block buttons
  const bw = $('verbBlocks');
  BLOCK_LABELS.forEach(bl => {
    const complete = isBlockComplete(v.id, bl.id);
    const locked = bl.id > maxBlock;
    const active = bl.id === maxBlock;
    const btn = document.createElement('div');
    btn.className = 'block-row' + (complete?' complete':'') + (locked?' locked':'') + (active?' active':'');
    btn.innerHTML = `
      <span class="br-icon">${locked?'🔒':complete?'✓':bl.icon}</span>
      <div class="br-info">
        <div class="br-label">${bl.label}</div>
        <div class="br-desc">${bl.desc}</div>
      </div>`;
    if(!locked) btn.addEventListener('click', () => startBlock(v.id, bl.id));
    bw.appendChild(btn);
  });
}

// ═══════════════════════════════════════════
// ══ GAME FLOW ══
// ═══════════════════════════════════════════
function startBlock(verbId, blockNum){
  curVerb = VERBS.find(v => v.id === verbId);
  curBlock = blockNum; isMixMode = false;
  blockPhrases = generateBlockPhrases(curVerb, blockNum);
  initBlockSkills(verbId, blockNum);
  correct=0;wrong=0;streak=0;best=0;qNum=0;ans=false;curEx=null;
  showScr('gameScreen'); nextQ();
}

function startMix(){
  const completed = getCompletedVerbs();
  if(completed.length < 2) return;
  curVerb = null; curBlock = 0; isMixMode = true;
  blockPhrases = generateMixPhrases(completed);
  blockSkills = {};
  blockPhrases.forEach((_,i) => { blockSkills[`mix:${i}`] = makeSkill(); });
  correct=0;wrong=0;streak=0;best=0;qNum=0;ans=false;curEx=null;
  showScr('gameScreen'); nextQ();
}

function initBlockSkills(verbId, blockNum){
  const vs = getVerbState(verbId);
  blockSkills = {};
  blockPhrases.forEach((_,i) => {
    const k = `${verbId}:${blockNum}:${i}`;
    if(!vs.skills[k]) vs.skills[k] = makeSkill();
    blockSkills[k] = vs.skills[k];
  });
}

function pickPhrase(){
  const entries = Object.entries(blockSkills);
  const box0 = entries.filter(([_,s])=>s.box===0);
  const box1 = entries.filter(([_,s])=>s.box===1);
  if(box0.length){
    const w=[]; box0.forEach(([k,s])=>{const wt=Math.max(1,1+s.tw-s.tc);for(let i=0;i<wt;i++)w.push(k);}); return w[Math.floor(Math.random()*w.length)];
  }
  if(box1.length){
    const w=[]; box1.forEach(([k,s])=>{const wt=Math.max(1,1+s.tw-s.tc);for(let i=0;i<wt;i++)w.push(k);}); return w[Math.floor(Math.random()*w.length)];
  }
  return null; // all mastered
}

function getBlockMastered(){ return Object.values(blockSkills).filter(s=>s.box>=2).length; }
function getBlockTotal(){ return Object.keys(blockSkills).length; }

function nextQ(){
  const sk = pickPhrase();
  if(!sk){ showBlockResult(); return; }
  // Find phrase index
  const parts = sk.split(':');
  const idx = isMixMode ? parseInt(parts[1]) : parseInt(parts[2]);
  const phrase = blockPhrases[idx];
  if(!phrase){ showBlockResult(); return; }
  const box = blockSkills[sk] ? blockSkills[sk].box : 0;
  curEx = makeVerbExercise(phrase, box, blockPhrases);
  curEx._skillKey = sk;
  qNum++; renderEx();
}

function renderEx(){
  ans = false; const ex = curEx;
  const card = $('questionCard');
  card.classList.remove('animate-in'); void card.offsetWidth; card.classList.add('animate-in');
  $('correctReveal').textContent=''; $('nextBtn').style.display='none'; $('qHint').textContent='';
  $('exerciseTypeLabel').textContent = ex.label||'Задание';
  $('qText').textContent = ex.qText||'';
  if(ex.qRu && ex.qRu.length>0){$('qRu').textContent=ex.qRu;$('qRu').style.display='';}else{$('qRu').style.display='none';}
  $('exerciseArea').innerHTML=''; stopAudio(); hideReplayBtn();
  if(ex.type==='choice') renderChoice(ex);
  if(ex.type==='build') renderBuild(ex);
  if(ex.type==='typing') renderTyping(ex);
  if(ex.type==='dictation') renderDictation(ex);
  updStats();
}

// ══ RENDERERS ══
function renderChoice(ex){
  const wrap=document.createElement('div');wrap.className='options';
  ex.options.forEach(opt=>{
    const b=document.createElement('button');b.className='option-btn';b.textContent=opt;b.dataset.value=opt;
    b.addEventListener('click',()=>{if(ans)return;ans=true;const ok=opt===ex.answer;
      wrap.querySelectorAll('.option-btn').forEach(btn=>{btn.disabled=true;if(btn.dataset.value===ex.answer)btn.classList.add('correct-answer');else if(btn===b&&!ok)btn.classList.add('wrong-answer');else btn.classList.add('dimmed');});
      proc(ok);});
    wrap.appendChild(b);});
  $('exerciseArea').appendChild(wrap);
}

function renderBuild(ex){
  $('qText').textContent='Собери предложение:';
  const target=document.createElement('div');target.className='build-target';
  const bank=document.createElement('div');bank.className='word-bank';
  const submit=document.createElement('button');submit.className='build-submit';submit.textContent='Проверить';submit.disabled=true;
  const selected=[];
  ex.bank.forEach((word,index)=>{const chip=document.createElement('span');chip.className='word-chip';chip.textContent=word;chip.dataset.idx=index;
    chip.addEventListener('click',()=>{if(ans||chip.classList.contains('used'))return;chip.classList.add('used');selected.push({word,index});rt();});bank.appendChild(chip);});
  function rt(){target.innerHTML='';submit.disabled=selected.length===0;selected.forEach((item,i)=>{const chip=document.createElement('span');chip.className='word-chip in-target';chip.textContent=item.word;
    chip.addEventListener('click',()=>{if(ans)return;selected.splice(i,1);const o=bank.querySelector(`.word-chip[data-idx="${item.index}"]`);if(o)o.classList.remove('used');rt();});target.appendChild(chip);});}
  submit.addEventListener('click',()=>{if(ans||selected.length===0)return;ans=true;const built=selected.map(i=>i.word).join(' ');const ok=built===ex.answer.join(' ');target.classList.add(ok?'correct':'wrong');
    if(!ok)$('correctReveal').textContent=`Правильно: ${ex.reveal}`;bank.querySelectorAll('.word-chip').forEach(c=>c.style.pointerEvents='none');submit.style.display='none';proc(ok);});
  $('exerciseArea').appendChild(target);$('exerciseArea').appendChild(bank);$('exerciseArea').appendChild(submit);
}

function renderTyping(ex){
  const wrap=document.createElement('div');wrap.className='typing-area';
  const inp=document.createElement('input');inp.type='text';inp.className='typing-input';inp.placeholder='Напиши по-эстонски...';inp.autocomplete='off';inp.spellcheck=false;
  const btn=document.createElement('button');btn.className='typing-submit';btn.textContent='Проверить';
  btn.addEventListener('click',()=>checkTyping(inp,ex,btn));inp.addEventListener('keydown',e=>{if(e.key==='Enter')checkTyping(inp,ex,btn);});
  wrap.appendChild(inp);wrap.appendChild(btn);$('exerciseArea').appendChild(wrap);setTimeout(()=>inp.focus(),80);
}

function checkTyping(inp,ex,btn){
  if(ans)return;const val=normalize(inp.value);if(!val){showToast('Сначала введи ответ');return;}
  ans=true;inp.disabled=true;if(btn)btn.style.display='none';
  const ok=val===normalize(ex.answer);inp.classList.add(ok?'correct':'wrong');
  if(!ok){inp.classList.add('shake');$('correctReveal').textContent=`Правильно: ${ex.reveal}`;}
  proc(ok);
}

function renderDictation(ex){
  $('qRu').style.display='none';const area=$('exerciseArea');
  const playRow=document.createElement('div');playRow.style.cssText='display:flex;align-items:center;gap:12px;margin-bottom:16px;';
  const playBtn=document.createElement('button');playBtn.className='btn btn-secondary';playBtn.style.cssText='width:auto;padding:12px 20px;font-size:1.2rem;';playBtn.textContent='🔊 Послушать';
  let isP=false; playBtn.addEventListener('click',()=>{if(isP)return;isP=true;playBtn.disabled=true;playBtn.style.opacity='0.5';playAudio(ex.audioSentence).then(()=>{isP=false;playBtn.disabled=false;playBtn.style.opacity='1';});});
  playRow.appendChild(playBtn);area.appendChild(playRow);playAudio(ex.audioSentence).catch(()=>{});
  const wrap=document.createElement('div');wrap.className='typing-area';
  const inp=document.createElement('input');inp.type='text';inp.className='typing-input';inp.placeholder='Напиши что услышал(а)...';inp.autocomplete='off';inp.spellcheck=false;
  const btn=document.createElement('button');btn.className='typing-submit';btn.textContent='Проверить';
  btn.addEventListener('click',()=>checkTyping(inp,ex,btn));inp.addEventListener('keydown',e=>{if(e.key==='Enter')checkTyping(inp,ex,btn);});
  wrap.appendChild(inp);wrap.appendChild(btn);area.appendChild(wrap);setTimeout(()=>inp.focus(),80);
}

function showReplayBtn(sentence){hideReplayBtn();const row=document.createElement('div');row.id='audioReplayRow';row.style.cssText='display:flex;align-items:center;justify-content:center;gap:10px;margin-top:10px;';
  const btn=document.createElement('button');btn.className='btn btn-secondary';btn.style.cssText='width:auto;padding:8px 16px;font-size:0.85rem;';btn.textContent='🔊 Послушать';
  btn.addEventListener('click',()=>playAudio(sentence));row.appendChild(btn);$('nextBtn').parentNode.insertBefore(row,$('nextBtn'));}
function hideReplayBtn(){const el=$('audioReplayRow');if(el)el.remove();}

// ══ PROC (Leitner) ══
function proc(ok){
  const sk = curEx._skillKey;
  if(sk && blockSkills[sk]){
    const s = blockSkills[sk];
    if(ok){ s.tc++; s.streak++; if(s.streak>=STREAK_NEEDED && s.box<2){ s.box++; s.streak=0; } }
    else { s.tw++; s.box=0; s.streak=0; }
  }
  if(ok){correct++;streak++;if(streak>best)best=streak;}else{wrong++;streak=0;}
  updStats(); saveState();
  const sentence = curEx._audio||curEx.audioSentence||curEx.reveal||'';
  const allDone = !pickPhrase();
  const nextBtn=$('nextBtn'); nextBtn.textContent = allDone ? 'Завершить' : 'Далее';
  if(sentence){ showReplayBtn(sentence); let shown=false; const show=()=>{if(shown)return;shown=true;nextBtn.style.display='block';}; playAudio(sentence).then(show).catch(show); setTimeout(show,4000); }
  else { nextBtn.style.display='block'; }
}

// ══ STATS ══
function updStats(){
  const answered=correct+wrong; const accuracy=answered?Math.round((correct/answered)*100):0;
  const m=getBlockMastered(),t=getBlockTotal();
  $('correctCount').textContent=correct;$('wrongCount').textContent=wrong;$('streakCount').textContent=streak;$('accuracyCount').textContent=`${accuracy}%`;
  const pct=t>0?Math.round((m/t)*100):0;
  $('progressTitle').textContent=`Освоено ${m} из ${t} фраз`;
  $('progressText').textContent=`${m} / ${t}`;
  $('progressPercent').textContent=`${pct}%`;$('progressFill').style.width=`${pct}%`;
  if(isMixMode){ $('sessionMeta').textContent=`Микс · ${m}/${t} освоено`; }
  else if(curVerb){ const bl=BLOCK_LABELS.find(b=>b.id===curBlock); $('sessionMeta').textContent=`${curVerb.ru} · ${bl?bl.icon+' '+bl.label:''} · ${m}/${t}`; }
}

// ══ RESULTS ══
function showBlockResult(){
  showScr('resultScreen');
  const answered=correct+wrong; const pct=answered?Math.round((correct/answered)*100):0;
  $('resultCorrect').textContent=correct; $('resultWrong').textContent=wrong; $('resultBest').textContent=best;
  $('resultPercent').textContent=`${pct}% точность · ${answered} ответов`;
  setTimeout(()=>{$('resultBarFill').style.width=`${pct}%`;},140);

  if(isMixMode){
    $('resultEmoji').textContent='🔄'; $('resultTitle').textContent='Микс завершён!';
    $('resultSubtitle').textContent=`Отработано ${getCompletedVerbs().length} глаголов`;
  } else if(curVerb){
    const bl = BLOCK_LABELS.find(b=>b.id===curBlock);
    $('resultEmoji').textContent = bl?bl.icon:'✓';
    $('resultTitle').textContent=`${curVerb.ru} · ${bl?bl.label:''}`;
    const nextBlock = curBlock < TOTAL_BLOCKS ? curBlock+1 : null;
    const nextBl = nextBlock ? BLOCK_LABELS.find(b=>b.id===nextBlock) : null;
    if(nextBl && nextBlock <= getMaxUnlockedBlock(curVerb.id)){
      $('resultSubtitle').textContent = `Блок завершён! Следующий: ${nextBl.icon} ${nextBl.label}`;
    } else if(!nextBlock){
      $('resultSubtitle').textContent = `Глагол «${curVerb.forms[0]}» полностью освоен!`;
    } else {
      $('resultSubtitle').textContent = `Блок завершён!`;
    }
    // Next block button
    renderNextBlockBtn();
  }
  saveState();
}

function renderNextBlockBtn(){
  let c=$('resultExtra');
  if(!c){c=document.createElement('div');c.id='resultExtra';c.style.cssText='width:100%;margin-top:8px;';$('homeBtn').parentNode.insertBefore(c,$('homeBtn'));}
  c.innerHTML='';
  if(!curVerb || isMixMode) return;
  const nextBlock = curBlock + 1;
  if(nextBlock <= TOTAL_BLOCKS && nextBlock <= getMaxUnlockedBlock(curVerb.id)){
    const bl = BLOCK_LABELS.find(b=>b.id===nextBlock);
    const btn = document.createElement('button');btn.className='btn btn-primary';btn.style.cssText='margin-bottom:10px;';
    btn.textContent=`${bl.icon} Начать: ${bl.label}`;
    btn.addEventListener('click',()=>startBlock(curVerb.id,nextBlock));
    c.appendChild(btn);
  }
  // Back to verb button
  const btn2 = document.createElement('button');btn2.className='btn btn-secondary';btn2.style.cssText='margin-bottom:10px;';
  btn2.textContent=`← К глаголу «${curVerb.forms[0]}»`;
  btn2.addEventListener('click',()=>showVerbIntro(curVerb.id));
  c.appendChild(btn2);
}

// ══ PAUSE ══
function openPause(){$('pauseModal').classList.add('show');}
function closePause(){$('pauseModal').classList.remove('show');}

// ══ FAQ ══
function openFaq(){$('faqContent').innerHTML=VERB_FAQ_HTML;$('faqModal').classList.add('show');}
function closeFaq(){$('faqModal').classList.remove('show');}

// ══ EVENTS ══
function bindEvents(){
  $('faqBtn').addEventListener('click',openFaq);
  $('faqCloseBtn').addEventListener('click',closeFaq);
  $('faqModal').addEventListener('click',e=>{if(e.target.id==='faqModal')closeFaq();});
  $('pauseBtn').addEventListener('click',openPause);
  $('resumeBtn').addEventListener('click',closePause);
  $('restartBtn').addEventListener('click',()=>{closePause();if(curVerb&&!isMixMode)startBlock(curVerb.id,curBlock);else renderHub();});
  $('pauseHomeBtn').addEventListener('click',()=>{closePause();saveState();renderHub();});
  $('retryBtn').addEventListener('click',()=>{if(curVerb&&!isMixMode)startBlock(curVerb.id,curBlock);else if(isMixMode)startMix();else renderHub();});
  $('homeBtn').addEventListener('click',()=>renderHub());
  $('verbBackBtn').addEventListener('click',()=>renderHub());
  $('nextBtn').addEventListener('click',nextQ);
  $('pauseModal').addEventListener('click',e=>{if(e.target.id==='pauseModal')closePause();});
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape'){
      if($('faqModal').classList.contains('show'))closeFaq();
      else if($('pauseModal').classList.contains('show'))closePause();
      else if($('gameScreen').classList.contains('active'))openPause();
      else if($('verbScreen').classList.contains('active'))renderHub();
    }
    if(e.key==='Enter'&&$('nextBtn').style.display==='block')nextQ();
  });
}

// ══ INIT ══
function init(){
  const saved = loadState();
  if(saved) state = saved;
  if(!state.verbs) state.verbs = {};
  bindEvents(); renderHub();
}