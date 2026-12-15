(function () {
  'use strict';

  var STORIES = [
    { id: 'b1s1', book: '«Бер ус тары ярмаһы»', title: 'Хикәйә исеме (өлгө 1)', img: 'assets/cover1.jpg' },
    { id: 'b1s2', book: '«Бер ус тары ярмаһы»', title: 'Хикәйә исеме (өлгө 2)', img: 'assets/cover5.jpg' },
    { id: 'b1s3', book: '«Бер ус тары ярмаһы»', title: 'Хикәйә исеме (өлгө 3)', img: 'assets/cover2.jpg' },
    { id: 'b2s1', book: '«Яҙмыш ҡуйынында»', title: 'Хикәйә исеме (өлгө 1)', img: 'assets/cover4.jpg' },
    { id: 'b2s2', book: '«Яҙмыш ҡуйынында»', title: 'Хикәйә исеме (өлгө 2)', img: 'assets/cover6.jpg' },
    { id: 'b2s3', book: '«Яҙмыш ҡуйынында»', title: 'Хикәйә исеме (өлгө 3)', img: 'assets/cover3.jpg' }
  ];

  // Placeholder paragraphs, clearly marked as an example in the page.
  var SAMPLE = [
    ['Иртәнсәк ауыл өҫтөндә еңелсә томан ята ине. Йылға яры буйындағы талдар, аҡ шәл бөркәнгән ҡыҙҙар кеүек, тын ғына тора. Әтәстәрҙең ҡысҡырыуы алыҫтағы урманға барып етә лә, яңғырап, кире әйләнеп ҡайта.',
     'Өлгө текст: был бүлектә хикәйәнең ысын юлдары урын аласаҡ. Әлегә бында тик биҙәлеште һәм уҡыу уңайлығын күрһәтеү өсөн яҙылған өлгө юлдар ғына.',
     'Ҡапҡа шығырлап асылды. Ишек алдына сыҡҡан әбей, ҡулын маңлайына ҡуйып, юлға ҡараны. Ул кемделер көтә ине — бәлки, улын, бәлки, хат килтереүсене.',
     '«Ҡайтырмы икән?» — тип уйланы ул. Йөрәге, күпте күргән йөрәк, был юлы ла өмөтөн өҙмәне.'],
    ['Көн үҙәгенә яҡынлашҡас, томан таралды. Ҡояш нурҙары тәҙрә быялаларында уйнаны, өй эсенә йылы һәм яҡтылыҡ индерҙе.',
     'Өлгө текст (дауамы). Бындағы һүҙҙәр — тик өлгө, улар авторҙың ысын тексы түгел.',
     'Баҡсала алмағастар сәскә атҡайны. Аҡ һәм алһыу сәскәләр ел иҫкән һайын, күбәләктәр кеүек, ергә һибелә ине.',
     'Ошондай иртәләрҙә кеше үҙ ғүмерен, үткәндәрен, киләсәген уйлай. Хәтер, иҫке һандыҡ кеүек, әкрен генә асыла.'],
    ['Кис еткәс, ауыл тынып ҡалды. Күктә беренсе йондоҙҙар күренде, йылға өҫтөндә ай нурҙары тирбәлде.',
     'Өлгө текст (аҙағы). Хикәйәнең ысын аҙағы һуңыраҡ өҫтәләсәк.',
     'Әбей тәҙрә янына ултырҙы ла оҙаҡ ҡына юлға ҡарап торҙо. Уның күңелендә тыныс моң, яҡты өмөт бар ине.',
     'Һәр яҙмыштың үҙ ҡуйыны бар: унда шатлыҡ та, һағыш та, мөхәббәт тә йәшәй.']
  ];

  var ORDER = ['biography', 'intro', 'contents'].concat(STORIES.map(function (s) { return 'story/' + s.id; }));

  var views = {};
  document.querySelectorAll('.view').forEach(function (v) { views[v.dataset.view] = v; });

  var current = null;
  var storyIdx = -1;
  var page = 0;

  function parseHash() {
    var h = decodeURIComponent(location.hash.replace(/^#/, ''));
    if (!h) return 'biography';
    if (ORDER.indexOf(h) !== -1) return h;
    return 'biography';
  }

  function show(route, push) {
    var isStory = route.indexOf('story/') === 0;
    var viewName = isStory ? 'story' : route;
    var prevIdx = current ? ORDER.indexOf(current) : -1;
    var nextIdx = ORDER.indexOf(route);

    if (isStory) renderStory(route.slice(6));

    Object.keys(views).forEach(function (k) {
      var v = views[k];
      v.classList.remove('enter-next', 'enter-prev');
      v.hidden = (k !== viewName);
    });
    var v = views[viewName];
    if (current !== null && current !== route) {
      void v.offsetWidth;
      v.classList.add(nextIdx >= prevIdx ? 'enter-next' : 'enter-prev');
    }
    current = route;

    document.querySelectorAll('.nav a').forEach(function (a) {
      var g = a.dataset.go;
      a.classList.toggle('active', g === route || (isStory && g === 'contents'));
    });

    if (push && decodeURIComponent(location.hash.replace(/^#/, '')) !== route) {
      history.pushState(null, '', '#' + route);
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  function renderStory(id) {
    storyIdx = STORIES.findIndex(function (s) { return s.id === id; });
    if (storyIdx < 0) storyIdx = 0;
    var s = STORIES[storyIdx];
    document.getElementById('storyImg').src = s.img;
    document.getElementById('storyBook').textContent = s.book;
    document.getElementById('storyTitle').textContent = s.title;
    page = 0;
    renderPage(false);

    var prev = STORIES[storyIdx - 1], next = STORIES[storyIdx + 1];
    setChapter(document.getElementById('chPrev'), prev, 'intro', 'Инеш һүҙ');
    setChapter(document.getElementById('chNext'), next, 'contents', 'Йөкмәтке');
    // previous of the first story is the contents page; next of the last is contents too
    if (!prev) setChapter(document.getElementById('chPrev'), null, 'contents', 'Йөкмәтке');
  }

  function setChapter(el, story, fallbackRoute, fallbackName) {
    if (story) {
      el.href = '#story/' + story.id;
      el.dataset.go = 'story/' + story.id;
      el.querySelector('.ch-name').textContent = story.book + ' — ' + story.title;
    } else {
      el.href = '#' + fallbackRoute;
      el.dataset.go = fallbackRoute;
      el.querySelector('.ch-name').textContent = fallbackName;
    }
  }

  function renderPage(animate) {
    var body = document.getElementById('storyBody');
    var draw = function () {
      var paras = SAMPLE[page];
      var html = '';
      if (page === 0) {
        html += '<p class="example-note"><span class="badge">Өлгө текст &#183; хикәйә тексы һуңыраҡ өҫтәләсәк</span></p>';
      }
      paras.forEach(function (p, i) {
        html += '<p' + (page === 0 && i === 0 ? ' class="lead"' : '') + '>' + escapeHtml(p) + '</p>';
        if (i === 1) html += '<p class="break-orn" aria-hidden="true">&#10086;</p>';
      });
      body.innerHTML = html;
      body.classList.remove('switching');
      document.getElementById('pgInd').textContent = (page + 1) + ' / ' + SAMPLE.length;
      document.getElementById('pgPrev').disabled = page === 0;
      document.getElementById('pgNext').disabled = page === SAMPLE.length - 1;
    };
    if (animate) {
      body.classList.add('switching');
      setTimeout(function () {
        draw();
        var top = document.querySelector('.story-cover').getBoundingClientRect().bottom + window.scrollY - 70;
        window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
      }, 220);
    } else draw();
  }

  function escapeHtml(s) {
    return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  document.getElementById('pgPrev').addEventListener('click', function () { if (page > 0) { page--; renderPage(true); } });
  document.getElementById('pgNext').addEventListener('click', function () { if (page < SAMPLE.length - 1) { page++; renderPage(true); } });

  // Font size
  var fs = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--fs'), 10) || 19;
  function setFs(v) {
    fs = Math.max(15, Math.min(28, v));
    document.documentElement.style.setProperty('--fs', fs + 'px');
    try { localStorage.setItem('zifa-fs', String(fs)); } catch (e) {}
  }
  document.getElementById('fsDown').addEventListener('click', function () { setFs(fs - 1); });
  document.getElementById('fsUp').addEventListener('click', function () { setFs(fs + 1); });

  // Theme
  function toggleTheme() {
    var d = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = d;
    try { localStorage.setItem('zifa-theme', d); } catch (e) {}
  }
  document.getElementById('themeBtn').addEventListener('click', toggleTheme);
  document.getElementById('themeBtn2').addEventListener('click', toggleTheme);

  // Navigation via links
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[data-go]');
    if (!a) return;
    e.preventDefault();
    show(a.dataset.go, true);
  });
  window.addEventListener('hashchange', function () { show(parseHash(), false); });

  // Keyboard arrows
  document.addEventListener('keydown', function (e) {
    if (e.target && /input|textarea/i.test(e.target.tagName)) return;
    var i = ORDER.indexOf(current);
    if (e.key === 'ArrowRight' && i < ORDER.length - 1) show(ORDER[i + 1], true);
    if (e.key === 'ArrowLeft' && i > 0) show(ORDER[i - 1], true);
  });

  // Swipe on touch devices
  var tx = null, ty = null;
  document.addEventListener('touchstart', function (e) {
    if (e.touches.length !== 1) return;
    tx = e.touches[0].clientX; ty = e.touches[0].clientY;
  }, { passive: true });
  document.addEventListener('touchend', function (e) {
    if (tx === null) return;
    var dx = e.changedTouches[0].clientX - tx, dy = e.changedTouches[0].clientY - ty;
    tx = null;
    if (Math.abs(dx) < 70 || Math.abs(dy) > Math.abs(dx) * 0.6) return;
    var i = ORDER.indexOf(current);
    if (dx < 0 && i < ORDER.length - 1) show(ORDER[i + 1], true);
    if (dx > 0 && i > 0) show(ORDER[i - 1], true);
  }, { passive: true });

  show(parseHash(), false);
})();
