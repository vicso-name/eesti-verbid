// ═══════════════════════════════════════════
// verbs-data.js — Eesti Verbid course data
// 10 verbs · 7 blocks each · auto-generated phrases
// ═══════════════════════════════════════════

const PRON = ['ma','sa','ta','me','te','nad'];
const PRON_RU = {ma:'я',sa:'ты',ta:'он/она',me:'мы',te:'вы',nad:'они'};

const VERBS = window.VERBS = [
  {
    id:'olema', forms:['olema','olla','olen'], ru:'быть', ruNote:'существовать, являться',
    conj:{ma:'olen',sa:'oled',ta:'on',me:'oleme',te:'olete',nad:'on'},
    conjRu:{ma:'есть (я)',sa:'есть (ты)',ta:'есть (он)',me:'есть (мы)',te:'есть (вы)',nad:'есть (они)'},
    neg:'ole', rule:'olema + существительное или наречие',
    contexts:[{et:'arst',ru:'врач'},{et:'õpetaja',ru:'учитель'},{et:'siin',ru:'здесь'},{et:'kodus',ru:'дома'}],
  },
  {
    id:'tegema', forms:['tegema','teha','teen'], ru:'делать', ruNote:'совершать действие',
    conj:{ma:'teen',sa:'teed',ta:'teeb',me:'teeme',te:'teete',nad:'teevad'},
    conjRu:{ma:'делаю',sa:'делаешь',ta:'делает',me:'делаем',te:'делаете',nad:'делают'},
    neg:'tee', rule:'tegema + объект в партитиве',
    contexts:[{et:'kohvi',ru:'кофе'},{et:'tööd',ru:'работу'},{et:'süüa',ru:'еду'},{et:'sporti',ru:'спорт'}],
  },
  {
    id:'nägema', forms:['nägema','näha','näen'], ru:'видеть', ruNote:'воспринимать зрением',
    conj:{ma:'näen',sa:'näed',ta:'näeb',me:'näeme',te:'näete',nad:'näevad'},
    conjRu:{ma:'вижу',sa:'видишь',ta:'видит',me:'видим',te:'видите',nad:'видят'},
    neg:'näe', rule:'nägema + объект в партитиве',
    contexts:[{et:'sind',ru:'тебя'},{et:'seda',ru:'это'},{et:'maja',ru:'дом'},{et:'merd',ru:'море'}],
  },
  {
    id:'võtma', forms:['võtma','võtta','võtan'], ru:'брать', ruNote:'взять, получить',
    conj:{ma:'võtan',sa:'võtad',ta:'võtab',me:'võtame',te:'võtate',nad:'võtavad'},
    conjRu:{ma:'беру',sa:'берёшь',ta:'берёт',me:'берём',te:'берёте',nad:'берут'},
    neg:'võta', rule:'võtma + объект в партитиве',
    contexts:[{et:'kohvi',ru:'кофе'},{et:'raamatut',ru:'книгу'},{et:'seda',ru:'это'},{et:'taksot',ru:'такси'}],
  },
  {
    id:'oskama', forms:['oskama','osata','oskan'], ru:'уметь', ruNote:'иметь навык, знать как',
    conj:{ma:'oskan',sa:'oskad',ta:'oskab',me:'oskame',te:'oskate',nad:'oskavad'},
    conjRu:{ma:'умею',sa:'умеешь',ta:'умеет',me:'умеем',te:'умеете',nad:'умеют'},
    neg:'oska', rule:'oskama + глагол в da-форме',
    contexts:[{et:'rääkida',ru:'говорить'},{et:'kohvi teha',ru:'делать кофе'},{et:'eesti keelt rääkida',ru:'говорить по-эстонски'},{et:'süüa teha',ru:'готовить'}],
  },
  {
    id:'minema', forms:['minema','minna','lähen'], ru:'идти', ruNote:'двигаться, уходить',
    conj:{ma:'lähen',sa:'lähed',ta:'läheb',me:'läheme',te:'lähete',nad:'lähevad'},
    conjRu:{ma:'иду',sa:'идёшь',ta:'идёт',me:'идём',te:'идёте',nad:'идут'},
    neg:'lähe', rule:'minema + куда (направление)',
    contexts:[{et:'koju',ru:'домой'},{et:'poodi',ru:'в магазин'},{et:'kooli',ru:'в школу'},{et:'tööle',ru:'на работу'}],
  },
  {
    id:'tulema', forms:['tulema','tulla','tulen'], ru:'приходить', ruNote:'прибывать, являться',
    conj:{ma:'tulen',sa:'tuled',ta:'tuleb',me:'tuleme',te:'tulete',nad:'tulevad'},
    conjRu:{ma:'прихожу',sa:'приходишь',ta:'приходит',me:'приходим',te:'приходите',nad:'приходят'},
    neg:'tule', rule:'tulema + откуда / куда',
    contexts:[{et:'koju',ru:'домой'},{et:'siia',ru:'сюда'},{et:'kooli',ru:'в школу'},{et:'Eestist',ru:'из Эстонии'}],
  },
  {
    id:'rääkima', forms:['rääkima','rääkida','räägin'], ru:'говорить', ruNote:'разговаривать',
    conj:{ma:'räägin',sa:'räägid',ta:'räägib',me:'räägime',te:'räägite',nad:'räägivad'},
    conjRu:{ma:'говорю',sa:'говоришь',ta:'говорит',me:'говорим',te:'говорите',nad:'говорят'},
    neg:'räägi', rule:'rääkima + keelt (язык в партитиве)',
    contexts:[{et:'eesti keelt',ru:'по-эстонски'},{et:'inglise keelt',ru:'по-английски'},{et:'vene keelt',ru:'по-русски'},{et:'tõtt',ru:'правду'}],
  },
  {
    id:'sööma', forms:['sööma','süüa','söön'], ru:'есть', ruNote:'принимать пищу',
    conj:{ma:'söön',sa:'sööd',ta:'sööb',me:'sööme',te:'sööte',nad:'söövad'},
    conjRu:{ma:'ем',sa:'ешь',ta:'ест',me:'едим',te:'едите',nad:'едят'},
    neg:'söö', rule:'sööma + еда в партитиве',
    contexts:[{et:'leiba',ru:'хлеб'},{et:'suppi',ru:'суп'},{et:'hommikusööki',ru:'завтрак'},{et:'kala',ru:'рыбу'}],
  },
  {
    id:'jooma', forms:['jooma','juua','joon'], ru:'пить', ruNote:'употреблять напитки',
    conj:{ma:'joon',sa:'jood',ta:'joob',me:'joome',te:'joote',nad:'joovad'},
    conjRu:{ma:'пью',sa:'пьёшь',ta:'пьёт',me:'пьём',te:'пьёте',nad:'пьют'},
    neg:'joo', rule:'jooma + напиток в партитиве',
    contexts:[{et:'kohvi',ru:'кофе'},{et:'teed',ru:'чай'},{et:'vett',ru:'воду'},{et:'mahla',ru:'сок'}],
  },
];

const BLOCK_LABELS = window.BLOCK_LABELS = [
  {id:1, label:'Разогрев',     icon:'🔥', desc:'Базовые формы'},
  {id:2, label:'С контекстом', icon:'📝', desc:'Глагол + дополнение'},
  {id:3, label:'Смена лица',   icon:'👥', desc:'Все местоимения'},
  {id:4, label:'Отрицание',    icon:'🚫', desc:'Ei + глагол'},
  {id:5, label:'Вопросы',      icon:'❓', desc:'Kas + глагол?'},
  {id:6, label:'Диалоги',      icon:'💬', desc:'Вопрос → Ответ'},
  {id:7, label:'Усиление',     icon:'💪', desc:'Микс всех форм'},
];

// ══ PHRASE GENERATION ══
function ph(et, ru){ return { et, ru, words: et.replace(/[?]/g,'').trim().split(/\s+/) }; }

window.generateBlockPhrases = function(verb, blockNum){
  const v = verb, c = v.conj, cr = v.conjRu, ctx = v.contexts, phrases = [];
  if(blockNum === 1){
    PRON.forEach(p => phrases.push(ph(`${cap(p)} ${c[p]}`, `${cap(PRON_RU[p])} ${cr[p]}`)));
  } else if(blockNum === 2){
    ctx.forEach(x => phrases.push(ph(`Ma ${c.ma} ${x.et}`, `Я ${cr.ma} ${x.ru}`)));
  } else if(blockNum === 3){
    [['sa',0],['ta',1],['me',0],['te',2],['nad',1],['ma',3],['sa',2],['ta',3]].forEach(([p,ci]) => {
      if(ctx[ci]) phrases.push(ph(`${cap(p)} ${c[p]} ${ctx[ci].et}`, `${cap(PRON_RU[p])} ${cr[p]} ${ctx[ci].ru}`));
    });
  } else if(blockNum === 4){
    phrases.push(ph(`Ma ei ${v.neg}`, `Я не ${cr.ma}`));
    ctx.slice(0,3).forEach(x => phrases.push(ph(`Ma ei ${v.neg} ${x.et}`, `Я не ${cr.ma} ${x.ru}`)));
    phrases.push(ph(`Ta ei ${v.neg} ${ctx[0].et}`, `Он/Она не ${cr.ta} ${ctx[0].ru}`));
    phrases.push(ph(`Me ei ${v.neg} ${ctx[1].et}`, `Мы не ${cr.me} ${ctx[1].ru}`));
    if(ctx[3]) phrases.push(ph(`Nad ei ${v.neg} ${ctx[3].et}`, `Они не ${cr.nad} ${ctx[3].ru}`));
  } else if(blockNum === 5){
    phrases.push(ph(`Kas sa ${c.sa}`, `Ты ${cr.sa}?`));
    ctx.slice(0,3).forEach(x => phrases.push(ph(`Kas sa ${c.sa} ${x.et}`, `Ты ${cr.sa} ${x.ru}?`)));
    phrases.push(ph(`Kas ta ${c.ta} ${ctx[1].et}`, `Он/Она ${cr.ta} ${ctx[1].ru}?`));
    phrases.push(ph(`Kas te ${c.te} ${ctx[0].et}`, `Вы ${cr.te} ${ctx[0].ru}?`));
  } else if(blockNum === 6){
    phrases.push(ph(`Jah, ma ${c.ma} ${ctx[0].et}`, `Ты ${cr.sa} ${ctx[0].ru}? — Да, я ${cr.ma}`));
    phrases.push(ph(`Ei, ta ei ${v.neg} ${ctx[1].et}`, `Он ${cr.ta} ${ctx[1].ru}? — Нет, не ${cr.ta}`));
    phrases.push(ph(`Jah, me ${c.me} ${ctx[2].et}`, `Вы ${cr.te} ${ctx[2].ru}? — Да, мы ${cr.me}`));
    phrases.push(ph(`Ei, ma ei ${v.neg}`, `Ты ${cr.sa}? — Нет, я не ${cr.ma}`));
  } else if(blockNum === 7){
    phrases.push(ph(`Ma ${c.ma} ${ctx[0].et}`, `Я ${cr.ma} ${ctx[0].ru}`));
    phrases.push(ph(`Ma ei ${v.neg} ${ctx[1].et}`, `Я не ${cr.ma} ${ctx[1].ru}`));
    phrases.push(ph(`Kas sa ${c.sa} ${ctx[2].et}`, `Ты ${cr.sa} ${ctx[2].ru}?`));
    phrases.push(ph(`Ta ${c.ta} ${ctx[0].et}`, `Он/Она ${cr.ta} ${ctx[0].ru}`));
    if(ctx[3]) phrases.push(ph(`Nad ei ${v.neg} ${ctx[3].et}`, `Они не ${cr.nad} ${ctx[3].ru}`));
    phrases.push(ph(`Jah, ma ${c.ma}`, `Да, я ${cr.ma}`));
  }
  return phrases;
};

window.generateMixPhrases = function(completedVerbIds){
  const phrases = [];
  completedVerbIds.forEach(vid => {
    const v = VERBS.find(x => x.id === vid);
    if(!v) return;
    const c = v.conj, cr = v.conjRu, ctx = v.contexts;
    phrases.push(ph(`Ma ${c.ma} ${ctx[0].et}`, `Я ${cr.ma} ${ctx[0].ru}`));
    phrases.push(ph(`Ma ei ${v.neg} ${ctx[1].et}`, `Я не ${cr.ma} ${ctx[1].ru}`));
    phrases.push(ph(`Kas sa ${c.sa} ${ctx[0].et}`, `Ты ${cr.sa} ${ctx[0].ru}?`));
    if(ctx[2]) phrases.push(ph(`Ta ${c.ta} ${ctx[2].et}`, `Он/Она ${cr.ta} ${ctx[2].ru}`));
  });
  return shuffle(phrases);
};

// ══ EXERCISE GENERATION ══
window.makeVerbExercise = function(phrase, box, allPhrases){
  const roll = Math.random();
  let choiceP, buildP, typingP;
  if(box === 0)      { choiceP = 0.55; buildP = 0.70; typingP = 1.0; }
  else if(box === 1) { choiceP = 0.10; buildP = 0.30; typingP = 0.85; }
  else               { choiceP = 0.00; buildP = 0.10; typingP = 0.60; }

  if(roll < choiceP){
    const wrongs = shuffle(allPhrases.filter(p => p.et !== phrase.et)).slice(0,3).map(p => p.et);
    return { type:'choice', label:'Выбери перевод', qText:phrase.ru, qRu:'',
      answer:phrase.et, options:shuffle([phrase.et, ...wrongs]), reveal:phrase.et, _audio:phrase.et };
  }
  if(roll < buildP){
    const dist = [];
    const other = pick(allPhrases.filter(p => p.et !== phrase.et));
    if(other){ const d = other.words.filter(w => !phrase.words.includes(w)); if(d.length) dist.push(pick(d)); }
    const other2 = pick(allPhrases.filter(p => p.et !== phrase.et && p !== other));
    if(other2){ const d = other2.words.filter(w => !phrase.words.includes(w) && !dist.includes(w)); if(d.length) dist.push(pick(d)); }
    return { type:'build', label:'Собери предложение', qRu:phrase.ru,
      answer:phrase.words, bank:shuffle([...phrase.words, ...dist]), reveal:phrase.et, _audio:phrase.et };
  }
  if(roll < typingP){
    return { type:'typing', label:'Переведи на эстонский', qText:'Переведи:', qRu:phrase.ru,
      answer:normalize(phrase.et), reveal:phrase.et, _audio:phrase.et };
  }
  return { type:'dictation', label:'Аудио-диктант', qText:'Послушай и напиши:',
    audioSentence:phrase.et, answer:normalize(phrase.et), reveal:phrase.et };
};

window.VERB_FAQ_HTML = `
  <div style="font-size:.88rem;line-height:1.65;color:var(--text-dim);">
    <div style="margin-bottom:14px;">
      <div style="font-weight:800;color:var(--text);margin-bottom:4px;">🎯 Цель</div>
      Освоить 10 основных эстонских глаголов — спряжение, отрицание, вопросы и контекст. Каждый глагол учится в трёх формах: ma-форма, da-форма, mina-форма.
    </div>
    <div style="margin-bottom:14px;">
      <div style="font-weight:800;color:var(--text);margin-bottom:4px;">📦 7 блоков на глагол</div>
      🔥 Разогрев → 📝 Контекст → 👥 Лица → 🚫 Отрицание → ❓ Вопросы → 💬 Диалоги → 💪 Усиление<br><br>
      <strong>3 верных ответа подряд</strong> на каждую фразу. Ошибка — возврат.
    </div>
    <div style="margin-bottom:14px;">
      <div style="font-weight:800;color:var(--text);margin-bottom:4px;">🔄 Микс</div>
      После 2+ глаголов открывается <strong>Микс</strong> — все выученные глаголы вперемешку.
    </div>
    <div><div style="font-weight:800;color:var(--text);margin-bottom:4px;">💾 Прогресс</div>
      Сохраняется автоматически.
    </div>
  </div>`;
