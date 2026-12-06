/*
 * Anime Japan Travel — Fase 4: elementos dinámicos con JavaScript.
 *
 * Archivo externo enlazado desde las tres páginas con:
 *   <script src="js/main.js" defer></script>
 * El atributo «defer» garantiza que el HTML ya está analizado cuando este
 * código se ejecuta, por lo que los querySelector encuentran sus elementos.
 *
 * Contenido:
 *   1. Textos por idioma (español / inglés) y utilidades de traducción.
 *   2. Idioma: detección con navigator.language, selector ES / EN y
 *      traducción completa de las tres páginas.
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
   * El HTML está escrito en español (idioma base): así el sitio se lee
   * completo aunque JavaScript no esté disponible. Cada texto traducible
   * lleva una clave:
   *   data-i18n="clave"                → contenido de texto del elemento
   *   data-i18n-attr="alt:clave"       → atributo (alt, aria-label,
   *                                      placeholder, content…); varios
   *                                      se separan con «;»
   * Al cargar, el español se toma del propio HTML (harvestBaseTexts), por
   * lo que no se escribe dos veces. TEXTS.es solo contiene los textos que
   * no están en el HTML porque los genera este archivo (saludo, controles
   * del slider…). TEXTS.en contiene la traducción de todo el sitio.
   * Nombres propios, la marca y los términos japoneses no se traducen.
   * ================================================================== */
  var TEXTS = {
    es: {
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
      // --- Generados por JavaScript (bienvenida y slider) ---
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
      'slide.roledescription': 'slide',

      // --- Comunes: cabecera, menú y pie de página ---
      'skip': 'Skip to main content',
      'nav.label': 'Main navigation',
      'nav.home': 'Home',
      'nav.destinations': 'Destinations',
      'nav.plan': 'Plan your trip',
      'nav.toggleDestinations': 'Destinations submenu',
      'nav.togglePlan': 'Plan your trip submenu',
      'nav.day1': 'Day 1 · Tokyo immersion',
      'nav.day2': 'Day 2 · Urban contrasts',
      'nav.day3': 'Day 3 · Kanagawa coast',
      'nav.map': 'Itinerary map',
      'lang.label': 'Language',
      'footer.about': 'Your bilingual portal for exploring where traditional Japanese travel and animation meet.',
      'footer.content': 'Contents',
      'footer.map': 'Interactive map',
      'footer.community': 'Community',
      'footer.press': 'Press',
      'footer.hci': 'HCI projects',
      'footer.support': 'Support',
      'footer.contact': 'Contact',
      'footer.rights': '© 2026 Anime Japan Travel. For academic purposes.',
      'footer.love': '♥ Made with love for Japan',
      'btn.exploreDestinations': 'Explore destinations',
      'cta.eyebrow': 'Your next adventure',
      'card.more': 'Read more',

      // --- Destinos compartidos entre páginas ---
      'badge.otaku': 'Otaku Culture',
      'badge.tradition': 'Tradition',
      'badge.futurism': 'Futurism',
      'badge.traditionNature': 'Tradition · Nature',
      'badge.coastNature': 'Coast · Nature',
      'meta.akihabara': '◉ Akihabara — Tokyo',
      'meta.kanda': '◉ Kanda Myojin — Tokyo',
      'meta.odaiba': '◉ Odaiba — Tokyo',
      'title.akihabara': 'Electric Town',
      'title.kanda': 'Historic Shrine',
      'title.odaiba': 'Futuristic Bay',
      'title.kamakura': 'Ancient Shrines and Temples',
      'title.enoshima': 'Blue Coast Island',
      'place.shibuya': 'Shibuya Crossing',
      'city.tokyo': 'Tokyo',
      'img.itAkihabara': 'Akihabara’s illuminated street crossing at night',
      'img.itKanda': 'Kanda Myojin Shrine seen from its entrance',
      'img.itOdaiba': 'Giant robot statue in the Odaiba area',
      'img.itShibuya': 'Shibuya’s pedestrian crossing full of people',
      'img.itIkebukuro': 'Ikebukuro shopping street with signs and stores',
      'img.itTokyo': 'Store interior with shelves of anime merchandise',
      'img.itKamakura': 'The Enoden coastal train by the sea in Kamakura',
      'img.itEnoshima': 'Enoshima Island glowing at sunset',

      // --- index.html ---
      'home.title': 'Home | Anime Japan Travel',
      'home.description': 'Anime Japan Travel: a bilingual guide to Japan inspired by anime culture.',
      'home.hero.eyebrow': '◉ Bilingual Explorer Experience',
      'home.hero.title': 'Discover Japan through the world of anime',
      'home.hero.text': 'Explore real places, learn their stories and create your own route through Japan.',
      'home.hero.tagline': 'Connect with the roots of your favorite narratives.',
      'home.hero.map': 'View interactive map',
      'home.slider.eyebrow': 'Gallery',
      'home.slider.title': 'Route Postcards',
      'home.slider.intro': 'A visual tour of the stops on the three-day itinerary. Browse with the buttons, the dots or your keyboard’s arrow keys.',
      'slide.day1': 'Day 1 · Tokyo',
      'slide.day2': 'Day 2 · Tokyo',
      'slide.day3': 'Day 3 · Kanagawa',
      'slide.akihabara': 'Akihabara, Electric Town',
      'slide.kanda': 'Kanda Myojin Shrine',
      'slide.odaiba': 'Odaiba, Futuristic Bay',
      'slide.ikebukuro': 'Ikebukuro and Otome Road',
      'slide.kamakura': 'Kamakura and the Enoden line',
      'slide.enoshima': 'Enoshima Island',
      'slide.link': 'See it in the itinerary',
      'home.featured.eyebrow': 'Exploration',
      'home.featured.title': 'Featured Destinations',
      'home.featured.intro': 'Iconic places across Japan, immortalized by contemporary animation.',
      'home.img.akihabara': 'Akihabara’s brightly lit streets and shops in Tokyo',
      'home.img.kanda': 'Kanda Myojin Shrine lit up at night',
      'home.img.odaiba': 'Giant robot by Odaiba Bay at sunset',
      'home.card.akihabara': 'The global epicenter of otaku culture: neon-lit streets packed with collectibles, electronics and manga shops.',
      'home.card.kanda': 'A bridge between the ancient traditions of Edo and modern anime, known for official collaborations and the prayers of creators.',
      'home.card.odaiba': 'The man-made waterfront where science fiction comes to life, facing the Rainbow Bridge and landmark feats of technology.',
      'home.story.eyebrow': 'Cultural Insight',
      'home.story.title': 'Japan beyond the screen',
      'home.story.highlight': 'Anime tourism (Seichijunrei) is the art of making a pilgrimage to the real places that inspired your favorite works.',
      'home.story.mission': 'Our mission is to connect international travelers with the authentic essence of Japan. When you cross the threshold between animation and reality, you do more than visit photo spots: you step into districts, temples and communities with a history of their own.',
      'home.story.bridge': 'Anime tourism serves as a bridge to Japanese geography, traditions, historic preservation and culinary legacy.',
      'home.stats.label': 'Platform highlights',
      'home.stats.routes': 'Real Routes',
      'home.stats.bilingual': 'Bilingual Content',
      'home.stats.guide': 'Travel Guide',
      'home.img.story': 'Traditional Japanese street framed by cherry blossoms',
      'home.story.caption': 'A visual example of a Seichijunrei pilgrimage destination.',

      // --- destinos.html ---
      'dest.title': 'Anime Destinations | Anime Japan Travel',
      'dest.description': 'Anime tourism destinations in Tokyo and Kanagawa.',
      'dest.eyebrow': 'Exploration / Seichijunrei',
      'dest.heading': 'Anime Destinations',
      'dest.lead': 'Explore real locations where Japan’s rich culture, iconic animation stories and pilgrimage tourism meet.',
      'dest.tagline': 'Five stops in Tokyo and Kanagawa to build your own pilgrimage route.',
      'dest.filters.legend': 'Destination filters (preview)',
      'dest.filters.region': 'Region',
      'dest.filters.city': 'City',
      'dest.filters.type': 'Destination type',
      'dest.filters.search': 'Search destinations',
      'dest.filters.allRegions': 'All regions',
      'dest.filters.allCities': 'All cities',
      'dest.filters.allTypes': 'All types',
      'dest.filters.nature': 'Nature',
      'dest.filters.placeholder': 'Search by series or place...',
      'dest.filters.note': 'Preview: filters are not available yet. All destinations are shown below.',
      'dest.list': 'Destination list',
      'dest.img.akihabara': 'Akihabara shopping streets with illuminated signs',
      'dest.img.kanda': 'Main hall of Kanda Myojin Shrine',
      'dest.img.odaiba': 'Odaiba Bay with a giant robot statue at sunset',
      'dest.img.kamakura': 'Traditional shrine surrounded by greenery in Kamakura',
      'dest.img.enoshima': 'Aerial view of the bridge and the Enoshima coast at sunset',
      'dest.card.akihabara': 'The global epicenter of otaku culture, full of collectibles, electronics and manga shops.',
      'dest.card.kanda': 'A bridge between the ancient traditions of Edo and modern anime.',
      'dest.card.odaiba': 'The man-made waterfront where science fiction comes to life beside the Rainbow Bridge.',
      'dest.card.kamakura': 'A former coastal capital surrounded by green hills, Zen temples and the bronze Great Buddha.',
      'dest.card.enoshima': 'An island linked by a bridge across the Shonan sea, famous for its shrines and sunset views.',
      'dest.cta.title': 'Not sure where to start your pilgrimage?',
      'dest.cta.text': 'Let us help you design a route that links your favorite stories with Japan’s temples, landscapes and iconic corners.',

      // --- planifica.html ---
      'plan.title': 'Plan your trip | Anime Japan Travel',
      'plan.description': 'A three-day itinerary through Tokyo and Kanagawa for anime-inspired travel.',
      'plan.eyebrow': 'Custom Route',
      'plan.hero.text': 'Three days designed to discover Japan through the lens of animation, linking tradition and iconic settings in two languages.',
      'plan.hero.tagline': 'A three-day route connecting tradition, urban culture and anime-inspired destinations.',
      'plan.route.eyebrow': '3-Day Itinerary',
      'plan.route.title': 'Your route, day by day',
      'plan.route.lead': 'An immersive journey through the cultural heart of Kanto: from Tokyo’s high-tech and sacred districts to the coastal landscapes of Kanagawa.',
      'plan.day1.label': 'DAY 1',
      'plan.day1.title': 'Tokyo Immersion',
      'plan.day1.text': 'The epicenter of geek culture and the birthplace of major works of contemporary animation.',
      'plan.day2.label': 'DAY 2',
      'plan.day2.title': 'Urban Contrasts',
      'plan.day2.text': 'Explore western Tokyo districts immortalized in series and urban stories.',
      'plan.day3.label': 'DAY 3',
      'plan.day3.title': 'The Kanagawa Coast',
      'plan.day3.text': 'Follow the tracks of the Enoden coastal line to the sea that inspired classic drama and sports stories.',
      'plan.meta.akihabara': 'Akihabara — Tokyo · Otaku Culture',
      'plan.meta.kanda': 'Kanda Myojin — Tokyo · Tradition',
      'plan.meta.odaiba': 'Odaiba — Tokyo · Futurism',
      'plan.meta.shibuya': 'Shibuya — Tokyo · Urban Icon',
      'plan.meta.ikebukuro': 'Ikebukuro — Tokyo · Women’s Fan Culture',
      'plan.meta.tokyo': 'Tokyo · Exploration',
      'plan.meta.kamakura': 'Kamakura — Kanagawa · Nature · History',
      'plan.meta.enoshima': 'Enoshima — Kanagawa · Coast',
      'plan.stop.akihabara': 'The global home of otaku culture, packed with manga, collectibles and electronics stores.',
      'plan.stop.kanda': 'A sacred bridge between Edo and contemporary anime, linked to creators’ prayers and official collaborations.',
      'plan.stop.odaiba': 'The man-made waterfront where a colossal life-size robot stands facing the Rainbow Bridge.',
      'plan.stop.shibuya': 'Tokyo’s best-known pedestrian crossing and a recurring setting for urban stories.',
      'plan.stop.ikebukuro': 'A district devoted to pop culture, visual novels, manga and themed shops.',
      'plan.stop.free': 'Free Exploration',
      'plan.stop.tokyo': 'Time to wander back streets, themed cafés, bookstores and shops tied to your favorite series.',
      'plan.stop.kamakura': 'A former coastal capital with green hills, Zen temples and seaside railway scenery.',
      'plan.stop.enoshima': 'A coastal island reached by bridge, famous for its cave shrines and sunset views.',
      'plan.map.eyebrow': 'Interactive Map',
      'plan.map.title': 'Itinerary Locations',
      'plan.map.intro': 'Find the key stops on the route, from Tokyo to Kanagawa Prefecture.',
      'plan.map.alt': 'Schematic map of Japan marking the itinerary stops in Tokyo and Kanagawa',
      'plan.map.regions': 'Key Regions',
      'plan.map.tokyo': 'Tokyo Prefecture',
      'plan.map.tokyoText': 'Home to urban landmarks tied to manga, anime and contemporary pop-culture retail.',
      'plan.map.kanagawa': 'Kanagawa Prefecture',
      'plan.map.kanagawaText': 'A seaside route with coastal temples and the landscapes of Kamakura and Enoshima.',
      'plan.tips.eyebrow': 'Travel Tips',
      'plan.tips.title': 'Advice for Travelers',
      'plan.tips.intro': 'Practical information for a respectful journey across Japan.',
      'plan.tip1.title': 'Getting Around',
      'plan.tip1.text': 'Use prepaid IC cards such as Suica or Pasmo. The rail network makes it easy to travel between Tokyo and Kanagawa.',
      'plan.tip2.title': 'Culture and Respect',
      'plan.tip2.text': 'Follow temple and shrine etiquette, keep your voice down and check the rules before taking photos.',
      'plan.tip3.title': 'Language and Communication',
      'plan.tip3.text': 'This guide is available in Spanish and English. A translation app can help in places where staff speak only Japanese.',
      'plan.cta.title': 'Ready to start your adventure?',
      'plan.cta.text': 'Connect your favorite stories with Japan’s temples, landscapes and iconic corners.'
    }
  };

  var SUPPORTED = ['es', 'en'];
  var DEFAULT_LANG = 'es';      // idioma base del sitio (el del HTML)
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

  // Recorre todo lo traducible de la página: fn(elemento, atributo, clave).
  // «atributo» es null cuando se traduce el contenido de texto.
  function forEachTranslatable(fn) {
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      fn(el, null, el.getAttribute('data-i18n'));
    });
    document.querySelectorAll('[data-i18n-attr]').forEach(function (el) {
      el.getAttribute('data-i18n-attr').split(';').forEach(function (pair) {
        var parts = pair.split(':');
        fn(el, parts[0].trim(), parts[1].trim());
      });
    });
  }

  // Guarda el texto original en español de cada clave, antes de traducir nada.
  function harvestBaseTexts() {
    forEachTranslatable(function (el, attr, key) {
      if (TEXTS[DEFAULT_LANG][key] === undefined) {
        TEXTS[DEFAULT_LANG][key] = attr ? el.getAttribute(attr) : el.textContent;
      }
    });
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

  // Aplica el idioma a toda la página: textos, atributos y <html lang>,
  // para que navegadores, traductores y lectores de pantalla sepan en qué
  // idioma está el contenido.
  function applyLanguage() {
    forEachTranslatable(function (el, attr, key) {
      if (attr) el.setAttribute(attr, t(key));
      else el.textContent = t(key);
    });
    document.documentElement.lang = currentLang;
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
        // Los enlaces ES / EN apuntan a la misma página: se cambia el idioma
        // sin recargarla. La elección queda guardada para las demás páginas.
        event.preventDefault();
        setLanguage(link.getAttribute('data-lang'));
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
  harvestBaseTexts();   // antes de traducir: guarda el español del HTML
  currentLang = detectLanguage();
  initDropdowns();
  var sliderRoot = document.querySelector('[data-slider]');
  if (sliderRoot) slider = createSlider(sliderRoot);
  initLanguageSwitch();
  initWelcome();
  applyLanguage();
})();
