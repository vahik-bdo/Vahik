/* Контекстные подсказки читалки и справка в настройках. */
(() => {
  const D = document, B = D.body, R = D.documentElement;
  const KEY = 'hintsDone-v1';
  const VISIT = 'hintCount-v3';
  const preview = window.__hintsPreview === true;
  const touch = matchMedia('(pointer: coarse)').matches;
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const q = selector => D.querySelector(selector);
  const get = (store, key) => { try { return window[store].getItem(key); } catch (_) { return null; } };
  const set = (store, key, value) => { try { window[store].setItem(key, value); } catch (_) {} };
  const done = () => {
    try { return JSON.parse(get('localStorage', KEY) || '{}') || {}; } catch (_) { return {}; }
  };
  function mark(key, value = 1) {
    const state = done();
    state[key] = value;
    set('localStorage', KEY, JSON.stringify(state));
  }

  // Для каждой сцены: название цели, действие на сенсорном экране, действие с мышью.
  const copy = {
    ru: {
      help: 'Подсказки', close: 'Закрыть', exit: 'Выйти', again: 'Запустить обучение', title: 'Что здесь есть',
      com: ['Номер стиха', 'Коснитесь выделенной цифры, чтобы открыть толкование.', 'Нажмите на выделенную цифру, чтобы открыть толкование.'],
      swipe: ['Текст стиха', 'Смахните по тексту. Удерживайте стих, чтобы открыть все действия.'],
      directions: ['Заметка', 'Поделиться', 'Смахните влево для заметки или вправо, чтобы поделиться. Удерживайте стих для всех действий.'],
      like: ['Текст стиха', '', 'Дважды щёлкните по тексту, чтобы сохранить стих в избранном.'],
      rail: ['Левая панель', 'Коснитесь стрелки у края экрана, чтобы открыть панель.', 'Нажмите на стрелку у края экрана, чтобы открыть панель.'],
      cross: ['Крест', 'Коснитесь любой детали креста, чтобы узнать её значение.', 'Нажмите на любую деталь креста, чтобы узнать её значение.'],
      zen: ['Режим чтения', 'Чтобы выйти, трижды быстро коснитесь текста.', 'Чтобы выйти, нажмите Esc.'],
      rows: [
        ['Толкование', 'Коснитесь номера стиха рядом с текстом.', 'Нажмите на номер стиха рядом с текстом.'],
        ['Поделиться', 'Смахните вправо. Для нескольких стихов удерживайте первый, затем коснитесь остальных.', 'Нажмите на текст стиха, затем «Поделиться». Для нескольких стихов выберите их по очереди.'],
        ['Заметка', 'Смахните по стиху влево. Или откройте «Заметки» в меню «Дополнительно» и выберите «Новая заметка».', 'Откройте «Заметки» в меню «Дополнительно» и выберите «Новая заметка».'],
        ['Избранное', 'Дважды коснитесь текста стиха', 'Дважды щёлкните по тексту стиха'],
        ['Режим чтения', 'Чтобы выйти, трижды быстро коснитесь текста.', 'Чтобы выйти, нажмите Esc.'],
        ['Крест', 'Коснитесь детали креста в начале страницы, чтобы прочитать пояснение.', 'Нажмите на деталь креста в начале страницы, чтобы прочитать пояснение.']
      ]
    },
    en: {
      help: 'Hints', close: 'Close', exit: 'Exit', again: 'Start the tour', title: 'What you can do here',
      com: ['Verse number', 'Tap the highlighted number to open the commentary.', 'Click the highlighted number to open the commentary.'],
      swipe: ['Verse text', 'Swipe across a verse. Hold it to see all actions.'],
      directions: ['Add a note', 'Share', 'Swipe left to add a note or right to share the verse.'],
      like: ['Verse text', '', 'Double-click the text to save the verse to your favorites.'],
      rail: ['Left panel', 'Tap the arrow at the edge of the screen to open the panel.', 'Click the arrow at the edge of the screen to open the panel.'],
      cross: ['The cross', 'Tap any detail on the cross to learn what it means.', 'Click any detail on the cross to learn what it means.'],
      zen: ['Reading mode', 'Quickly tap the text three times to exit.', 'Press Esc to exit.'],
      rows: [
        ['Commentary', 'Tap the verse number next to the text.', 'Click the verse number next to the text.'],
        ['Share', 'Swipe right. For multiple verses, hold the first and tap the others.', 'Click the verse text, then Share. Select other verses to include them.'],
        ['Note', 'Swipe left across a verse. You can also open Notes under More options and choose New note.', 'Open Notes under More options and choose New note.'],
        ['Favorites', 'Double-tap the verse text', 'Double-click the verse text'],
        ['Reading mode', 'Quickly tap the text three times to exit.', 'Press Esc to exit.'],
        ['The cross', 'Tap a detail of the cross at the top of the page to learn what it means.', 'Click a detail of the cross at the top of the page to learn what it means.']
      ]
    },
    hy: {
      help: 'Հուշումներ', close: 'Փակել', exit: 'Դուրս գալ', again: 'Սկսել ուղեցույցը', title: 'Ինչ կարող եք անել այստեղ',
      com: ['Համարի թիվը', 'Հպեք ընդգծված թվին՝ մեկնությունը բացելու համար։', 'Սեղմեք ընդգծված թվի վրա՝ մեկնությունը բացելու համար։'],
      swipe: ['Համարի տեքստը', 'Սահեցրեք տեքստի վրայով։ Բոլոր գործողությունների համար սեղմած պահեք համարը։'],
      directions: ['Նշում', 'Կիսվել', 'Սահեցրեք ձախ՝ նշում ավելացնելու, կամ աջ՝ համարով կիսվելու համար։'],
      like: ['Համարի տեքստը', '', 'Կրկնակի սեղմեք տեքստի վրա՝ համարը ընտրյալներում պահելու համար։'],
      rail: ['Ձախ վահանակը', 'Հպեք էկրանի եզրի սլաքին՝ վահանակը բացելու համար։', 'Սեղմեք էկրանի եզրի սլաքի վրա՝ վահանակը բացելու համար։'],
      cross: ['Խաչը', 'Հպեք խաչի որևէ հատվածի՝ դրա իմաստն իմանալու համար։', 'Սեղմեք խաչի որևէ հատվածի վրա՝ դրա իմաստն իմանալու համար։'],
      zen: ['Ընթերցման ռեժիմ', 'Ռեժիմից դուրս գալու համար երեք անգամ արագ հպեք տեքստին։', 'Ռեժիմից դուրս գալու համար սեղմեք Esc։'],
      rows: [
        ['Մեկնություն', 'Հպեք տեքստի կողքի թվին։', 'Սեղմեք տեքստի կողքի թվի վրա։'],
        ['Կիսվել', 'Սահեցրեք աջ։ Մի քանի համար ընտրելու համար սեղմած պահեք առաջինը և հպվեք մյուսներին։', 'Սեղմեք համարի տեքստը, ապա՝ «Կիսվել»։'],
        ['Նշում', 'Սահեցրեք համարի վրայով ձախ։ Կամ «Հավելյալ ընտրանքներ» ընտրացանկում բացեք «Նշումներ» բաժինը և ընտրեք «Նոր նշում»։', '«Հավելյալ ընտրանքներ» ընտրացանկում բացեք «Նշումներ» բաժինը և ընտրեք «Նոր նշում»։'],
        ['Ընտրյալներ', 'Երկու անգամ հպեք համարի տեքստին', 'Երկու անգամ սեղմեք համարի տեքստի վրա'],
        ['Ընթերցման ռեժիմ', 'Դուրս գալու համար երեք անգամ արագ հպեք տեքստին։', 'Դուրս գալու համար սեղմեք Esc։'],
        ['Խաչ', 'Հպեք էջի սկզբում գտնվող խաչի որևէ հատվածի՝ դրա իմաստն իմանալու համար։', 'Սեղմեք էջի սկզբում գտնվող խաչի որևէ հատվածի վրա՝ դրա իմաստն իմանալու համար։']
      ]
    },
    de: {
      help: 'Hinweise', close: 'Schließen', exit: 'Beenden', again: 'Einführung starten', title: 'Was Sie hier tun können',
      com: ['Versnummer', 'Tippen Sie auf die markierte Zahl, um die Auslegung zu öffnen.', 'Klicken Sie auf die markierte Zahl, um die Auslegung zu öffnen.'],
      swipe: ['Verszeile', 'Wischen Sie über den Vers. Halten Sie ihn für alle Aktionen gedrückt.'],
      directions: ['Notiz', 'Teilen', 'Wischen Sie nach links für eine Notiz oder nach rechts zum Teilen.'],
      like: ['Verszeile', '', 'Klicken Sie doppelt auf den Text, um den Vers als Favoriten zu speichern.'],
      rail: ['Linke Leiste', 'Tippen Sie auf den Pfeil am Bildschirmrand, um die Leiste zu öffnen.', 'Klicken Sie auf den Pfeil am Bildschirmrand, um die Leiste zu öffnen.'],
      cross: ['Das Kreuz', 'Tippen Sie auf ein beliebiges Detail des Kreuzes, um seine Bedeutung zu erfahren.', 'Klicken Sie auf ein beliebiges Detail des Kreuzes, um seine Bedeutung zu erfahren.'],
      zen: ['Lesemodus', 'Tippen Sie dreimal schnell auf den Text, um den Lesemodus zu verlassen.', 'Drücken Sie Esc, um den Lesemodus zu verlassen.'],
      rows: [
        ['Auslegung', 'Tippen Sie auf die Versnummer neben dem Text.', 'Klicken Sie auf die Versnummer neben dem Text.'],
        ['Teilen', 'Wischen Sie nach rechts. Für mehrere Verse halten Sie den ersten gedrückt und tippen auf weitere.', 'Klicken Sie auf den Verstext, dann auf „Teilen“.'],
        ['Notiz', 'Wischen Sie nach links über den Vers. Oder öffnen Sie die Notizen unter „Weitere Optionen“ und wählen Sie „Neue Notiz“.', 'Öffnen Sie die Notizen unter „Weitere Optionen“ und wählen Sie „Neue Notiz“.'],
        ['Favoriten', 'Tippen Sie zweimal auf den Verstext', 'Klicken Sie doppelt auf den Verstext'],
        ['Lesemodus', 'Tippen Sie zum Verlassen dreimal schnell auf den Text.', 'Drücken Sie zum Verlassen Esc.'],
        ['Das Kreuz', 'Tippen Sie oben auf der Seite auf ein Detail des Kreuzes, um es zu erkunden.', 'Klicken Sie oben auf der Seite auf ein Detail des Kreuzes, um es zu erkunden.']
      ]
    }
  };
  const text = () => copy[R.lang] || copy.en;
  const action = row => row[touch ? 1 : 2] || row[1];
  const extraCopy = {
    ru:{like:['Текст стиха','Дважды коснитесь выделенного стиха, чтобы сохранить его в избранном.'],dock:['Дополнительно','Откройте меню «Дополнительно» в углу экрана.']},
    en:{like:['Verse text','Double-tap the highlighted verse to save it to your favorites.'],dock:['More options','Open the More options menu in the corner of the screen.']},
    hy:{like:['Համարի տեքստը','Երկու անգամ հպվեք ընդգծված համարին՝ այն ընտրյալներում պահելու համար։'],dock:['Հավելյալ ընտրանքներ','Բացեք էկրանի անկյունում գտնվող «Հավելյալ ընտրանքներ» ընտրացանկը։']},
    de:{like:['Verstext','Tippen Sie zweimal auf den markierten Vers, um ihn als Favoriten zu speichern.'],dock:['Weitere Optionen','Öffnen Sie „Weitere Optionen“ in der Bildschirmecke.']}
  };

  const style = D.createElement('style');
  style.textContent = `
    :is(#hna,#hnt,#hlp){
      --hint-text:#f1eae0;
      --hint-paper:color-mix(in srgb,var(--bg) 88%,var(--head));
      --hint-label:color-mix(in srgb,var(--hint-text) 80%,var(--head));
      --hint-rule:color-mix(in srgb,var(--head) 48%,var(--bg));
      color:var(--hint-text);
    }
    html:is([data-theme="ice"],[data-theme="warm-parchment"]) :is(#hna,#hnt,#hlp){--hint-text:#292522}
    #hna{position:fixed;inset:0;z-index:99990;overflow:hidden;pointer-events:none;
      --hint-ink:color-mix(in srgb,var(--head) 66%,#fff5de);
      padding:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left);
      transition:opacity .32s ease;isolation:isolate}
    #hna.leaving{opacity:0}
    #hna.scroll-paused{visibility:hidden}
    #hna :is(.hna-ring,.hna-caption,.hna-gesture){position:absolute;box-sizing:border-box}
    #hna.leaving .hna-caption{pointer-events:none}
    #hna .hna-ring{border-radius:var(--ring-radius,14px);
      box-shadow:0 0 0 200vmax rgba(8,9,14,.60),0 0 13px color-mix(in srgb,var(--hint-ink) 25%,transparent)}
    #hna .hna-ring::after{content:"";position:absolute;inset:0;border-radius:inherit;border:1.5px solid var(--hint-ink)}
    #hna .hna-ring[data-edge]::after{border-width:1.5px 1.5px 1.5px 0}
    #hna[data-hint="cross"] .hna-ring{box-shadow:none}
    #hna[data-hint="cross"] .hna-ring::after{display:none}
    #hna .hna-cross-light{position:absolute;inset:0;width:100%;height:100%;color:var(--hint-ink)}
    #hna .hna-caption{z-index:2;width:min(344px,calc(100% - 32px));overflow:auto;overscroll-behavior:contain;
      padding:clamp(14px,2.8vw,19px) clamp(16px,3vw,21px);
      border:1px solid var(--hint-rule);border-radius:14px;
      background:linear-gradient(150deg,color-mix(in srgb,var(--hint-paper) 74%,var(--bg)),var(--bg) 82%);
      box-shadow:0 18px 56px rgba(0,0,0,.28);pointer-events:auto}
    #hna .hna-caption::before{content:"";position:absolute;top:0;left:22px;width:44px;height:2px;
      background:var(--hint-label);border-radius:0 0 3px 3px}
    #hna h2,#hnt strong,#hlp h2{margin:0;color:var(--hint-label);
      font:700 clamp(17px,.52rem + 1vw,20px)/1.28 Manrope,'Noto Sans Armenian',system-ui,sans-serif;
      letter-spacing:0;text-wrap:wrap;
      overflow-wrap:anywhere}
    #hna h2,#hlp h2{opacity:1;transform:none;filter:none;padding:0;transition:none}
    #hna .hna-caption h2{padding-inline-end:34px;min-height:30px}
    #hna .hna-dismiss{position:absolute;top:4px;inset-inline-end:4px;width:44px;height:44px;
      display:grid;place-items:center;padding:0;border:0;border-radius:50%;color:var(--hint-label);background:transparent;cursor:pointer}
    #hna .hna-dismiss:hover{background:color-mix(in srgb,var(--head) 12%,transparent)}
    #hna .hna-dismiss:focus-visible{outline:2px solid var(--hint-label);outline-offset:-4px}
    #hna .hna-dismiss svg{width:16px;height:16px;pointer-events:none}

    :is(#hna,#hlp) h2::before,:is(#hna,#hlp) h2::after{display:none}
    #hna p,#hnt p{margin:.42em 0 0;
      font:500 clamp(17px,.59rem + 1.15vw,20px)/1.5 Manrope,'Noto Sans Armenian',system-ui,sans-serif;
      letter-spacing:0;overflow-wrap:anywhere}
    #hna .hna-directions{display:grid;grid-template-columns:1fr 1fr;gap:7px;margin-top:10px;
      font:600 15px/1.3 Manrope,'Noto Sans Armenian',system-ui,sans-serif}
    #hna .hna-directions span{overflow-wrap:anywhere;color:var(--hint-label)}
    #hna .hna-directions span:last-child{text-align:right}
    #hna .hna-directions b{font:700 1.25em/1 system-ui,sans-serif}
    @media(max-height:440px),(max-width:360px){
      #hna .hna-caption{padding:13px 17px}
      #hna p{font-size:17px}
    }
    #hna .hna-arrow{position:absolute;inset:0;width:100%;height:100%;overflow:visible;color:var(--hint-ink);
      filter:drop-shadow(0 1px 1px rgba(0,0,0,.75))}
    #hna .hna-trace{stroke-dasharray:1 1;stroke-dashoffset:0}
    #hna .hna-dash{stroke-dasharray:7 8}
    #hna .hna-gesture{z-index:1;width:38px;height:38px;margin:-19px 0 0 -19px;opacity:0;
      border:1px solid var(--hint-ink);border-radius:50%;
      background:radial-gradient(circle,color-mix(in srgb,var(--hint-ink) 62%,transparent),color-mix(in srgb,var(--hint-ink) 15%,transparent) 75%);
      box-shadow:0 1px 14px #0006}
    #hna:is([data-hint="com"],[data-hint="rail"]) .hna-gesture{width:24px;height:24px;margin:-12px 0 0 -12px}
    #hna .hna-gesture::after{content:"";position:absolute;inset:-1px;border:1px solid var(--hint-ink);border-radius:inherit}
    :is(#hna,#hnt,#hlp) button{
      cursor:pointer;touch-action:manipulation;min-height:46px;padding:8px 21px;border-radius:999px;
      border:1px solid var(--hint-rule);background:var(--hint-paper);color:var(--hint-text);
      font:700 16px/1.2 Manrope,'Noto Sans Armenian',system-ui,sans-serif}
    :is(#hna,#hnt,#hlp) button:focus-visible{outline:2px solid var(--hint-text);outline-offset:3px}
    body:not(.zen) #brReader .br-verse .br-like:focus-visible{opacity:1!important}
    #hna.on :is(.hna-ring,.hna-cross-light){animation:hna-fade .36s ease-out both}
    #hna.on .hna-caption{animation:hna-caption .43s .21s cubic-bezier(.22,1,.36,1) both}
    #hna.on .hna-trace{animation:hna-write .94s calc(.48s - var(--hna-elapsed,0s)) cubic-bezier(.4,.04,.27,1) both}
    #hna.on .hna-head-trace{animation:hna-fade .16s calc(1.42s - var(--hna-elapsed,0s)) ease-out both}
    #hna.on .hna-gesture.tap{animation:hna-tap 1.65s 2s ease-out 2}
    #hna.on .hna-gesture.tap::after{animation:hna-halo 1.65s 2s ease-out 2}
    #hna.on .hna-gesture.swipe{animation:hna-swipe 3.1s 2s ease-in-out 2}
    @keyframes hna-fade{from{opacity:0}to{opacity:1}}
    @keyframes hna-caption{from{opacity:0;transform:translateY(8px);filter:blur(4px)}to{opacity:1;transform:none;filter:none}}
    @keyframes hna-write{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}
    @keyframes hna-halo{0%,100%{opacity:0;transform:scale(1)}20%{opacity:.65}85%{opacity:0;transform:scale(1.22)}}
    @keyframes hna-tap{0%,100%{opacity:0;transform:scale(.7)}22%{opacity:.8;transform:scale(1)}46%{opacity:.54;transform:scale(.78)}74%{opacity:0;transform:scale(1.15)}}
    @keyframes hna-swipe{
      0%,46%,54%,100%{opacity:0;transform:translateX(0)}
      10%,59%{opacity:.9;transform:translateX(0)}
      34%{opacity:.86;transform:translateX(var(--gesture-distance))}
      42%{opacity:0;transform:translateX(var(--gesture-distance))}
      84%{opacity:.86;transform:translateX(calc(-1 * var(--gesture-distance)))}
      94%{opacity:0;transform:translateX(calc(-1 * var(--gesture-distance)))}
    }
    #hnt{position:fixed;inset:auto max(14px,env(safe-area-inset-right)) max(16px,env(safe-area-inset-bottom)) auto;
      z-index:99990;box-sizing:border-box;width:min(370px,calc(100% - 28px));
      display:flex;flex-wrap:wrap;align-items:center;gap:10px;padding:12px 13px 12px 16px;border-radius:18px;
      border:1px solid var(--hint-rule);background:var(--bg);box-shadow:0 12px 36px #0005;
      animation:hna-fade .35s ease-out both}
    #hnt .hnt-body{flex:1 1 150px;min-width:0}
    #hnt .hnt-actions{display:flex;align-items:center;gap:5px;margin-inline-start:auto}
    #hnt p{font:500 16px/1.4 Manrope,'Noto Sans Armenian',system-ui,sans-serif}
    #hnt button{padding-inline:12px}
    #hlp{position:fixed;inset:0;z-index:99995;display:grid;place-items:center;
      padding:max(14px,env(safe-area-inset-top)) max(14px,env(safe-area-inset-right))
      max(14px,env(safe-area-inset-bottom)) max(14px,env(safe-area-inset-left));
      background:rgba(6,7,10,.72);animation:hna-fade .25s ease-out}
    html:has(#hlp),html:has(#hlp) body{overflow:hidden!important;overscroll-behavior:none}
    #hlp .hc{width:min(510px,100%);max-height:100%;min-height:0;overflow:auto;overscroll-behavior:contain;
      box-sizing:border-box;padding:20px;border:1px solid var(--hint-rule);border-radius:22px;background:var(--bg)}
    #hlp dl{margin:0}
    #hlp dt{margin:14px 0 3px;color:var(--hint-label);font:700 17px/1.3 Manrope,'Noto Sans Armenian',system-ui,sans-serif}
    #hlp dd{margin:0;font:500 17px/1.5 Manrope,'Noto Sans Armenian',system-ui,sans-serif}
    #hlp .hf{display:flex;flex-wrap:wrap;gap:8px;justify-content:space-between;margin-top:18px}
    #hna-status{position:fixed;top:0;left:0;width:1px;height:1px;padding:0;overflow:hidden;
      clip-path:inset(50%);white-space:nowrap}
    html.hint-locked,html.hint-locked body{overflow:hidden!important;overscroll-behavior:none;touch-action:none!important}
    html.hint-locked .hna-caption{touch-action:pan-y}
    @media(prefers-reduced-motion:reduce){
      #hna,#hna *,#hna *::after,#hnt,#hlp{animation:none!important;transition:none!important}
      #hna .hna-gesture{display:none}
    }
  `;
  D.head.append(style);

  const status = D.createElement('div');
  status.id = 'hna-status';
  status.setAttribute('role', 'status');
  B.append(status);

  const panels = '#brCommentary.open,#brSearch.open,#brHist.open,#modal.open,#panel.open,#npanel.open,#ppanel.open,#hpanel.open,#rpanel.open,#xp.open,#brPop.open,#dock.open,#fold.open,#lm.open,#crossTip.on,#msBar.on,#hlp,#lpk,#tq,#prayer:not(.off)';
  const panelIds = new Set(['brRail', ...[...panels.matchAll(/#([a-z]+)/gi)].map(([, id]) => id)]);
  function blocked() {
    return B.matches('.tour-on,.msel-on') || q(panels)
      || (q('#brRail.open,#brRail.rc-closing') && q('#brRt')?.getBoundingClientRect().width);
  }

  function calm() {
    if (D.hidden || !B.matches('.br-mode:not(.zen)') || blocked()) return false;
    if (!get('localStorage', 'langChosen')) return false;
    const rail = q('#brRail');
    return !!rail && +getComputedStyle(rail).opacity >= .5;
  }

  const clamp = (value, min, max) => Math.min(Math.max(value, min), max);
  const box = (left, top, width, height) => ({ left, top, width, height, right: left + width, bottom: top + height,
    x: left + width / 2, y: top + height / 2 });
  const overlaps = (a, b) => a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top;
  function viewport() {
    const view = window.visualViewport;
    return box(view?.offsetLeft || 0, view?.offsetTop || 0, view?.width || innerWidth, view?.height || innerHeight);
  }
  const pageElementAt = (x, y) => D.elementsFromPoint(x, y).find(element => !element.closest('#hna'));
  let digitMetrics;
  function numberInk(element, style, fallback) {
    const range = D.createRange();
    range.selectNodeContents(element);
    const bounds = range.getBoundingClientRect();
    if (!bounds.width || !bounds.height) return fallback;
    digitMetrics ||= D.createElement('canvas').getContext('2d');
    if (!digitMetrics) return bounds;
    digitMetrics.font = [style.fontWeight, style.fontSize, style.fontFamily].join(' ');
    const metrics = digitMetrics.measureText(element.textContent.trim());
    if (!metrics.actualBoundingBoxAscent || !metrics.fontBoundingBoxAscent) return bounds;
    const baseline = bounds.top + (bounds.height + metrics.fontBoundingBoxAscent - metrics.fontBoundingBoxDescent) / 2;
    const inkWidth=metrics.actualBoundingBoxLeft + metrics.actualBoundingBoxRight;
    return box(bounds.left+(bounds.width-inkWidth)/2, baseline - metrics.actualBoundingBoxAscent, inkWidth,
      metrics.actualBoundingBoxAscent + metrics.actualBoundingBoxDescent);
  }
  function visibleTarget(candidate, area) {
    const { target: element, key, verse } = candidate;
    if (!element?.isConnected) return null;
    const style = getComputedStyle(element);
    if (style.visibility !== 'visible') return null;
    const r = (key === 'cross' ? element.querySelector('.cross') : element)?.getBoundingClientRect();
    if (!r) return null;
    if (!r.width || !r.height) return null;
    if (verse && (r.top < area.top + 8 || r.bottom > area.bottom - 12 || r.left < area.left || r.right > area.right)) return null;
    const bottomInset = key === 'dock' ? 2 : 10;
    if (r.top < area.top + 7 || r.bottom > area.bottom - bottomInset || r.right <= area.left || r.left >= area.right) return null;
    if (key === 'cross' && getComputedStyle(element.querySelector('.cross')).visibility !== 'visible') return null;
    const ink = key === 'com' ? numberInk(element, style, r) : r;
    const hit = box(ink.left, ink.top, ink.width, ink.height);
    const center = pageElementAt(hit.x, hit.y);
    return element.contains(center) ? hit : null;
  }

  function* candidates() {
    const state = done();
    if (!state.com) {
      for (const number of D.querySelectorAll('#brReader .br-vnum')) yield { key: 'com', target: number };
    }
    for (const key of touch ? ['like','swipe'] : ['like']) {
      if (!state[key]) for (const verse of D.querySelectorAll('#brReader .br-verse')) {
        if (key !== 'like' || !verse.classList.contains('liked')) yield { key, target: verse, verse: true };
      }
    }
    if (!state.rail) yield { key: 'rail', target: q('#brRt') };
    if (!state.dock) yield { key: 'dock', target: q('#dt') };
    if (!state.cross && scrollY < 160) {
      const cross = q('.hero .crossw');
      if (cross?.querySelector('.hs')) yield { key: 'cross', target: cross };
    }
  }

  const rectStyle = (element, rect) => Object.assign(element.style, {
    left: rect.left + 'px', top: rect.top + 'px', width: rect.width + 'px', height: rect.height + 'px'
  });
  function* captionPositions(caption, ring, area, beside) {
    const horizontal = ring.x < area.x ? ['right', 'left'] : ['left', 'right'];
    const vertical = ring.y > area.y ? ['above', 'below'] : ['below', 'above'];
    const sideFirst = beside || ring.x < area.left + area.width * .2;
    const directions = sideFirst ? [horizontal[0], ...vertical, horizontal[1]] : [...vertical, ...horizontal];
    const w = caption.offsetWidth, h = caption.offsetHeight;
    for (const gap of [124, 96, 70, 46, 24]) {
      for (const direction of directions) {
        let left = clamp(ring.x - w / 2, area.left, area.right - w);
        let top = clamp(ring.y - h / 2, area.top, area.bottom - h);
        if (direction === 'right') left = ring.right + gap;
        if (direction === 'left') left = ring.left - gap - w;
        if (direction === 'below') top = ring.bottom + gap;
        if (direction === 'above') top = ring.top - gap - h;
        if (left >= area.left && left + w <= area.right + .5 && top >= area.top && top + h <= area.bottom + .5) {
          yield { ...box(left, top, w, h), direction };
        }
      }
    }
  }

  function arrowShape(svg, caption, ring, area, key, anchor) {
    const { direction } = caption;
    const horizontal = direction === 'left' || direction === 'right';
    const side = direction === 'right' || direction === 'below' ? 1 : -1;
    const anchorY = horizontal && key === 'cross' ? ring.top + ring.height * (244 / 696) : anchor.y;
    const start = horizontal
      ? {x: side === 1 ? caption.left - 5 : caption.right + 5, y: clamp(anchorY, caption.top + 16, caption.bottom - 16)}
      : {x: clamp(anchor.x, caption.left + 16, caption.right - 16), y: side === 1 ? caption.top - 5 : caption.bottom + 5};
    const edge = horizontal ? (side === 1 ? ring.right : ring.left) : (side === 1 ? ring.bottom : ring.top);
    const available = side * ((horizontal ? start.x : start.y) - edge);
    const gap = clamp(available - 10, 14, 22);
    const end = horizontal
      ? {x: (side === 1 ? ring.right : ring.left) + side * gap, y: anchorY}
      : {x: anchor.x, y: (side === 1 ? ring.bottom : ring.top) + side * gap};
    const length = Math.hypot(end.x - start.x, end.y - start.y);
    if (available <= gap || length < 10) return null;
    const x = (end.x - start.x) / length, y = (end.y - start.y) / length;
    const point = (u, v, side) => ({ x: start.x + x * u - y * v * side, y: start.y + y * u + x * v * side });
    const format = p => p.x.toFixed(1) + ' ' + p.y.toFixed(1);
    const preferred = (area.x - start.x) * -y + (area.y - start.y) * x >= 0 ? 1 : -1;
    const loop = [[.16,.05,.32,.55,.52,.43],[.76,.29,.58,-.28,.43,-.04],[.31,.17,.67,.39,.82,.18],[.9,.11,.93,.05,1,0]];
    const arc = [[.28,.28,.72,0,1,0]];
    const probe = D.createElementNS('http://www.w3.org/2000/svg', 'path');
    probe.setAttribute('fill', 'none');
    svg.append(probe);
    const loopFits = length >= 100 && key !== 'com' && key !== 'rail';
    const tail = { x: end.x + (horizontal ? side * length * .22 : 0), y: end.y + (!horizontal ? side * length * .22 : 0) };
    for (const segments of loopFits ? [loop, arc] : [arc]) {
      for (const bend of [preferred, -preferred]) {
        const path = 'M' + format(start) + segments.map(([a,b,c,d,e,f], index) => {
          const scale = Math.min(length, 156);
          const p = point(a * length, b * scale, bend);
          const cp = index === segments.length - 1 ? tail : point(c * length, d * scale, bend);
          const to = point(e * length, f * scale, bend);
          return ' C' + [p, cp, to].map(format).join(' ');
        }).join('');
        // Проверяем дугу и виток, а не только начало и наконечник.
        probe.setAttribute('d', path);
        const pathLength = probe.getTotalLength();
        const samples = Array.from({ length: 25 }, (_, i) => probe.getPointAtLength(pathLength * i / 24));
        if (samples.some(p => p.x < area.left + 5 || p.x > area.right - 5 || p.y < area.top + 5 || p.y > area.bottom - 5)) continue;
        if (samples.slice(1, -1).some(p => overlaps(box(p.x - 2, p.y - 2, 4, 4), caption) ||
          overlaps(box(p.x - 2, p.y - 2, 4, 4), ring))) continue;
        const angle = Math.atan2(end.y - tail.y, end.x - tail.x);
        const size = 10;
        const advance = Math.min(9, gap - 9);
        const tip = { x: end.x + advance * Math.cos(angle), y: end.y + advance * Math.sin(angle) };
        const wing = sign => format({
          x: tip.x - size * Math.cos(angle + sign * .52),
          y: tip.y - size * Math.sin(angle + sign * .52)
        });
        return { path, probe, pathLength, head: 'M' + wing(-1) + ' L' + format(tip) + ' L' + wing(1) };
      }
    }
    probe.remove();
    return null;
  }

  let sceneNumber = 0;
  // Внешний силуэт icons/cross.webp в координатах исходного изображения 380 × 696.
  const crossContour = 'M135 0H247V61H309V166H247V188H380V299H246V469L288 483V593L247 579V696H136V551L95 537V427L136 441V299H0V188H135V166H71V61H135Z';
  function drawCrossSpotlight(svg, hit, mask) {
    const id = mask + '-cross';
    const shape = 'd="' + crossContour + '" transform="translate(' + hit.left + ' ' + hit.top + ') scale(' + hit.width / 380 + ' ' + hit.height / 696 + ')"';
    svg.innerHTML = '<defs><mask id="' + id + '" maskUnits="userSpaceOnUse" x="0" y="0" width="100%" height="100%">'
      + '<rect width="100%" height="100%" fill="white"/>'
      + '<path ' + shape + ' fill="black" stroke="black" stroke-width="3" stroke-linejoin="round" vector-effect="non-scaling-stroke"/>'
      + '</mask></defs><rect width="100%" height="100%" fill="rgba(8,9,14,.60)" mask="url(#' + id + ')"/>'
      + '<path ' + shape + ' fill="none" stroke="currentColor" stroke-opacity=".72" stroke-width="1" stroke-linejoin="round" vector-effect="non-scaling-stroke"/>';
  }
  function drawArrow(svg, shape, dashed, id) {
    const { path, probe, pathLength, head } = shape;
    let line;
    if (dashed) {
      line = '<path class="hna-dash" d="' + path + '" stroke="currentColor" stroke-width="3.5" fill="none"/>';
    } else {
      // Меняем толщину по длине, как у сплошной стрелки из референса.
      const left = [], right = [];
      for (let i = 0; i <= 68; i++) {
        const position = pathLength * i / 68;
        const p = probe.getPointAtLength(position);
        const before = probe.getPointAtLength(Math.max(0, position - .8));
        const after = probe.getPointAtLength(Math.min(pathLength, position + .8));
        const angle = Math.atan2(after.y - before.y, after.x - before.x);
        const radius = 1.35 + 1.15 * Math.pow(1 - i / 68, 1.8);
        const nx = Math.sin(angle) * radius, ny = -Math.cos(angle) * radius;
        left.push((p.x + nx).toFixed(1) + ' ' + (p.y + ny).toFixed(1));
        right.push((p.x - nx).toFixed(1) + ' ' + (p.y - ny).toFixed(1));
      }
      const outline = 'M' + left.join(' L') + ' L' + right.reverse().join(' L') + ' Z';
      line = '<path d="' + outline + '" fill="currentColor" stroke="currentColor" stroke-width=".7" stroke-linejoin="round"/>';
    }
    svg.innerHTML = '<defs><mask id="' + id + '" maskUnits="userSpaceOnUse" x="0" y="0" width="100%" height="100%">'
      + '<path d="' + path + '" class="hna-trace" pathLength="1" stroke="white" stroke-width="11" fill="none" stroke-linecap="butt"/>'
      + '</mask></defs><g stroke-linecap="round" stroke-linejoin="round"><g mask="url(#' + id + ')">' + line + '</g>'
      + '<path class="hna-head-trace" d="' + head + '" stroke="currentColor" stroke-width="3.2" fill="none"/>'
      + '</g>';
  }

  let scene = null, zen = null, help = null, lastScroll = -Infinity;
  let shownThisVisit = Number(get('sessionStorage',VISIT)) || 0;
  let nextHintAt = Infinity;
  let hintTimeout = 0;
  function placeCaption(svg, caption, ring, area, view, key, anchor) {
    const widths = [...new Set([344, 300, 258, 232, 210].map(width => Math.min(width, area.width)))];
    const inset = Math.min(18, (area.width - 180) / 2);
    const inner = box(area.left + inset, area.top + 22, area.width - inset * 2, area.height - 44);
    caption.style.maxHeight = '';
    // Keep the card by its target, with extra breathing room from the screen edges.
    for (const bounds of [inner, area]) {
      for (const width of widths) {
        caption.style.width = Math.min(width, bounds.width) + 'px';
        for (const position of captionPositions(caption, ring, bounds, key === 'cross')) {
          if (overlaps(position, ring)) continue;
          const arrow = arrowShape(svg, position, ring, view, key, anchor);
          if (arrow) return { position, arrow };
        }
      }
    }
    return null;
  }
  function positionScene(current) {
    const { el, target, key } = current;
    const view = viewport();
    const hit = visibleTarget(current, view);
    if (!hit) return false;
    const safe = getComputedStyle(el);
    const area = box(view.left + parseFloat(safe.paddingLeft) + 14, view.top + parseFloat(safe.paddingTop) + 12,
      view.width - parseFloat(safe.paddingLeft) - parseFloat(safe.paddingRight) - 28,
      view.height - parseFloat(safe.paddingTop) - parseFloat(safe.paddingBottom) - 24);
    if (area.width < 180 || area.height < 205) return false;

    const railTab = target.id === 'brRt';
    const railIcon = railTab ? target.querySelector('svg')?.getBoundingClientRect() : null;
    const anchor = railIcon ? box(railIcon.left, railIcon.top, railIcon.width, railIcon.height) : hit;
    let ring = hit, radius = '14px';
    if (key === 'com') {
      const diameter = Math.max(hit.width, hit.height, 12) + 14;
      ring = box(hit.x - diameter / 2, hit.y - diameter / 2, diameter, diameter);
      radius = '999px';
    } else if (key === 'rail' || key === 'dock' || current.verse) {
      radius = getComputedStyle(target).borderRadius;
    } else if (key !== 'cross') {
      ring = box(hit.left - 6, hit.top - 6, hit.width + 12, hit.height + 12);
    }
    const light = el.querySelector('.hna-ring');
    light.toggleAttribute('data-edge', railTab && hit.left <= view.left + 1);
    light.style.setProperty('--ring-radius', radius);
    rectStyle(light, ring);
    const caption = el.querySelector('.hna-caption');
    const svg = el.querySelector('.hna-arrow');
    const viewBox = '0 0 ' + el.clientWidth + ' ' + el.clientHeight;
    svg.setAttribute('viewBox', viewBox);
    const placement = placeCaption(svg, caption, ring, area, view, key, anchor);
    if (!placement) return false;
    if (key === 'cross') {
      const spotlight = el.querySelector('.hna-cross-light');
      spotlight.setAttribute('viewBox', viewBox);
      drawCrossSpotlight(spotlight, hit, current.mask);
    }
    const { position, arrow } = placement;
    caption.style.left = position.left + 'px';
    caption.style.top = position.top + 'px';
    const elapsed = current.startedAt ? Math.round(performance.now() - current.startedAt) : 0;
    svg.style.setProperty('--hna-elapsed', elapsed + 'ms');
    drawArrow(svg, arrow, key !== 'com' && key !== 'rail', current.mask);
    const gesture = el.querySelector('.hna-gesture');
    if (gesture) {
      gesture.style.left = anchor.x + 'px';
      gesture.style.top = anchor.y + 'px';
      gesture.style.setProperty('--gesture-distance', Math.min(114, hit.width / 2 - 16) + 'px');
    }
    return true;
  }

  function approach(top, valid = () => true) {
    const root = D.scrollingElement;
    const goal = clamp(top, 0, Math.max(0, root.scrollHeight - root.clientHeight));
    if (!valid()) return Promise.resolve(false);
    if (Math.abs(goal - scrollY) < 2) return Promise.resolve(true);
    if (reducedMotion.matches) {
      scrollTo({top:goal,behavior:'instant'});
      return Promise.resolve(true);
    }
    scrollTo({top:goal,behavior:'smooth'});
    const deadline = performance.now() + 1100;
    return new Promise(resolve => {
      function check(now) {
        if (!valid() || now > deadline) { resolve(false); return; }
        if (Math.abs(scrollY - goal) < 2) { resolve(true); return; }
        requestAnimationFrame(check);
      }
      requestAnimationFrame(check);
    });
  }

  async function show(candidate, valid = () => true) {
    if (candidate.key === 'swipe' && !touch) return false;
    const el = D.createElement('div');
    el.id = 'hna';
    el.dataset.hint = candidate.key;
    el.innerHTML = '<div class="hna-ring" aria-hidden="true"></div>'
      + (candidate.key === 'cross' ? '<svg class="hna-cross-light" aria-hidden="true" focusable="false"></svg>' : '')
      + '<svg class="hna-arrow" aria-hidden="true" focusable="false"></svg>'
      + (touch && ['com','rail','dock','like','swipe'].includes(candidate.key) ? '<div class="hna-gesture ' + (candidate.key === 'swipe' ? 'swipe' : 'tap') + '" aria-hidden="true"></div>' : '')
      + '<div class="hna-caption"><h2></h2><button type="button" class="hna-dismiss"><svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg></button><p></p>'
      + (candidate.key === 'swipe' ? '<div class="hna-directions" role="group"><span aria-hidden="true"><b>←</b> <span></span></span><span aria-hidden="true"><span></span> <b>→</b></span></div>' : '')
      + '</div>';
    const locale = text();
    const dismiss = el.querySelector('.hna-dismiss');
    const dismissLabel = ({ru:'Завершить обучение',en:'End tutorial',hy:'Ավարտել ուսուցումը',de:'Einführung beenden'})[R.lang] || 'End tutorial';
    dismiss.setAttribute('aria-label',dismissLabel);dismiss.title=dismissLabel;
    dismiss.addEventListener('click',stopTraining);
    const key = candidate.key;
    const extra = extraCopy[R.lang] || extraCopy.en;
    const row = (key !== 'like' || touch ? extra[key] : null) || locale[key];
    const title = row[0];
    const message = action(row);
    el.querySelector('h2').textContent = title;
    el.querySelector('p').textContent = message;
    const directions = el.querySelector('.hna-directions');
    if (directions) {
      directions.setAttribute('aria-label', locale.directions[2]);
      directions.querySelectorAll('span > span').forEach((label, index) => { label.textContent = locale.directions[index]; });
    }
    const current = { ...candidate, el, mask: 'hna-reveal-' + ++sceneNumber, locked: true };
    el.style.visibility = 'hidden';
    B.append(el);
    if (!positionScene(current)) {
      const view = viewport(), hit = visibleTarget(current, view), previousScroll = scrollY;
      let placed = false;
      if (hit && key !== 'rail' && key !== 'dock') {
        const fraction = hit.y < view.y ? .29 : .71;
        const goal = previousScroll + hit.y - (view.top + view.height * fraction);
        placed = await approach(goal, valid) && positionScene(current);
      }
      if (!placed) {
        el.remove();
        return false;
      }
    }
    if (!valid()) { el.remove(); return false; }
    scene = current;
    if (!preview) rememberShown(key);
    setHintLock(true);
    current.scrollTop = scrollY;
    positionScene(current);
    current.startedAt = performance.now();
    el.style.visibility = '';
    el.classList.add('on');
    status.textContent = title + '. ' + (directions ? locale.directions[2] : message);
    el.querySelector('.hna-caption').addEventListener('wheel', event => event.stopPropagation(), { passive: true });
    return true;
  }

  function hideScene(immediate = false) {
    if (!scene) return;
    const { el } = scene;
    scene = null;
    if (!zen) setHintLock(false);
    clearTimeout(hintTimeout);
    hintTimeout=0;
    clearTimeout(scrollTimer);
    scrollTimer = 0;
    status.textContent = '';
    el.inert = true;
    if (immediate || reducedMotion.matches) el.remove();
    else {
      el.classList.add('leaving');
      setTimeout(() => el.remove(), 340);
    }
  }
  function stopTraining() {
    // Cancelling an optional tutorial is not a request to keep interrupting.
    const target=scene?.target;
    nextHintAt=Infinity;
    stopHintPolling();
    hideScene(true);
    if(target?.isConnected&&target.matches('button,a[href],[tabindex]')&&target.getClientRects().length)
      target.focus({preventScroll:true});
    else [q('#mbMore'),q('#brRt'),q('#dt')].find(e=>e&&e.getClientRects().length&&!e.closest('[hidden],[inert]')&&getComputedStyle(e).visibility!=='hidden')?.focus({preventScroll:true});
  }

  function rememberShown(key) {
    mark(key);
    set('sessionStorage', VISIT, ++shownThisVisit);
    nextHintAt = performance.now() + 7000 + Math.random() * 6000;
    if(shownThisVisit>=2)stopHintPolling();
  }
  function allowedButtons(current) {
    const {key,target}=current;
    if (key==='cross') return [...target.querySelectorAll('.hs')];
    if (key==='like') return [...target.querySelectorAll('.br-like')];
    if (key==='swipe') return [];
    return [target];
  }
  function cancelInput(event) {
    if (event.cancelable) event.preventDefault();
    event.stopImmediatePropagation();
  }
  function startHintTimer() {
    if (hintTimeout) return;
    hintTimeout=setTimeout(()=>{
      if (scene) hideScene();
      else if (zen) {hideZen();B.classList.remove('zen');}
    },20000);
  }
  function lockedPointer(event) {
    if (!scene?.locked && !zen || preview && event.target.closest?.('#hintPreviewControls')) return;
    if (event.type==='pointerdown'||event.type==='touchstart'||event.type==='mousedown'||event.type==='click') startHintTimer();
    if (event.type==='contextmenu') { cancelInput(event); return; }
    const target = event.target;
    if (zen) {
      if (!zen.contains(target) && !(touch && target.closest?.('#brReader'))) cancelInput(event);
      return;
    }
    if (scene.el.contains(target)) return;
    const buttons = allowedButtons(scene);
    const allowed = buttons.some(button=>button.contains(target)) ||
      (scene.verse && scene.target.contains(target) && !target.closest?.('button,a'));
    if (scene.key==='swipe' && event.type==='pointerdown' && allowed) scene.pointerId=event.pointerId;
    if (!allowed && !(scene.key==='swipe' && event.type==='pointerup' && scene.pointerId===event.pointerId)) {
      cancelInput(event);
      return;
    }
    if (event.type==='click' && scene.key==='com') hideScene(true);
  }
  const android = R.classList.contains('android');
  const lockOptions = {capture:true,passive:false};
  for (const type of ['pointerdown','pointerup','mousedown','mouseup','touchend','click','dblclick','contextmenu'])
    addEventListener(type,lockedPointer,lockOptions);
  function lockedScroll(event) {
    if (!scene?.locked && !zen || event.target.closest?.('.hna-caption')) return;
    if (event.cancelable) event.preventDefault();
    if (event.type==='wheel') event.stopImmediatePropagation();
  }
  addEventListener('wheel',lockedScroll,lockOptions);
  if (!android) {
    addEventListener('touchstart',lockedPointer,lockOptions);
    addEventListener('touchmove',lockedScroll,lockOptions);
  }
  function setHintLock(locked) {
    R.classList.toggle('hint-locked',locked);
    if (!android) return;
    if (locked) {
      addEventListener('touchstart',lockedPointer,lockOptions);
      addEventListener('touchmove',lockedScroll,lockOptions);
    } else {
      removeEventListener('touchstart',lockedPointer,lockOptions);
      removeEventListener('touchmove',lockedScroll,lockOptions);
    }
  }
  addEventListener('keydown',event=>{
    if (!scene?.locked && !zen || preview && (event.key==='Escape'||event.target.closest?.('#hintPreviewControls'))) return;
    const {key}=event;
    if (key==='Tab') {
      const buttons=zen?[zen.querySelector('button')]:[...allowedButtons(scene),scene.el.querySelector('.hna-dismiss')].filter(Boolean);
      const index=buttons.indexOf(D.activeElement), direction=event.shiftKey?-1:1;
      const next=index<0?(event.shiftKey?buttons.length-1:0):(index+direction+buttons.length)%buttons.length;
      buttons[next]?.focus({preventScroll:true});
      cancelInput(event);
      return;
    }
    if (scene && key==='Escape') { stopTraining();cancelInput(event);return; }
    if (zen && !touch && key==='Escape') return;
    if (key==='Enter'||key===' ') {
      if (zen?.contains(D.activeElement) || scene && (allowedButtons(scene).includes(D.activeElement)||D.activeElement===scene.el.querySelector('.hna-dismiss'))) {startHintTimer();return;}
      cancelInput(event);
    } else if (['Escape','PageUp','PageDown','Home','End','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(key)) cancelInput(event);
  },true);

  const scrollSettle = 160;
  let positionFrame = 0, layoutRetry = 0, scrollTimer = 0;
  function resumeAfterScroll() {
    scrollTimer = 0;
    refreshScene();
  }
  function deferWhileScrolling() {
    const remaining = scrollSettle - (performance.now() - lastScroll);
    if (remaining <= 0) return false;
    if (!scrollTimer) scrollTimer = setTimeout(resumeAfterScroll, Math.ceil(remaining));
    return true;
  }
  function refreshScene() {
    if (!scene || positionFrame || deferWhileScrolling()) return;
    positionFrame = requestAnimationFrame(() => {
      positionFrame = 0;
      if (!scene || deferWhileScrolling()) return;
      if (positionScene(scene)) {
        scene.el.classList.remove('scroll-paused');
        return;
      }
      const remaining = scene.resizeUntil - performance.now();
      if (remaining > 0) {
        if (!layoutRetry) layoutRetry = setTimeout(() => { layoutRetry = 0; refreshScene(); }, remaining + 20);
      } else hideScene();
    });
  }
  function resizeScene() {
    if (!scene) return;
    scene.resizeUntil = performance.now() + 220;
    refreshScene();
  }
  function onScroll() {
    lastScroll = performance.now();
    if (scene?.locked) {
      if (Math.abs(scrollY-scene.scrollTop)>1) scrollTo({top:scene.scrollTop,behavior:'instant'});
      return;
    }
    if (!scene || scrollTimer) return;
    // Пока цель движется, не измеряем DOM и не перестраиваем стрелку.
    scene.el.classList.add('scroll-paused');
    scrollTimer = setTimeout(resumeAfterScroll, scrollSettle);
  }
  addEventListener('resize', resizeScene, { passive: true });
  D.fonts?.addEventListener('loadingdone', refreshScene);
  window.visualViewport?.addEventListener('resize', resizeScene, { passive: true });
  window.visualViewport?.addEventListener('scroll', onScroll, { passive: true });
  addEventListener('scroll', onScroll, { passive: true });

  let approaching = false, hintPoll = 0;
  function stopHintPolling(){if(hintPoll)clearInterval(hintPoll);hintPoll=0}
  function startHintPolling(){if(!preview&&!hintPoll&&shownThisVisit<2&&Number.isFinite(nextHintAt))hintPoll=setInterval(pollHints,500)}
  async function pollHints(){
    if (preview || shownThisVisit>=2 || !Number.isFinite(nextHintAt)){stopHintPolling();return}
    if (approaching || scene || zen) return;
    const now=performance.now();
    if (now-lastScroll<650 || now<nextHintAt || q('#hna') || !calm()) return;
    const view = viewport();
    const initialY = scrollY;
    approaching = true;
    try {
      for (const candidate of candidates()) {
        if (!calm()) break;
        if (!visibleTarget(candidate, view)) continue;
        if (await show(candidate, calm) || Math.abs(scrollY - initialY) > 2) break;
      }
    } finally {
      approaching = false;
    }
  }

  // Засчитываем результат действия, когда читалка действительно изменила состояние.
  new MutationObserver(records => {
    let panelsChanged = false;
    for (const { target } of records) {
      if (target===B || panelIds.has(target.id)) panelsChanged=true;
      if (!scene) continue;
      const key=scene.key;
      if ((key==='swipe' && target===scene.target && target.classList.contains('swfire')) ||
          (key==='like' && target===scene.target && target.classList.contains('liked')) ||
          (key==='com' && target.matches('#brCommentary.open') && q('#brComVerse.on')) ||
          (key==='rail' && target.matches('#brRail.open:not(.rc-closing)')) ||
          (key==='dock' && target.matches('#dock.open')) ||
          (key==='cross' && target.matches('#crossTip.on'))) hideScene(key==='com');
    }
    if (scene && !scene.target.isConnected) hideScene();
    if (!panelsChanged) return;
    updateZenHint();
  }).observe(R, { subtree: true, attributes: true, attributeFilter: ['class'] });

  function showZen() {
    const locale = text();
    const row = locale.zen;
    zen = D.createElement('aside');
    zen.id = 'hnt';
    zen.innerHTML = '<div class="hnt-body"><strong></strong><p></p></div>'
      + '<div class="hnt-actions"><button class="hnt-exit" type="button"></button></div>';
    zen.querySelector('strong').textContent = row[0];
    zen.querySelector('p').textContent = action(row);
    const exit = zen.querySelector('.hnt-exit');
    exit.textContent = locale.exit;
    exit.addEventListener('click', () => {
      B.classList.remove('zen');
      q('#brRt')?.focus({ preventScroll: true });
    });
    B.append(zen);
    if (!preview) rememberShown('zen');
    setHintLock(true);
    status.textContent = row[0] + '. ' + action(row);
  }
  function hideZen() {
    if (!zen) return;
    zen.remove();
    zen = null;
    clearTimeout(hintTimeout);
    hintTimeout=0;
    if (!scene?.locked) setHintLock(false);
    status.textContent = '';
  }
  let wasZen = false, zenReady = false, zenEntry = 0;
  function updateZenHint() {
    if (!preview && Number.isFinite(nextHintAt) && zenReady && B.classList.contains('zen') && !zen && !done().zen && shownThisVisit<2 && !blocked()) showZen();
  }
  new MutationObserver(() => {
    const reading = B.classList.contains('zen');
    if (reading === wasZen) return;
    wasZen = reading;
    clearTimeout(zenEntry);
    if (!reading) {
      zenReady = false;
      hideZen();
      return;
    }
    hideScene();
    if (preview || !Number.isFinite(nextHintAt) || done().zen || shownThisVisit>=2) return;
    zenEntry = setTimeout(() => {
      if (!B.classList.contains('zen')) return;
      zenReady = true;
      updateZenHint();
    }, 650);
  }).observe(B, { attributes: true, attributeFilter: ['class'] });

  function closeHelp(restoreFocus = true) {
    if (!help) return;
    help.remove();
    help = null;
    if (restoreFocus) {
      // The hidden settings trigger cannot receive focus on compact layouts.
      const target=['#mbMore','#bSet','#dt'].map(q).find(e=>e&&e.getClientRects().length&&!e.closest('[inert],[hidden]')&&getComputedStyle(e).visibility!=='hidden');
      target?.focus({ preventScroll: true });
    }
  }
  function openHelp() {
    hideScene();
    closeHelp(false);
    const locale = text();
    help = D.createElement('div');
    help.id = 'hlp';
    help.setAttribute('role', 'dialog');
    help.setAttribute('aria-modal', 'true');
    help.setAttribute('aria-labelledby', 'hlp-title');
    help.innerHTML = '<div class="hc"><h2 id="hlp-title"></h2><dl></dl><div class="hf">'
      + '<button type="button" class="hlp-again"></button><button type="button" class="hlp-close"></button></div></div>';
    help.querySelector('h2').textContent = locale.title;
    const list = help.querySelector('dl');
    for (const row of locale.rows) {
      const term = D.createElement('dt'), description = D.createElement('dd');
      term.textContent = row[0];
      description.textContent = action(row);
      list.append(term, description);
    }
    const close = help.querySelector('.hlp-close'), again = help.querySelector('.hlp-again');
    close.textContent = locale.close;
    close.addEventListener('click', () => closeHelp());
    again.textContent = locale.again;
    again.addEventListener('click', () => {
      try {
        localStorage.removeItem(KEY);
        sessionStorage.removeItem(VISIT);
      } catch (_) {}
      shownThisVisit = 0;
      nextHintAt = performance.now() + 900;
      startHintPolling();
      q('#dock')?.classList.remove('open');
      closeHelp(false);
    });
    help.addEventListener('click', event => { if (event.target === help) closeHelp(); });
    help.addEventListener('wheel', event => event.stopPropagation(), { passive: true });
    help.addEventListener('touchmove', event => {
      if (!event.target.closest('.hc')) event.preventDefault();
    }, { passive: false });
    B.append(help);
    close.focus({ preventScroll: true });
  }

  function addHelpButton() {
    const section = q('#panel section[data-s="view"]');
    if (!section) return;
    let button = q('#bHelp');
    if (!button) {
      button = D.createElement('button');
      button.type = 'button';
      button.className = 'btn';
      button.id = 'bHelp';
      button.innerHTML = '<span class="help-mark" aria-hidden="true">?</span><span class="help-label"></span>';
      button.addEventListener('click', event => {
        event.stopPropagation();
        q('#panel')?.classList.remove('open');
        openHelp();
      });
      section.prepend(button);
    }
    button.querySelector('.help-label').textContent = text().help;
  }
  addHelpButton();
  new MutationObserver(() => {
    addHelpButton();
    hideScene();
    if (help) openHelp();
    if (zen) { hideZen(); showZen(); }
  }).observe(R, { attributes: true, attributeFilter: ['lang'] });

  D.addEventListener('keydown', event => {
    if (event.key === 'Escape' && help) {
      closeHelp();
      event.preventDefault();
      event.stopImmediatePropagation();
    }
    if (event.key === 'Tab' && help) {
      const buttons = help.querySelectorAll('button');
      const inside = help.contains(D.activeElement);
      if (!inside || D.activeElement === buttons[event.shiftKey ? 0 : 1]) {
        event.preventDefault();
        buttons[event.shiftKey ? 1 : 0].focus({ preventScroll: true });
      }
    }
  }, true);
})();
