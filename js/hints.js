/* Контекстные подсказки читалки и справка в настройках. */
(() => {
  const D = document, B = D.body, R = D.documentElement;
  const KEY = 'hintsDone-v1';
  const PENDING = 'hintPending-v2';
  const touch = matchMedia('(pointer: coarse)').matches;
  const isMac = /Mac/.test(navigator.platform);
  const searchKey = isMac ? '⌘+F' : 'Ctrl+F';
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
      help: 'Подсказки', close: 'Закрыть', exit: 'Выйти', again: 'Показать обучение заново', title: 'Что здесь есть',
      com: ['Номер стиха', 'Коснитесь выделенной цифры, чтобы открыть толкование.', 'Нажмите на выделенную цифру, чтобы открыть толкование.'],
      swipe: ['Текст стиха', 'Проведите пальцем по тексту.'],
      directions: ['Заметка', 'Поделиться', 'Смахните влево для заметки или вправо, чтобы поделиться стихом.'],
      like: ['Текст стиха', '', 'Дважды щёлкните по тексту, чтобы сохранить стих в избранном.'],
      rail: ['Левая панель', 'Коснитесь стрелки у края экрана, чтобы открыть панель.', 'Нажмите на стрелку у края экрана, чтобы открыть панель.'],
      find: ['Лупа в левой панели', 'Коснитесь лупы, чтобы открыть поиск. Здесь же есть режим чтения и сравнение переводов.', 'Нажмите на лупу или {key}, чтобы открыть поиск. Здесь же есть режим чтения и сравнение переводов.'],
      cross: ['Крест', 'Коснитесь любой детали креста, чтобы узнать её значение.', 'Нажмите на любую деталь креста, чтобы узнать её значение.'],
      zen: ['Режим чтения', 'Чтобы выйти, трижды быстро коснитесь текста.', 'Чтобы выйти, нажмите Esc.'],
      rows: [
        ['Толкование', 'Коснитесь номера стиха рядом с текстом.', 'Нажмите на номер стиха рядом с текстом.'],
        ['Поделиться', 'Смахните по стиху вправо или коснитесь значка «Поделиться» у стиха.', 'Нажмите на значок «Поделиться» у стиха.'],
        ['Заметка', 'Смахните по стиху влево. Или откройте «Заметки» в меню ⋯ и выберите «Новая заметка».', 'Откройте «Заметки» в меню ⋯ и выберите «Новая заметка».'],
        ['Избранное', 'Дважды коснитесь текста стиха. Сохранённые стихи находятся под значком сердца в меню ⋯.', 'Дважды щёлкните по тексту стиха. Сохранённые стихи находятся под значком сердца в меню ⋯.'],
        ['Поиск и режим чтения', 'Найдите лупу и значок глаза в панели слева. Чтобы выйти из режима чтения, трижды быстро коснитесь текста.', 'Найдите лупу и значок глаза в панели слева. {key} открывает поиск. Esc выключает режим чтения.'],
        ['Крест', 'Коснитесь детали креста в начале страницы, чтобы прочитать пояснение.', 'Нажмите на деталь креста в начале страницы, чтобы прочитать пояснение.']
      ]
    },
    en: {
      help: 'Hints', close: 'Close', exit: 'Exit', again: 'Show the tour again', title: 'What you can do here',
      com: ['Verse number', 'Tap the number to open the commentary.', 'Click the number to open the commentary.'],
      swipe: ['Verse text', 'Swipe across the verse text.'],
      directions: ['Add a note', 'Share', 'Swipe left to add a note or right to share the verse.'],
      like: ['Verse text', '', 'Double-click the text to save the verse to your favorites.'],
      rail: ['Left panel', 'Tap the arrow at the edge of the screen to open the panel.', 'Click the arrow at the edge of the screen to open the panel.'],
      find: ['Magnifier in the left panel', 'Tap the magnifier to search. This panel also has reading mode and translation comparison.', 'Click the magnifier or press {key} to search. This panel also has reading mode and translation comparison.'],
      cross: ['The cross', 'Tap any detail on the cross to learn what it means.', 'Click any detail on the cross to learn what it means.'],
      zen: ['Reading mode', 'Quickly tap the text three times to exit.', 'Press Esc to exit.'],
      rows: [
        ['Commentary', 'Tap the verse number next to the text.', 'Click the verse number next to the text.'],
        ['Share', 'Swipe right across a verse or tap its share icon.', 'Click the share icon by a verse.'],
        ['Note', 'Swipe left across a verse. You can also open Notes in the ⋯ menu and choose New note.', 'Open Notes in the ⋯ menu and choose New note.'],
        ['Favorites', 'Double-tap the verse text. Find saved verses under the heart in the ⋯ menu.', 'Double-click the verse text. Find saved verses under the heart in the ⋯ menu.'],
        ['Search and reading mode', 'Look for the magnifier and the eye in the left panel. To leave reading mode, quickly tap the text three times.', 'Look for the magnifier and the eye in the left panel. Press {key} to search and Esc to leave reading mode.'],
        ['The cross', 'Tap a detail of the cross at the top of the page to learn what it means.', 'Click a detail of the cross at the top of the page to learn what it means.']
      ]
    },
    hy: {
      help: 'Հուշումներ', close: 'Փակել', exit: 'Դուրս գալ', again: 'Կրկին ցուցադրել ուղեցույցը', title: 'Ինչ կարող եք անել այստեղ',
      com: ['Համարի թիվը', 'Հպեք թվին՝ մեկնությունը բացելու համար։', 'Սեղմեք թվի վրա՝ մեկնությունը բացելու համար։'],
      swipe: ['Համարի տեքստը', 'Սահեցրեք համարի տեքստի վրայով։'],
      directions: ['Նշում', 'Կիսվել', 'Սահեցրեք ձախ՝ նշում ավելացնելու, կամ աջ՝ համարով կիսվելու համար։'],
      like: ['Համարի տեքստը', '', 'Կրկնակի սեղմեք տեքստի վրա՝ համարը ընտրյալներում պահելու համար։'],
      rail: ['Ձախ վահանակը', 'Հպեք էկրանի ձախ եզրի սլաքին՝ վահանակը բացելու համար։', 'Սեղմեք էկրանի ձախ եզրի սլաքի վրա՝ վահանակը բացելու համար։'],
      find: ['Խոշորացույցը ձախ վահանակում', 'Հպեք խոշորացույցին՝ որոնումը բացելու համար։ Այստեղ են նաև ընթերցման ռեժիմը և թարգմանությունների համեմատումը։', 'Սեղմեք խոշորացույցի վրա կամ օգտագործեք {key}՝ որոնումը բացելու համար։ Այստեղ են նաև ընթերցման ռեժիմը և թարգմանությունների համեմատումը։'],
      cross: ['Խաչը', 'Հպեք խաչի որևէ հատվածի՝ դրա իմաստն իմանալու համար։', 'Սեղմեք խաչի որևէ հատվածի վրա՝ դրա իմաստն իմանալու համար։'],
      zen: ['Ընթերցման ռեժիմ', 'Ռեժիմից դուրս գալու համար երեք անգամ արագ հպեք տեքստին։', 'Ռեժիմից դուրս գալու համար սեղմեք Esc։'],
      rows: [
        ['Մեկնություն', 'Հպեք տեքստի կողքի թվին։', 'Սեղմեք տեքստի կողքի թվի վրա։'],
        ['Կիսվել', 'Սահեցրեք համարի վրայով աջ կամ հպեք կիսվելու պատկերակին։', 'Սեղմեք համարի կողքի կիսվելու պատկերակի վրա։'],
        ['Նշում', 'Սահեցրեք համարի վրայով ձախ։ Կամ ⋯ ընտրացանկում բացեք «Նշումներ» բաժինը և ընտրեք «Նոր նշում»։', '⋯ ընտրացանկում բացեք «Նշումներ» բաժինը և ընտրեք «Նոր նշում»։'],
        ['Ընտրյալներ', 'Երկու անգամ հպեք համարի տեքստին։ Պահած համարները կգտնեք ⋯ ընտրացանկում՝ սրտի պատկերակի տակ։', 'Կրկնակի սեղմեք համարի տեքստի վրա։ Պահած համարները կգտնեք ⋯ ընտրացանկում՝ սրտի պատկերակի տակ։'],
        ['Որոնում և ընթերցման ռեժիմ', 'Ձախ վահանակում գտեք խոշորացույցի և աչքի պատկերակները։ Ընթերցման ռեժիմից դուրս գալու համար երեք անգամ արագ հպեք տեքստին։', 'Ձախ վահանակում գտեք խոշորացույցի և աչքի պատկերակները։ Սեղմեք {key}՝ որոնումը բացելու, Esc՝ ընթերցման ռեժիմից դուրս գալու համար։'],
        ['Խաչ', 'Հպեք էջի սկզբում գտնվող խաչի որևէ հատվածի՝ դրա իմաստն իմանալու համար։', 'Սեղմեք էջի սկզբում գտնվող խաչի որևէ հատվածի վրա՝ դրա իմաստն իմանալու համար։']
      ]
    },
    de: {
      help: 'Hinweise', close: 'Schließen', exit: 'Beenden', again: 'Einführung erneut zeigen', title: 'Was Sie hier tun können',
      com: ['Versnummer', 'Tippen Sie auf die Nummer, um die Auslegung zu öffnen.', 'Klicken Sie auf die Nummer, um die Auslegung zu öffnen.'],
      swipe: ['Verszeile', 'Wischen Sie über den Verstext.'],
      directions: ['Notiz', 'Teilen', 'Wischen Sie nach links für eine Notiz oder nach rechts zum Teilen.'],
      like: ['Verszeile', '', 'Klicken Sie doppelt auf den Text, um den Vers als Favoriten zu speichern.'],
      rail: ['Linke Leiste', 'Tippen Sie auf den Pfeil am Bildschirmrand, um die Leiste zu öffnen.', 'Klicken Sie auf den Pfeil am Bildschirmrand, um die Leiste zu öffnen.'],
      find: ['Lupe in der linken Leiste', 'Tippen Sie auf die Lupe. Hier finden Sie auch den Lesemodus und den Übersetzungsvergleich.', 'Klicken Sie auf die Lupe oder drücken Sie {key}. Hier finden Sie auch den Lesemodus und den Übersetzungsvergleich.'],
      cross: ['Das Kreuz', 'Tippen Sie auf ein beliebiges Detail des Kreuzes, um seine Bedeutung zu erfahren.', 'Klicken Sie auf ein beliebiges Detail des Kreuzes, um seine Bedeutung zu erfahren.'],
      zen: ['Lesemodus', 'Tippen Sie dreimal schnell auf den Text, um den Lesemodus zu verlassen.', 'Drücken Sie Esc, um den Lesemodus zu verlassen.'],
      rows: [
        ['Auslegung', 'Tippen Sie auf die Versnummer neben dem Text.', 'Klicken Sie auf die Versnummer neben dem Text.'],
        ['Teilen', 'Wischen Sie nach rechts über den Vers oder tippen Sie auf das Teilen-Symbol.', 'Klicken Sie auf das Teilen-Symbol neben dem Vers.'],
        ['Notiz', 'Wischen Sie nach links über den Vers. Oder öffnen Sie die Notizen im Menü ⋯ und wählen Sie „Neue Notiz“.', 'Öffnen Sie die Notizen im Menü ⋯ und wählen Sie „Neue Notiz“.'],
        ['Favoriten', 'Tippen Sie zweimal auf den Verstext. Gespeicherte Verse finden Sie unter dem Herz im Menü ⋯.', 'Klicken Sie doppelt auf den Verstext. Gespeicherte Verse finden Sie unter dem Herz im Menü ⋯.'],
        ['Suche und Lesemodus', 'Lupe und Auge sind in der linken Leiste. Tippen Sie dreimal schnell auf den Text, um den Lesemodus zu verlassen.', 'Lupe und Auge sind in der linken Leiste. Mit {key} öffnen Sie die Suche. Mit Esc verlassen Sie den Lesemodus.'],
        ['Das Kreuz', 'Tippen Sie oben auf der Seite auf ein Detail des Kreuzes, um es zu erkunden.', 'Klicken Sie oben auf der Seite auf ein Detail des Kreuzes, um es zu erkunden.']
      ]
    }
  };
  const text = () => copy[R.lang] || copy.en;
  const action = row => (row[touch ? 1 : 2] || row[1]).replace('{key}', searchKey);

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
    #hna.on .hna-head-trace{animation:hna-write .23s calc(1.35s - var(--hna-elapsed,0s)) ease-out both}
    #hna.on .hna-solid-head{animation:hna-fade .2s calc(1.39s - var(--hna-elapsed,0s)) ease-out both}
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
    #hlp .hc{width:min(510px,100%);max-height:100%;min-height:0;overflow:auto;overscroll-behavior:contain;
      box-sizing:border-box;padding:20px;border:1px solid var(--hint-rule);border-radius:22px;background:var(--bg)}
    #hlp dl{margin:0}
    #hlp dt{margin:14px 0 3px;color:var(--hint-label);font:700 17px/1.3 Manrope,'Noto Sans Armenian',system-ui,sans-serif}
    #hlp dd{margin:0;font:500 17px/1.5 Manrope,'Noto Sans Armenian',system-ui,sans-serif}
    #hlp .hf{display:flex;flex-wrap:wrap;gap:8px;justify-content:space-between;margin-top:18px}
    #hna-status{position:fixed;top:0;left:0;width:1px;height:1px;padding:0;overflow:hidden;
      clip-path:inset(50%);white-space:nowrap}
    #hna .hna-bk{position:absolute;pointer-events:auto;touch-action:none}
    #hna .hna-go{margin:.65em 0 0;color:var(--hint-label);font:600 15px/1.35 Manrope,'Noto Sans Armenian',system-ui,sans-serif;opacity:.92}
    #hna.ok :is(p,.hna-go,.hna-directions){display:none}
    #hna.ok :is(.hna-arrow,.hna-gesture,.hna-skip){opacity:0;transition:opacity .25s}
    #hna.ok h2{color:#7fe3a0}
    #hna.ok .hna-ring{box-shadow:0 0 0 200vmax rgba(8,9,14,.60),0 0 22px #7fe3a099}
    #hna.ok .hna-ring::after{border-color:#7fe3a0}
    #hna[data-hint=\"cross\"].ok .hna-cross-light{color:#7fe3a0}
    #hna .hna-skip{position:absolute;z-index:3;left:50%;bottom:calc(env(safe-area-inset-bottom,0px) + 12px);transform:translateX(-50%);\
      pointer-events:auto;overflow:hidden;min-height:44px;padding:6px 18px;font-size:14px;opacity:0;visibility:hidden;transition:opacity .5s;\
      -webkit-user-select:none;user-select:none;-webkit-touch-callout:none;touch-action:none}
    #hna .hna-skip.show{opacity:.88;visibility:visible}
    #hna .hna-skip::after{content:\"\";position:absolute;left:0;top:0;bottom:0;width:0;background:color-mix(in srgb,var(--hint-ink) 38%,transparent)}
    #hna .hna-skip.hold::after{width:100%;transition:width 1.5s linear}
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

  const panels = '#brCommentary.open,#brSearch.open,#brHist.open,#modal.open,#panel.open,#npanel.open,#ppanel.open,#hpanel.open,#rpanel.open,#xp.open,#brPop.open,#dock.open,#fold.open,#lm.open,#crossTip.on,#msBar.on,#hlp,#pfm,#lpk,#tq,#prayer:not(.off)';
  const compactRail = () => !!q('#brRt')?.getBoundingClientRect().width;
  function blocked() {
    return B.matches('.tour-on,.msel-on') || q(panels) || (compactRail() && q('#brRail.open,#brRail.rc-closing'));
  }

  function calm() {
    if (D.hidden || !B.matches('.br-mode:not(.zen)') || blocked()) return false;
    if (!get('localStorage', 'tourDone') || !get('localStorage', 'langChosen')) return false;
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
    return box(bounds.left - metrics.actualBoundingBoxLeft, baseline - metrics.actualBoundingBoxAscent,
      metrics.actualBoundingBoxLeft + metrics.actualBoundingBoxRight,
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
    if (verse) {
      const line = parseFloat(style.lineHeight) || 32;
      const top = r.top + Math.ceil(Math.max(0, area.top + 22 - r.top) / line) * line;
      const bottom = Math.min(r.bottom, area.bottom - 84);
      const height = Math.min(Math.min(2, Math.floor((bottom - top + 1) / line)) * line, r.bottom - top);
      const width = Math.min(r.width, area.width - 36);
      if (height <= 0 || width < 100) return null;
      const left = clamp(r.left + (r.width - width) / 2, area.left + 18, area.right - 18 - width);
      const strip = box(left, top, width, height);
      return element.contains(pageElementAt(strip.x, strip.y)) ? strip : null;
    }
    if (r.top < area.top + 7 || r.bottom > area.bottom - 10 || r.right <= area.left || r.left >= area.right) return null;
    if (key === 'cross' && getComputedStyle(element.querySelector('.cross')).visibility !== 'visible') return null;
    const ink = key === 'com' ? numberInk(element, style, r) : r;
    const hit = box(ink.left, ink.top, ink.width, ink.height);
    return element.contains(pageElementAt(hit.x, hit.y)) ? hit : null;
  }

  function* candidates(only) {
    const state = only ? { com: 1, swipe: 1, like: 1, rail: 1, cross: 1, [only]: 0 } : done();
    if (!state.com) {
      for (const number of D.querySelectorAll('#brReader .br-vnum')) yield { key: 'com', target: number };
    }
    const verseKey = touch ? 'swipe' : 'like';
    if (!state[verseKey] && state.com) {
      for (const verse of D.querySelectorAll('#brReader .br-verse .br-vtext')) {
        if (touch || !verse.closest('.liked')) yield { key: verseKey, target: verse, verse: true };
      }
    }
    if (!state.rail && state.com) {
      yield { key: 'rail', target: q('#brRt') };
      yield { key: 'rail', titleKey: 'find', target: q('#brRb [data-a="find"]') };
    }
    if (!state.cross && state.com && scrollY < 160) {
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
    const gap = 3;
    const end = horizontal
      ? {x: (side === 1 ? ring.right : ring.left) + side * gap, y: anchorY}
      : {x: anchor.x, y: (side === 1 ? ring.bottom : ring.top) + side * gap};
    const length = Math.hypot(end.x - start.x, end.y - start.y);
    if (length < 14) return null;
    const x = (end.x - start.x) / length, y = (end.y - start.y) / length;
    const point = (u, v, side) => ({ x: start.x + x * u - y * v * side, y: start.y + y * u + x * v * side });
    const format = p => p.x.toFixed(1) + ' ' + p.y.toFixed(1);
    const preferred = (area.x - start.x) * -y + (area.y - start.y) * x >= 0 ? 1 : -1;
    const loop = [[.16,.05,.32,.55,.52,.43],[.76,.29,.58,-.28,.43,-.04],[.31,.17,.67,.39,.82,.18],[.9,.11,.93,.05,1,0]];
    const arc = [[.28,.28,.72,0,1,0]];
    const probe = D.createElementNS('http://www.w3.org/2000/svg', 'path');
    probe.setAttribute('fill', 'none');
    svg.append(probe);
    const loopFits = length >= 100;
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
        const size = Math.min(12, length * .42);
        const wing = sign => format({
          x: end.x - size * Math.cos(angle + sign * .52),
          y: end.y - size * Math.sin(angle + sign * .52)
        });
        return { path, probe, pathLength, head: 'M' + wing(-1) + ' L' + format(end) + ' L' + wing(1) };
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
      + '<path d="' + path + '" class="hna-trace" pathLength="1" stroke="white" stroke-width="11" fill="none" stroke-linecap="round"/>'
      + '</mask></defs><g stroke-linecap="round" stroke-linejoin="round"><g mask="url(#' + id + ')">' + line + '</g>'
      + (dashed ? '<path class="hna-solid-head" d="' + head + ' Z" fill="currentColor"/>'
        : '<path class="hna-trace hna-head-trace" pathLength="1" d="' + head + '" stroke="currentColor" stroke-width="3.2" fill="none"/>')
      + '</g>';
  }

  const extra = {
    ru: { go: 'Выполните это — и подсказка закроется.', ok: 'Отлично!', skip: 'Пропустить · удерживайте', tryIt: 'Попробовать подсказки' },
    en: { go: 'Try it — the hint closes when you do.', ok: 'Well done!', skip: 'Skip · press and hold', tryIt: 'Try the hints' },
    hy: { go: 'Կատարեք՝ հուշումը կփակվի։', ok: 'Գերազանց է։', skip: 'Բաց թողնել · պահեք', tryIt: 'Փորձել հուշումները' },
    de: { go: 'Probieren Sie es – dann schließt sich der Hinweis.', ok: 'Sehr gut!', skip: 'Überspringen · gedrückt halten', tryIt: 'Hinweise ausprobieren' }
  };
  const XT = () => extra[R.lang] || extra.en;
  let scene = null, zen = null, help = null, engaged = 0, lastScroll = -Infinity, sessionShown = false, testQ = null, testMiss = 0;
  let pending = get('sessionStorage', PENDING) || '';
  function placeCaption(svg, caption, ring, area, view, key, anchor) {
    const widths = [...new Set([344, 300, 258, 232, 210].map(width => Math.min(width, area.width)))];
    caption.style.maxHeight = area.height + 'px';
    // Подбираем место, не перекрывая выделенный элемент.
    for (const width of widths) {
      caption.style.width = width + 'px';
      for (const position of captionPositions(caption, ring, area, key === 'cross')) {
        const arrow = arrowShape(svg, position, ring, view, key, anchor);
        if (arrow) return { position, arrow };
      }
    }
    return null;
  }
  function syncBlockers(el, ring, min) {
    el.querySelectorAll('.hna-bk').forEach(node => node.remove());
    const w = Math.max(ring.width, min), h = Math.max(ring.height, min);
    const left = ring.x - w / 2, top = ring.y - h / 2, W = el.clientWidth, H = el.clientHeight;
    for (const [x, y, bw, bh] of [[0, 0, W, top], [0, top + h, W, H - top - h], [0, top, left, h], [left + w, top, W - left - w, h]]) {
      const node = D.createElement('div');
      node.className = 'hna-bk';
      Object.assign(node.style, { left: x + 'px', top: y + 'px', width: Math.max(0, bw) + 'px', height: Math.max(0, bh) + 'px' });
      node.addEventListener('click', nudge);
      node.addEventListener('wheel', event => event.preventDefault(), { passive: false });
      el.prepend(node);
    }
  }
  function nudge() {
    if (!scene || scene.ok || reducedMotion.matches) return;
    scene.el.querySelector('.hna-caption')?.animate(
      [{ transform: 'translateX(0)' }, { transform: 'translateX(-7px)' }, { transform: 'translateX(6px)' }, { transform: 'translateX(-3px)' }, { transform: 'translateX(0)' }],
      { duration: 380, easing: 'ease-out' });
    scene.el.querySelector('.hna-ring')?.animate(
      [{ transform: 'scale(1)' }, { transform: 'scale(1.1)' }, { transform: 'scale(.98)' }, { transform: 'scale(1)' }],
      { duration: 420, easing: 'ease-out' });
  }
  function positionScene(current) {
    const { el, target, key } = current;
    const view = viewport();
    const hit = visibleTarget(current, view);
    if (!hit) return false;
    const safe = getComputedStyle(el);
    const area = box(view.left + parseFloat(safe.paddingLeft) + 14, view.top + parseFloat(safe.paddingTop) + 12,
      view.width - parseFloat(safe.paddingLeft) - parseFloat(safe.paddingRight) - 28,
      view.height - parseFloat(safe.paddingTop) - parseFloat(safe.paddingBottom) - 24 - 50);
    if (area.width < 180 || area.height < 205) return false;

    const railTab = target.id === 'brRt';
    const railIcon = railTab ? target.querySelector('svg')?.getBoundingClientRect() : null;
    const anchor = railIcon ? box(railIcon.left, railIcon.top, railIcon.width, railIcon.height) : hit;
    let ring = hit, radius = '14px';
    if (key === 'com') {
      const width = Math.max(hit.width + 13, 24), height = Math.max(hit.height + 12, 24);
      ring = box(hit.x - width / 2, hit.y - height / 2, width, height);
      radius = '999px';
    } else if (key === 'rail') {
      radius = getComputedStyle(target).borderRadius;
    } else if (key !== 'cross') {
      ring = box(hit.left - 6, hit.top - 6, hit.width + 12, hit.height + 12);
    }
    const light = el.querySelector('.hna-ring');
    light.toggleAttribute('data-edge', railTab && hit.left <= view.left + 1);
    light.style.setProperty('--ring-radius', radius);
    rectStyle(light, ring);
    syncBlockers(el, ring, key === 'com' || key === 'rail' ? 50 : 0);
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
    current.viewWidth = view.width;
    current.viewHeight = view.height;
    return true;
  }

  function show(candidate) {
    const el = D.createElement('div');
    el.id = 'hna';
    el.dataset.hint = candidate.key;
    el.innerHTML = '<div class="hna-ring" aria-hidden="true"></div>'
      + (candidate.key === 'cross' ? '<svg class="hna-cross-light" aria-hidden="true" focusable="false"></svg>' : '')
      + '<svg class="hna-arrow" aria-hidden="true" focusable="false"></svg>'
      + (touch && candidate.key !== 'cross' ? '<div class="hna-gesture ' + (candidate.verse ? 'swipe' : 'tap') + '" aria-hidden="true"></div>' : '')
      + '<div class="hna-caption"><h2></h2><p></p><div class="hna-go"></div>'
      + (candidate.key === 'swipe' ? '<div class="hna-directions" role="group"><span aria-hidden="true"><b>←</b> <span></span></span><span aria-hidden="true"><span></span> <b>→</b></span></div>' : '')
      + '</div><button type="button" class="hna-skip"></button>';
    const locale = text();
    const row = locale[candidate.titleKey || candidate.key];
    const title = row[0];
    const message = action(row);
    el.querySelector('h2').textContent = title;
    el.querySelector('p').textContent = message;
    el.querySelector('.hna-go').textContent = XT().go;
    const directions = el.querySelector('.hna-directions');
    if (directions) {
      directions.setAttribute('aria-label', locale.directions[2]);
      directions.querySelectorAll('span > span').forEach((label, index) => { label.textContent = locale.directions[index]; });
    }
    const current = { ...candidate, el, mask: 'hna-reveal-' + ++sceneNumber };
    B.append(el);
    if (!positionScene(current)) { el.remove(); return false; }
    scene = current;
    current.startedAt = performance.now();
    el.classList.add('on');
    const skip = el.querySelector('.hna-skip');
    skip.textContent = XT().skip;
    setTimeout(() => skip.classList.add('show'), 8000);
    let holdTimer = 0;
    const release = () => { clearTimeout(holdTimer); skip.classList.remove('hold'); };
    skip.addEventListener('pointerdown', event => {
      event.preventDefault();
      skip.classList.add('hold');
      holdTimer = setTimeout(() => {
        if (scene !== current) return;
        if (!testQ) { mark(current.key); pending = ''; set('sessionStorage', PENDING, ''); }
        hideScene();
      }, 1500);
    });
    ['pointerup', 'pointercancel', 'pointerleave'].forEach(name => skip.addEventListener(name, release));
    skip.addEventListener('contextmenu', event => event.preventDefault());
    status.textContent = title + '. ' + (directions ? locale.directions[2] : message);
    el.querySelector('.hna-caption').addEventListener('wheel', event => event.stopPropagation(), { passive: true });
    return true;
  }

  function hideScene() {
    if (!scene) return;
    const { el } = scene;
    scene = null;
    status.textContent = '';
    el.inert = true;
    if (reducedMotion.matches) el.remove();
    else {
      el.classList.add('leaving');
      setTimeout(() => el.remove(), 340);
    }
  }
  function used(key) {
    if (!testQ) {
      if (!done()[key]) mark(key);
      if (pending === key) {
        pending = '';
        set('sessionStorage', PENDING, '');
      }
    }
    if (scene?.key === key) succeed();
  }
  function succeed() {
    const current = scene;
    if (!current || current.ok) return;
    current.ok = true;
    current.el.classList.add('ok');
    current.el.querySelector('h2').textContent = XT().ok;
    status.textContent = XT().ok;
    setTimeout(() => { if (scene === current) hideScene(); }, 1000);
  }
  function nextTest() {
    if (!testQ || scene) return;
    if (!testQ.length) { testQ = null; return; }
    if (!calm() || performance.now() - lastScroll < 650) return;
    const key = testQ[0];
    if (key === 'cross' && scrollY > 4) { scrollTo(0, 0); return; }
    const view = viewport();
    for (const candidate of candidates(key)) {
      if (visibleTarget(candidate, view) && show(candidate)) { testQ.shift(); testMiss = 0; return; }
    }
    if (++testMiss > 6) { testQ.shift(); testMiss = 0; }
  }
  function startTest() {
    hideScene();
    testMiss = 0;
    testQ = ['com', touch ? 'swipe' : 'like', 'rail', 'cross'];
  }
  setInterval(() => { if (testQ && !scene) nextTest(); }, 800);

  let positionFrame = 0, layoutRetry = 0;
  function refreshScene() {
    if (!scene || positionFrame) return;
    positionFrame = requestAnimationFrame(() => {
      positionFrame = 0;
      if (!scene || scene.ok || positionScene(scene)) return;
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
  addEventListener('resize', resizeScene, { passive: true });
  D.fonts?.addEventListener('loadingdone', refreshScene);
  window.visualViewport?.addEventListener('resize', resizeScene, { passive: true });
  window.visualViewport?.addEventListener('scroll', refreshScene, { passive: true });
  addEventListener('scroll', () => {
    lastScroll = performance.now();
    if (!scene) return;
    const view = viewport();
    if (lastScroll < scene.resizeUntil || view.width !== scene.viewWidth || view.height !== scene.viewHeight) {
      resizeScene();
      return;
    }
    refreshScene();
  }, { passive: true });

  setInterval(() => {
    if (scene || zen || testQ || (!pending && (sessionShown || get('sessionStorage', 'hintShown')))) return;
    if (pending && done()[pending]) {
      pending = '';
      set('sessionStorage', PENDING, '');
      return;
    }
    if (!calm() || performance.now() - lastScroll < 650) return;
    if (!pending && ++engaged < 14) return;
    if (D.getElementById('hna')) return;
    const view = viewport();
    for (const candidate of candidates()) {
      if (pending && candidate.key !== pending) continue;
      if (!visibleTarget(candidate, view) || !show(candidate)) continue;
      pending = candidate.key;
      set('sessionStorage', PENDING, pending);
      sessionShown = true;
      set('sessionStorage', 'hintShown', '1');
      break;
    }
  }, 1000);

  // Засчитываем результат действия, когда читалка действительно изменила состояние.
  new MutationObserver(records => {
    for (const { target, oldValue } of records) {
      if (target.matches('.br-verse.swfire')) used('swipe');
      if (target.matches('.br-verse.liked') && !/(^|\s)liked(\s|$)/.test(oldValue || '')) used('like');
      if (target.matches('#brCommentary.open') && q('#brComVerse.on')) used('com');
      if (target.matches('#brRail.open:not(.rc-closing)')) used('rail');
      if (target.matches('#brSearch.open') && scene?.titleKey === 'find') used('rail');
      if (target.matches('#crossTip.on')) used('cross');
    }
    if (scene && !scene.ok && (blocked() || !scene.target.isConnected)) hideScene();
    if (zen && blocked()) hideZen();
    else updateZenHint();
  }).observe(R, { subtree: true, attributes: true, attributeFilter: ['class'], attributeOldValue: true });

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
    status.textContent = row[0] + '. ' + action(row);
  }
  function hideZen() {
    if (!zen) return;
    zen.remove();
    zen = null;
    status.textContent = '';
  }
  let wasZen = false, zenReady = false, zenEntry = 0;
  function updateZenHint() {
    if (zenReady && B.classList.contains('zen') && !zen && !blocked()) showZen();
  }
  new MutationObserver(() => {
    const reading = B.classList.contains('zen');
    if (reading === wasZen) return;
    wasZen = reading;
    clearTimeout(zenEntry);
    if (!reading) {
      if (zenReady) mark('zen', (+done().zen || 0) + 1);
      zenReady = false;
      hideZen();
      return;
    }
    hideScene();
    if (+done().zen >= 4) return;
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
    if (restoreFocus) q('#bSet')?.focus({ preventScroll: true });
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
      + '<button type="button" class="hlp-try"></button><button type="button" class="hlp-again"></button><button type="button" class="hlp-close"></button></div></div>';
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
    const tryButton = help.querySelector('.hlp-try');
    tryButton.textContent = XT().tryIt;
    tryButton.addEventListener('click', () => { closeHelp(false); startTest(); });
    again.addEventListener('click', () => {
      try {
        localStorage.removeItem('tourDone');
        localStorage.removeItem(KEY);
        sessionStorage.removeItem('hintShown');
        sessionStorage.removeItem(PENDING);
      } catch (_) {}
      location.reload();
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
      button.style.cssText = 'width:100%;margin:0 0 1rem;min-height:46px';
      button.addEventListener('click', event => {
        event.stopPropagation();
        q('#panel')?.classList.remove('open');
        openHelp();
      });
      section.prepend(button);
    }
    button.textContent = '? ' + text().help;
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
      const last = buttons.length - 1;
      if (!inside || D.activeElement === buttons[event.shiftKey ? 0 : last]) {
        event.preventDefault();
        buttons[event.shiftKey ? last : 0].focus({ preventScroll: true });
      }
    }
  }, true);
})();
