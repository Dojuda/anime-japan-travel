/*
 * Anime Japan Travel — Fase 4: elementos dinámicos con JavaScript.
 *
 * Archivo externo enlazado desde las tres páginas con:
 *   <script src="js/main.js" defer></script>
 * El atributo «defer» garantiza que el HTML ya está analizado cuando este
 * código se ejecuta, por lo que los querySelector encuentran sus elementos.
 *
 * Contenido:
 *   1. Textos por idioma (español / inglés) y utilidades.
 *   2. Idioma: detección con navigator.language y selector ES / EN.
 *   3. Mensaje de bienvenida según la hora del día (Date).
 *   4. Menú desplegable (mouseover / mouseout + click y teclado).
 *   5. Slider de imágenes (setInterval + navegación manual).
 */
(function () {
  'use strict';

  // Señal para el CSS: los controles que solo funcionan con JavaScript
  // (botones del submenú, controles del slider) se muestran únicamente
  // cuando existe la clase «js». Sin JavaScript el sitio sigue navegable.
  document.documentElement.classList.add('js');

  /* ==================================================================
   * 1. TEXTOS POR IDIOMA
   * El contenido de las páginas es en español (con resúmenes en inglés);
   * lo que se traduce es la navegación, el saludo y los controles.
   * ================================================================== */
  var TEXTS = {
    es: {
      'skip': 'Saltar al contenido principal',
      'nav.home': 'Inicio',
      'nav.destinations': 'Destinos',
      'nav.plan': 'Planifica tu viaje',
      'nav.toggleDestinations': 'Submenú de Destinos',
      'nav.togglePlan': 'Submenú de Planifica tu viaje',
      'nav.day1': 'Día 1 · Inmersión en Tokio',
      'nav.day2': 'Día 2 · Contrastes urbanos',
      'nav.day3': 'Día 3 · Costa de Kanagawa',
      'nav.map': 'Mapa del itinerario',
      'greeting.morning': 'Buenos días',
      'greeting.afternoon': 'Buenas tardes',
      'greeting.night': 'Buenas noches',
      'welcome.body': 'te damos la bienvenida a Anime Japan Travel.',
      'welcome.tokyo': 'En Tokio son las {time}.',
      'welcome.source.browser': 'Idioma detectado en tu navegador ({code}).',
      'welcome.source.user': 'Idioma elegido: español.',
      'suggest.morning': 'Empieza el día planificando tu ruta',
      'suggest.afternoon': 'Descubre los destinos de la ruta',
      'suggest.night': 'Akihabara brilla de noche: conócela',
      'welcome.label': 'Mensaje de bienvenida',
      'welcome.close': 'Cerrar mensaje de bienvenida',
      'slider.label': 'Postales de la ruta',
      'slider.prev': 'Imagen anterior',
      'slider.next': 'Imagen siguiente',
      'slider.pause': 'Pausar el cambio automático',
      'slider.play': 'Reanudar el cambio automático',
      'slider.goto': 'Ir a la imagen {n}',
      'slider.slide': '{n} de {total}',
      'slider.roledescription': 'carrusel',
      'slide.roledescription': 'diapositiva'
    },
    en: {
      'skip': 'Skip to main content',
      'nav.home': 'Home',
      'nav.destinations': 'Destinations',
      'nav.plan': 'Plan your trip',
      'nav.toggleDestinations': 'Destinations submenu',
      'nav.togglePlan': 'Plan your trip submenu',
      'nav.day1': 'Day 1 · Tokyo immersion',
      'nav.day2': 'Day 2 · Urban contrasts',
      'nav.day3': 'Day 3 · Kanagawa coast',
      'nav.map': 'Itinerary map',
      'greeting.morning': 'Good morning',
      'greeting.afternoon': 'Good afternoon',
      'greeting.night': 'Good evening',
      'welcome.body': 'welcome to Anime Japan Travel.',
      'welcome.tokyo': 'It is {time} in Tokyo.',
      'welcome.source.browser': 'Language detected from your browser ({code}).',
      'welcome.source.user': 'Language selected: English.',
      'suggest.morning': 'Start your day by planning your route',
      'suggest.afternoon': 'Discover the destinations on the route',
      'suggest.night': 'Akihabara shines at night: explore it',
      'welcome.label': 'Welcome message',
      'welcome.close': 'Close welcome message',
      'slider.label': 'Route postcards',
      'slider.prev': 'Previous image',
      'slider.next': 'Next image',
      'slider.pause': 'Pause automatic rotation',
      'slider.play': 'Resume automatic rotation',
      'slider.goto': 'Go to image {n}',
      'slider.slide': '{n} of {total}',
      'slider.roledescription': 'carousel',
      'slide.roledescription': 'slide'
    }
  };

  var SUPPORTED = ['es', 'en'];
  var DEFAULT_LANG = 'es';      // idioma base del sitio
  var STORAGE_KEY = 'ajt-lang'; // preferencia guardada por el visitante

  var currentLang = DEFAULT_LANG;
  var langSource = 'default';   // 'user' | 'browser' | 'default'
  var browserCode = '';         // código original del navegador, p. ej. «en-US»

  // Devuelve el texto de una clave en el idioma actual, reemplazando {marcadores}.
  function t(key, values) {
    var text = TEXTS[currentLang][key] || TEXTS[DEFAULT_LANG][key] || key;
    if (values) {
      Object.keys(values).forEach(function (name) {
        text = text.replace('{' + name + '}', values[name]);
      });
    }
    return text;
  }

  // localStorage puede fallar (modo privado, almacenamiento bloqueado):
  // en ese caso el sitio funciona igual, solo no recuerda la preferencia.
  function readStorage(storage, key) {
    try { return window[storage].getItem(key); } catch (e) { return null; }
  }
  function writeStorage(storage, key, value) {
    try { window[storage].setItem(key, value); } catch (e) { /* sin persistencia */ }
  }

  // Marca un elemento traducido con lang="en" para lectores de pantalla,
  // porque el documento completo está declarado como lang="es".
  function markLanguage(el) {
    if (currentLang === DEFAULT_LANG) el.removeAttribute('lang');
    else el.setAttribute('lang', currentLang);
  }

  /* ==================================================================
   * 2. IDIOMA: detección y selector
   * ================================================================== */

  // Prioridad: 1) elección guardada del visitante, 2) idioma del
  // navegador (navigator.languages / navigator.language), 3) español.
  function detectLanguage() {
    var saved = readStorage('localStorage', STORAGE_KEY);
    if (SUPPORTED.indexOf(saved) !== -1) {
      langSource = 'user';
      return saved;
    }
    var list = navigator.languages && navigator.languages.length
      ? navigator.languages
      : [navigator.language || ''];
    for (var i = 0; i < list.length; i++) {
      var base = String(list[i]).toLowerCase().split('-')[0];
      if (SUPPORTED.indexOf(base) !== -1) {
        langSource = 'browser';
        browserCode = list[i];
        return base;
      }
    }
    langSource = 'default';
    return DEFAULT_LANG;
  }

  // Aplica el idioma a todos los elementos marcados en el HTML.
  function applyLanguage() {
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      el.textContent = t(el.getAttribute('data-i18n'));
      markLanguage(el);
    });
    document.querySelectorAll('[data-i18n-label]').forEach(function (el) {
      el.setAttribute('aria-label', t(el.getAttribute('data-i18n-label')));
    });
    // Estado visual y accesible del selector ES / EN (cabecera y pie).
    document.querySelectorAll('[data-lang]').forEach(function (link) {
      if (link.getAttribute('data-lang') === currentLang) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    });
    renderWelcome();
    if (slider) slider.updateLabels();
  }

  function setLanguage(lang) {
    currentLang = lang;
    langSource = 'user';
    writeStorage('localStorage', STORAGE_KEY, lang);
    applyLanguage();
  }

  function initLanguageSwitch() {
    document.querySelectorAll('[data-lang]').forEach(function (link) {
      link.addEventListener('click', function (event) {
        var lang = link.getAttribute('data-lang');
        // «ES» apunta a la misma página: se evita recargarla.
        // «EN» conserva su comportamiento original de llevar al resumen en inglés.
        if (lang === DEFAULT_LANG) event.preventDefault();
        setLanguage(lang);
      });
    });
  }

  /* ==================================================================
   * 3. MENSAJE DE BIENVENIDA SEGÚN LA HORA DEL DÍA
   * Se construye con el objeto Date del navegador; no depende de
   * servicios externos. Incluye la hora de Tokio (Intl, nativo del
   * navegador) porque el público objetivo planifica un viaje a Japón.
   * ================================================================== */
  var welcome = document.getElementById('welcome');

  // Franja horaria a partir de la hora local (0–23).
  function dayPeriod(hour) {
    if (hour >= 5 && hour < 12) return 'morning';
    if (hour >= 12 && hour < 19) return 'afternoon';
    return 'night';
  }

  // Saludo japonés equivalente: un guiño cultural al público del sitio.
  var JAPANESE = {
    morning: { text: 'おはようございます', romaji: 'Ohayō gozaimasu' },
    afternoon: { text: 'こんにちは', romaji: 'Konnichiwa' },
    night: { text: 'こんばんは', romaji: 'Konbanwa' }
  };

  // Navegación sugerida según el momento del día.
  var SUGGESTED_LINK = {
    morning: 'planifica.html',
    afternoon: 'destinos.html',
    night: 'destinos.html#akihabara'
  };

  function tokyoTime(now) {
    try {
      // Español: formato de 24 h (04:28); inglés: 12 h (4:28 AM).
      var english = currentLang === 'en';
      return new Intl.DateTimeFormat(english ? 'en-US' : 'es-CO', {
        hour: english ? 'numeric' : '2-digit', minute: '2-digit',
        hour12: english, timeZone: 'Asia/Tokyo'
      }).format(now);
    } catch (e) {
      return ''; // navegador sin soporte de zonas horarias: se omite la frase
    }
  }

  function renderWelcome() {
    if (!welcome) return;
    var now = new Date();
    var period = dayPeriod(now.getHours());
    var jp = JAPANESE[period];

    var jpEl = welcome.querySelector('.welcome-jp');
    jpEl.textContent = jp.text;
    jpEl.setAttribute('title', jp.romaji);

    welcome.querySelector('.welcome-romaji').textContent = '(' + jp.romaji + ')';

    var greetingEl = welcome.querySelector('.welcome-greeting');
    greetingEl.textContent = t('greeting.' + period) + ', ' + t('welcome.body');

    var time = tokyoTime(now);
    var detail = time ? t('welcome.tokyo', { time: time }) + ' ' : '';
    if (langSource === 'browser') detail += t('welcome.source.browser', { code: browserCode });
    else if (langSource === 'user') detail += t('welcome.source.user');
    welcome.querySelector('.welcome-detail').textContent = detail;

    var link = welcome.querySelector('.welcome-link');
    link.textContent = t('suggest.' + period);
    link.setAttribute('href', SUGGESTED_LINK[period]);

    // Todo el bloque cambia de idioma junto con la navegación.
    [greetingEl, welcome.querySelector('.welcome-detail'), link].forEach(markLanguage);
    welcome.setAttribute('aria-label', t('welcome.label'));
    welcome.querySelector('.welcome-close').setAttribute('aria-label', t('welcome.close'));
  }

  function initWelcome() {
    if (!welcome) return;
    // Si el visitante cerró el mensaje, no se vuelve a mostrar en esta sesión.
    if (readStorage('sessionStorage', 'ajt-welcome-closed') === '1') return;
    renderWelcome();
    welcome.hidden = false;
    welcome.querySelector('.welcome-close').addEventListener('click', function () {
      welcome.hidden = true;
      writeStorage('sessionStorage', 'ajt-welcome-closed', '1');
    });
    // Actualiza la hora de Tokio (y el saludo, si cambia la franja) cada minuto.
    setInterval(renderWelcome, 60000);
  }

  /* ==================================================================
   * 4. MENÚ DESPLEGABLE
   * - Ratón: mouseover abre y mouseout cierra (requisito de la guía).
   * - Táctil y teclado: el botón ▾ abre/cierra con click.
   * - Escape cierra y devuelve el foco al botón; clic fuera cierra.
   * ================================================================== */

  // En pantallas táctiles el navegador simula «mouseover» al tocar, lo que
  // abriría y cerraría el submenú en el mismo toque. Para distinguirlo se
  // guarda el tipo del último puntero (Pointer Events): si fue un dedo
  // («touch»), se ignora el hover simulado y manda el evento click.
  // Se prefiere esto a matchMedia('(hover: hover)'), que algunos equipos
  // híbridos (portátiles táctiles) informan de forma poco fiable.
  var lastPointerType = 'mouse';
  function rememberPointer(event) { lastPointerType = event.pointerType || 'mouse'; }
  document.addEventListener('pointerover', rememberPointer, true);
  document.addEventListener('pointerdown', rememberPointer, true);
  function isRealHover() { return lastPointerType !== 'touch'; }

  function initDropdowns() {
    var menus = [];

    document.querySelectorAll('.has-submenu').forEach(function (item) {
      var button = item.querySelector('.submenu-toggle');
      var submenu = item.querySelector('.submenu');
      if (!button || !submenu) return;
      var closeTimer = null;

      function open() {
        clearTimeout(closeTimer);
        menus.forEach(function (m) { if (m.item !== item) m.close(); });
        item.classList.add('is-open');
        button.setAttribute('aria-expanded', 'true');
      }
      function close() {
        clearTimeout(closeTimer);
        item.classList.remove('is-open');
        button.setAttribute('aria-expanded', 'false');
      }
      function isOpen() { return item.classList.contains('is-open'); }

      menus.push({ item: item, close: close });

      // Hover con el ratón.
      item.addEventListener('mouseover', function () {
        if (isRealHover()) open();
      });
      item.addEventListener('mouseout', function (event) {
        if (!isRealHover()) return;
        // mouseout también se dispara al pasar entre elementos hijos;
        // solo se cierra si el puntero salió realmente del elemento.
        if (item.contains(event.relatedTarget)) return;
        // Pequeña espera para no cerrar por un movimiento impreciso.
        closeTimer = setTimeout(close, 250);
      });

      // Alternativa por click (táctil, teclado y cualquier dispositivo).
      button.addEventListener('click', function () {
        if (isOpen()) close(); else open();
      });

      // Escape cierra el submenú abierto.
      item.addEventListener('keydown', function (event) {
        if (event.key === 'Escape' && isOpen()) {
          close();
          button.focus();
        }
      });

      // Al salir con Tab del grupo, se cierra.
      item.addEventListener('focusout', function (event) {
        if (!item.contains(event.relatedTarget)) close();
      });

      // Al elegir una opción, se cierra (útil en enlaces a la misma página).
      submenu.addEventListener('click', function (event) {
        if (event.target.closest('a')) close();
      });
    });

    // Un clic o toque fuera del menú cierra cualquier submenú abierto.
    document.addEventListener('click', function (event) {
      if (!event.target.closest('.has-submenu')) {
        menus.forEach(function (m) { m.close(); });
      }
    });
  }

  /* ==================================================================
   * 5. SLIDER DE IMÁGENES
   * - Cambio automático con setInterval.
   * - Botones anterior / siguiente, puntos indicadores y flechas del teclado.
   * - Tras una interacción manual el temporizador se reinicia, para que la
   *   siguiente imagen no cambie de inmediato.
   * - El índice es circular: después de la última vuelve a la primera.
   * - Se pausa mientras el ratón está encima o el foco de teclado está dentro,
   *   y tiene un botón de pausa (patrón «Carousel» del W3C).
   * ================================================================== */
  var slider = null;

  function createSlider(root) {
    var slides = Array.prototype.slice.call(root.querySelectorAll('.slide'));
    var viewport = root.querySelector('.slider-viewport');
    var prevBtn = root.querySelector('.slider-prev');
    var nextBtn = root.querySelector('.slider-next');
    var pauseBtn = root.querySelector('.slider-pause');
    var dotsBox = root.querySelector('.slider-dots');
    var counter = root.querySelector('.slider-counter');
    var delay = parseInt(root.getAttribute('data-interval'), 10) || 5000;

    var total = slides.length;
    var current = 0;
    var timer = null;
    var pausedByUser = false;
    var hovering = false;
    var focusInside = false;
    var dots = [];

    if (total < 2) return null; // con una sola imagen no hay nada que rotar

    // Puntos indicadores: se crean desde JavaScript, uno por imagen.
    slides.forEach(function (slide, i) {
      var dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'slider-dot';
      dot.addEventListener('click', function () {
        goTo(i);
        restartTimer();
      });
      dotsBox.appendChild(dot);
      dots.push(dot);
    });

    // Muestra la imagen «index». El operador % hace el recorrido circular,
    // así nunca se accede a una posición inexistente (ni -1 ni total).
    function goTo(index) {
      current = (index + total) % total;
      slides.forEach(function (slide, i) {
        var active = i === current;
        slide.classList.toggle('is-active', active);
        slide.setAttribute('aria-hidden', active ? 'false' : 'true');
      });
      dots.forEach(function (dot, i) {
        if (i === current) dot.setAttribute('aria-current', 'true');
        else dot.removeAttribute('aria-current');
      });
      counter.textContent = (current + 1) + ' / ' + total;
    }

    function next() { goTo(current + 1); }
    function prev() { goTo(current - 1); }

    // --- Temporizador -------------------------------------------------
    function stopTimer() {
      clearInterval(timer);
      timer = null;
      viewport.setAttribute('aria-live', 'polite'); // anuncia cambios manuales
    }
    function startTimer() {
      clearInterval(timer); // nunca dos intervalos a la vez
      timer = setInterval(next, delay);
      viewport.setAttribute('aria-live', 'off');    // no interrumpir con cada cambio automático
    }
    // Decide si debe correr según las condiciones de pausa.
    function syncTimer() {
      if (pausedByUser || hovering || focusInside) stopTimer();
      else startTimer();
    }
    // Tras una acción manual: si estaba corriendo, vuelve a contar desde cero.
    function restartTimer() {
      if (timer) startTimer();
    }

    // --- Controles ----------------------------------------------------
    nextBtn.addEventListener('click', function () { next(); restartTimer(); });
    prevBtn.addEventListener('click', function () { prev(); restartTimer(); });

    pauseBtn.addEventListener('click', function () {
      pausedByUser = !pausedByUser;
      updateLabels();
      syncTimer();
    });

    root.addEventListener('keydown', function (event) {
      if (event.key === 'ArrowRight') { next(); restartTimer(); }
      else if (event.key === 'ArrowLeft') { prev(); restartTimer(); }
    });

    // Pausa al pasar el ratón (solo en dispositivos con hover real).
    root.addEventListener('mouseenter', function () {
      if (!isRealHover()) return;
      hovering = true;
      syncTimer();
    });
    root.addEventListener('mouseleave', function () {
      if (!hovering) return;
      hovering = false;
      syncTimer();
    });

    // Pausa mientras el foco de TECLADO está dentro (:focus-visible evita
    // que un clic con el ratón detenga la rotación de forma permanente).
    root.addEventListener('focusin', function (event) {
      var keyboardFocus = true;
      try { keyboardFocus = event.target.matches(':focus-visible'); } catch (e) { /* navegador antiguo */ }
      if (keyboardFocus && !focusInside) {
        focusInside = true;
        syncTimer();
      }
    });
    root.addEventListener('focusout', function (event) {
      if (focusInside && !root.contains(event.relatedTarget)) {
        focusInside = false;
        syncTimer();
      }
    });

    // Textos accesibles (se recalculan al cambiar de idioma).
    function updateLabels() {
      root.setAttribute('aria-label', t('slider.label'));
      root.setAttribute('aria-roledescription', t('slider.roledescription'));
      slides.forEach(function (slide, i) {
        slide.setAttribute('aria-roledescription', t('slide.roledescription'));
        slide.setAttribute('aria-label', t('slider.slide', { n: i + 1, total: total }));
      });
      dots.forEach(function (dot, i) {
        dot.setAttribute('aria-label', t('slider.goto', { n: i + 1 }));
      });
      prevBtn.setAttribute('aria-label', t('slider.prev'));
      nextBtn.setAttribute('aria-label', t('slider.next'));
      pauseBtn.setAttribute('aria-label', t(pausedByUser ? 'slider.play' : 'slider.pause'));
      pauseBtn.setAttribute('aria-pressed', pausedByUser ? 'true' : 'false');
      pauseBtn.classList.toggle('is-paused', pausedByUser);
    }

    goTo(0);
    updateLabels();
    syncTimer();

    return { updateLabels: updateLabels };
  }

  /* ==================================================================
   * ARRANQUE
   * ================================================================== */
  currentLang = detectLanguage();
  initDropdowns();
  var sliderRoot = document.querySelector('[data-slider]');
  if (sliderRoot) slider = createSlider(sliderRoot);
  initLanguageSwitch();
  initWelcome();
  applyLanguage();
})();
