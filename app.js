    /* =========================================================================
       CONSTANTES & DONNÉES D'EXEMPLE
       ========================================================================= */
    const STORAGE_KEY = 'mycollection_v3_items';
    const TMDB_KEY_STORAGE = 'mycollection_tmdb_key';

    // Particules incluses en tête du nom de famille pour le tri alphabétique
    const SURNAME_PARTICLES = new Set([
      'de', 'du', 'des', 'del', 'della', 'di', 'da', 'dos', 'das',
      'van', 'von', 'ten', 'ter', 'le', 'la', 'les', 'el', 'al'
    ]);

    const DEFAULT_ITEMS = [
      {
        id: 'film-1',
        category: 'films',
        title: 'Le Labyrinthe de Pan',
        year: 2006,
        creator: 'Guillermo del Toro',
        actors: ['Ivana Baquero', 'Sergi López', 'Maribel Verdú', 'Doug Jones'],
        genres: ['Fantastique', 'Drame', 'Guerre'],
        metric: 118,
        nationality: 'Espagne / Mexique',
        synopsis: 'Espagne, 1944. Fin de la guerre. Carmen, récemment remariée avec le cruel capitaine Vidal, s’installe avec sa fille Ofelia dans un moulin isolé où la jeune fille découvre un mystérieux labyrinthe.',
        videoFormat: '4K',
        steelbook: true,
        isBoxset: false,
        boxsetName: '',
        saga: '',
        sagaOrder: null,
        barcode: '3384442254823',
        status: 'done',
        rewatches: 2,
        dates: ['2018-11-10', '2022-04-16', '2025-01-19'],
        color: '#1e3a8a',
        poster: ''
      },
      {
        id: 'film-2',
        category: 'films',
        title: 'La Forme de l’eau',
        year: 2017,
        creator: 'Guillermo del Toro',
        actors: ['Sally Hawkins', 'Michael Shannon', 'Richard Jenkins', 'Octavia Spencer'],
        genres: ['Fantastique', 'Romance', 'Drame'],
        metric: 123,
        nationality: 'États-Unis',
        synopsis: 'Dans un laboratoire gouvernemental ultra-secret des années 1960, Elisa, une employée muette, découvre une créature amphibie retenue captive.',
        videoFormat: 'BR',
        steelbook: false,
        isBoxset: false,
        boxsetName: '',
        saga: '',
        sagaOrder: null,
        barcode: '3344428071929',
        status: 'done',
        rewatches: 1,
        dates: ['2018-03-04', '2023-09-12'],
        color: '#0f766e',
        poster: ''
      },
      {
        id: 'film-3',
        category: 'films',
        title: 'Dune : Première Partie',
        year: 2021,
        creator: 'Denis Villeneuve',
        actors: ['Timothée Chalamet', 'Rebecca Ferguson', 'Oscar Isaac', 'Zendaya'],
        genres: ['Science-Fiction', 'Aventure'],
        metric: 155,
        nationality: 'États-Unis / Canada',
        synopsis: 'Paul Atreides, jeune homme brillant au destin hors du commun, doit se rendre sur la planète la plus dangereuse de l’univers afin d’assurer l’avenir de sa famille et de son peuple.',
        videoFormat: '4K',
        steelbook: true,
        isBoxset: false,
        boxsetName: '',
        saga: 'Dune',
        sagaOrder: 1,
        barcode: '5051889681533',
        status: 'done',
        rewatches: 2,
        dates: ['2021-10-15', '2024-02-20', '2025-08-03'],
        color: '#b45309',
        poster: ''
      },
      {
        id: 'film-4',
        category: 'films',
        title: 'Dune : Deuxième Partie',
        year: 2024,
        creator: 'Denis Villeneuve',
        actors: ['Timothée Chalamet', 'Zendaya', 'Rebecca Ferguson', 'Javier Bardem'],
        genres: ['Science-Fiction', 'Aventure'],
        metric: 166,
        nationality: 'États-Unis / Canada',
        synopsis: 'Paul Atreides s’unit à Chani et aux Fremen tout en préparant sa revanche contre les conspirateurs qui ont détruit sa famille.',
        videoFormat: '4K',
        steelbook: true,
        isBoxset: false,
        boxsetName: '',
        saga: 'Dune',
        sagaOrder: 2,
        barcode: '5051889729143',
        status: 'todo',
        rewatches: 0,
        dates: [],
        color: '#92400e',
        poster: ''
      },
      {
        id: 'film-5',
        category: 'films',
        title: 'Inception',
        year: 2010,
        creator: 'Christopher Nolan',
        actors: ['Leonardo DiCaprio', 'Joseph Gordon-Levitt', 'Elliot Page', 'Tom Hardy'],
        genres: ['Science-Fiction', 'Thriller', 'Action'],
        metric: 148,
        nationality: 'États-Unis / Royaume-Uni',
        synopsis: 'Dom Cobb est un voleur expérimenté dans l’art périlleux de l’extraction : sa spécialité consiste à s’approprier les secrets les plus précieux d’un individu enfouis au plus profond de son subconscient.',
        videoFormat: '4K',
        steelbook: false,
        isBoxset: true,
        boxsetName: 'Coffret Christopher Nolan 4K',
        saga: '',
        sagaOrder: null,
        barcode: '5051889614425',
        status: 'done',
        rewatches: 3,
        dates: ['2010-08-01', '2016-05-14', '2020-11-22', '2024-07-08'],
        color: '#1d4ed8',
        poster: ''
      },
      {
        id: 'film-6',
        category: 'films',
        title: 'Oppenheimer',
        year: 2023,
        creator: 'Christopher Nolan',
        actors: ['Cillian Murphy', 'Emily Blunt', 'Matt Damon', 'Robert Downey Jr.'],
        genres: ['Drame', 'Histoire'],
        metric: 180,
        nationality: 'États-Unis / Royaume-Uni',
        synopsis: 'L’histoire du physicien américain J. Robert Oppenheimer et de son rôle dans le développement de la bombe atomique durant le projet Manhattan.',
        videoFormat: '4K',
        steelbook: true,
        isBoxset: false,
        boxsetName: '',
        saga: '',
        sagaOrder: null,
        barcode: '5053083265182',
        status: 'done',
        rewatches: 1,
        dates: ['2023-07-24', '2024-12-28'],
        color: '#9a3412',
        poster: ''
      },
      {
        id: 'film-7',
        category: 'films',
        title: 'Le Voyage de Chihiro',
        year: 2001,
        creator: 'Hayao Miyazaki',
        actors: ['Rumi Hiiragi', 'Miyu Irino', 'Mari Natsuki'],
        genres: ['Animation', 'Fantastique', 'Aventure'],
        metric: 125,
        nationality: 'Japon',
        synopsis: 'Chihiro, une fillette de dix ans, pénètre avec ses parents dans un monde peuplé d’esprits et de dieux anciens.',
        videoFormat: 'BR',
        steelbook: false,
        isBoxset: false,
        boxsetName: '',
        saga: '',
        sagaOrder: null,
        barcode: '3700301045911',
        status: 'done',
        rewatches: 2,
        dates: ['2015-03-11', '2020-04-02', '2024-01-06'],
        color: '#be123c',
        poster: ''
      },
      {
        id: 'film-8',
        category: 'films',
        title: 'Les Affranchis',
        year: 1990,
        creator: 'Martin Scorsese',
        actors: ['Robert De Niro', 'Ray Liotta', 'Joe Pesci', 'Lorraine Bracco'],
        genres: ['Crime', 'Drame'],
        metric: 146,
        nationality: 'États-Unis',
        synopsis: 'Depuis son enfance à Brooklyn, Henry Hill rêve de devenir gangster et gravit les échelons de la mafia new-yorkaise.',
        videoFormat: 'DVD',
        steelbook: false,
        isBoxset: false,
        boxsetName: '',
        saga: '',
        sagaOrder: null,
        barcode: '7321950120390',
        status: 'done',
        rewatches: 0,
        dates: ['2019-10-05'],
        color: '#374151',
        poster: ''
      },
      {
        id: 'serie-1',
        category: 'series',
        title: 'Twin Peaks',
        year: 1990,
        creator: 'David Lynch & Mark Frost',
        actors: ['Kyle MacLachlan', 'Michael Ontkean', 'Sherilyn Fenn'],
        genres: ['Mystère', 'Drame', 'Fantastique'],
        metric: 30,
        nationality: 'États-Unis',
        synopsis: 'L’agent spécial du FBI Dale Cooper enquête sur le meurtre de Laura Palmer dans la paisible ville forestière de Twin Peaks.',
        editionLabel: 'Coffret Intégrale Blu-ray',
        saga: 'Twin Peaks',
        sagaOrder: 1,
        barcode: '3333973207148',
        status: 'done',
        rewatches: 1,
        dates: ['2017-06-15', '2023-11-04'],
        color: '#7f1d1d',
        poster: ''
      },
      {
        id: 'serie-2',
        category: 'series',
        title: 'Severance',
        year: 2022,
        creator: 'Dan Erickson',
        actors: ['Adam Scott', 'Britt Lower', 'John Turturro', 'Christopher Walken'],
        genres: ['Science-Fiction', 'Thriller'],
        metric: 19,
        nationality: 'États-Unis',
        synopsis: 'Les employés de Lumon Industries subissent une dissociation chirurgicale séparant leurs souvenirs professionnels et personnels.',
        editionLabel: 'Saisons 1 & 2',
        saga: '',
        sagaOrder: null,
        barcode: '',
        status: 'in_progress',
        rewatches: 0,
        dates: ['2025-02-12'],
        color: '#1e3a8a',
        poster: ''
      },
      {
        id: 'bd-1',
        category: 'bd',
        title: 'Les Cigares du Pharaon',
        year: 1934,
        creator: 'Hergé',
        actors: [],
        genres: ['Aventure', 'Ligne Claire'],
        metric: 62,
        nationality: 'Belgique',
        synopsis: 'En croisière en Méditerranée, Tintin et Milou croisent l’égyptologue Philémon Siclone et se retrouvent sur la piste d’un trafic international.',
        editionLabel: 'Album Cartonné',
        saga: 'Les Aventures de Tintin',
        sagaOrder: 4,
        barcode: '9782203001039',
        status: 'done',
        rewatches: 2,
        dates: ['2014-07-12', '2021-08-19', '2024-05-01'],
        color: '#eab308',
        poster: ''
      },
      {
        id: 'bd-2',
        category: 'bd',
        title: 'Le Lotus bleu',
        year: 1936,
        creator: 'Hergé',
        actors: [],
        genres: ['Aventure', 'Ligne Claire'],
        metric: 62,
        nationality: 'Belgique',
        synopsis: 'Poursuivant son enquête en Chine à Shanghai, Tintin fait la connaissance du jeune Tchang.',
        editionLabel: 'Album Cartonné',
        saga: 'Les Aventures de Tintin',
        sagaOrder: 5,
        barcode: '9782203001046',
        status: 'todo',
        rewatches: 0,
        dates: [],
        color: '#dc2626',
        poster: ''
      },
      {
        id: 'livre-1',
        category: 'livres',
        title: 'Les Misérables',
        year: 1862,
        creator: 'Victor Hugo',
        actors: [],
        genres: ['Roman historique', 'Classique'],
        metric: 1792,
        nationality: 'France',
        synopsis: 'Le destin de Jean Valjean, ancien bagnard en quête de rédemption dans la France du XIXe siècle.',
        editionLabel: 'Bibliothèque de la Pléiade',
        saga: '',
        sagaOrder: null,
        barcode: '9782070116485',
        status: 'done',
        rewatches: 0,
        dates: ['2022-09-30'],
        color: '#5c2323',
        poster: ''
      },
      {
        id: 'livre-2',
        category: 'livres',
        title: 'Le Comte de Monte-Cristo',
        year: 1844,
        creator: 'Alexandre Dumas',
        actors: [],
        genres: ['Aventure', 'Classique'],
        metric: 1536,
        nationality: 'France',
        synopsis: 'Emprisonné à tort au château d’If, Edmond Dantès s’évade après quatorze ans et prépare méthodiquement sa vengeance.',
        editionLabel: 'Bibliothèque de la Pléiade',
        saga: '',
        sagaOrder: null,
        barcode: '9782070109791',
        status: 'todo',
        rewatches: 0,
        dates: [],
        color: '#234234',
        poster: ''
      }
    ];

    /* =========================================================================
       TRI ALPHABÉTIQUE PAR NOM DE FAMILLE (AVEC PARTICULE EN TÊTE SI PRÉSENTE)
       ========================================================================= */
    function getSurnameSortKey(fullName) {
      const cleaned = (fullName || '').trim().replace(/\s+/g, ' ');
      if (!cleaned) return '';

      if (cleaned.includes(',')) {
        const [lastPart, firstPart] = cleaned.split(',').map(s => s.trim());
        return `${lastPart} ${firstPart || ''}`.trim();
      }

      const parts = cleaned.split(' ');
      if (parts.length === 1) return parts[0];

      // Remonte depuis le dernier mot pour conserver les particules rattachées au nom :
      // "Guillermo del Toro" -> "del Toro Guillermo" (lettre D)
      // "Brian De Palma" -> "De Palma Brian" (lettre D)
      // "Lars von Trier" -> "von Trier Lars" (lettre V)
      // "Pieter van Der Berg" -> "van Der Berg Pieter" (lettre V)
      let surnameStartIndex = parts.length - 1;
      while (
        surnameStartIndex > 1 &&
        SURNAME_PARTICLES.has(parts[surnameStartIndex - 1].toLowerCase().replace(/['’]/g, ''))
      ) {
        surnameStartIndex--;
      }

      const surnameWithParticles = parts.slice(surnameStartIndex).join(' ');
      const givenNames = parts.slice(0, surnameStartIndex).join(' ');
      return `${surnameWithParticles} ${givenNames}`.trim();
    }

    function compareBySurname(nameA, nameB) {
      const keyA = getSurnameSortKey(nameA);
      const keyB = getSurnameSortKey(nameB);
      const cmp = keyA.localeCompare(keyB, 'fr', { sensitivity: 'base' });
      if (cmp !== 0) return cmp;
      return (nameA || '').localeCompare(nameB || '', 'fr', { sensitivity: 'base' });
    }

    /* =========================================================================
       ÉTAT GLOBAL
       ========================================================================= */
    let items = [];
    let currentTab = 'accueil';
    let statsCategory = 'films';
    let randomBoosterCategory = 'all';
    let randomStatusFilter = 'all'; // 'todo' | 'done' | 'all'
    let randomCategory = 'films';
    let randomViewMode = false;
    let randomResults = [];
    let randomIsSpinning = false;
    let randomPackOpened = false;
    let randomRevealedCount = 0;
    let randomSummaryShown = false;
    let formDatesTemp = [];
    let formTmdbDebounce = null;
    let modalTmdbDebounce = null;
    let tmdbDirectorCandidates = new Map();
    let tmdbDirectorFilmography = [];
    let selectedTmdbDirector = null;
    let selectedTmdbDirectorMovieIds = new Set();
    let tmdbDirectorImportInProgress = false;
    let barcodeStream = null;
    let barcodeScanFrame = null;
    let filmFiltersOpen = false;
    let bottomNavMenuOpen = false;

    let filterState = {
      search: '',
      statusFilter: 'all',
      filmSort: 'director_chrono',
      sagaFilter: 'all'
    };

    const UNIVERSE_TABS = [
      { id: 'films', label: 'Films', icon: '🎬' },
      { id: 'series', label: 'Séries', icon: '📺' },
      { id: 'bd', label: 'BD', icon: '💬' },
      { id: 'livres', label: 'Livres', icon: '📚' }
    ];

    const BOTTOM_TABS = [
      { id: 'accueil', label: 'Accueil', icon: '🏠' },
      ...UNIVERSE_TABS,
      { id: 'stats', label: 'Stats', icon: '📊' }
    ];

    const CARD_STYLES = {
      films: { label: 'FILM', icon: '🎬', accent: '#facc15', metricUnit: 'min' },
      series: { label: 'SÉRIE', icon: '📺', accent: '#c4b5fd', metricUnit: 'ép.' },
      bd: { label: 'BD', icon: '💬', accent: '#7dd3fc', metricUnit: 'p.' },
      livres: { label: 'LIVRE', icon: '📚', accent: '#6ee7b7', metricUnit: 'p.' }
    };

    const RANDOM_BOOSTER_SIZE = 4;

    const RANDOM_BOOSTERS = [
      { id: 'drame-romance', label: 'Drame / Romance', icon: '💞', accent: '#e879a9', genres: ['drame', 'romance'] },
      { id: 'action-aventure', label: 'Action / Aventure', icon: '⚔️', accent: '#f97316', genres: ['action', 'aventure'] },
      { id: 'comedie', label: 'Comédie', icon: '🎭', accent: '#eab308', genres: ['comedie'] },
      { id: 'science-fantastique', label: 'Science-fiction / Fantastique', icon: '✨', accent: '#8b5cf6', genres: ['science fiction', 'sci fi', 'fantastique', 'fantasy'] },
      { id: 'thriller-policier', label: 'Thriller / Policier', icon: '🕵️', accent: '#0f766e', genres: ['thriller', 'policier', 'crime', 'mystere', 'mystery', 'detective'] },
      { id: 'all', label: 'Toutes catégories', icon: '🌈', accent: '#2563eb', genres: [] }
    ];

    /* =========================================================================
       INITIALISATION & NORMALISATION DES DONNÉES
       ========================================================================= */
    function normalizeItem(raw) {
      const status = raw.status
        ? raw.status
        : (raw.completed ? 'done' : 'todo');
      const rewatches = typeof raw.rewatches === 'number'
        ? raw.rewatches
        : Math.max(0, (raw.views || 0) - 1);
      const videoFormat = raw.videoFormat
        ? raw.videoFormat
        : (raw.has4k ? '4K' : (raw.hasBR ? 'BR' : 'DVD'));

      return {
        ...raw,
        status,
        rewatches,
        videoFormat,
        rewatchWanted: raw.rewatchWanted === true,
        dates: Array.isArray(raw.dates) ? raw.dates : []
      };
    }

    function normalizeImportedItems(data) {
      if (!Array.isArray(data)) {
        throw new Error('Le fichier doit contenir une liste de fiches.');
      }

      const categories = new Set(UNIVERSE_TABS.map(tab => tab.id));
      const statuses = new Set(['done', 'todo', 'in_progress']);
      const ids = new Set();

      return data.map((item, index) => {
        const label = `Fiche ${index + 1}`;
        if (!item || typeof item !== 'object' || Array.isArray(item)) {
          throw new Error(`${label} : format invalide.`);
        }
        if (typeof item.id !== 'string' || !item.id.trim()) {
          throw new Error(`${label} : identifiant manquant ou invalide.`);
        }
        if (ids.has(item.id)) {
          throw new Error(`${label} : identifiant en double.`);
        }
        if (!categories.has(item.category)) {
          throw new Error(`${label} : univers manquant ou invalide.`);
        }
        if (typeof item.title !== 'string' || !item.title.trim()) {
          throw new Error(`${label} : titre manquant ou invalide.`);
        }
        if (item.status && !statuses.has(item.status)) {
          throw new Error(`${label} : statut invalide.`);
        }
        for (const field of ['actors', 'genres', 'dates']) {
          if (item[field] != null && (!Array.isArray(item[field]) || item[field].some(value => typeof value !== 'string'))) {
            throw new Error(`${label} : le champ « ${field} » doit être une liste de textes.`);
          }
        }

        ids.add(item.id);
        return normalizeItem(item);
      });
    }

    function cloneDefaultItems() {
      return JSON.parse(JSON.stringify(DEFAULT_ITEMS));
    }

    function parseStoredItems(raw) {
      if (raw === null || raw === '') return cloneDefaultItems();
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed.map(normalizeItem) : cloneDefaultItems();
    }

    function initApp() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        items = parseStoredItems(raw);
        if (raw === null || raw === '') saveItems();
      } catch (_) {
        items = cloneDefaultItems();
      }
      refreshTmdbKeyUI();
      initSwipeNavigation();
      switchTab('accueil');
    }

    function saveItems() {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
        return true;
      } catch (_) {
        showToast('Erreur lors de la sauvegarde locale.');
        return false;
      }
    }

    function showToast(msg, tone = 'neutral') {
      const toast = document.getElementById('toast');
      toast.textContent = msg;
      toast.dataset.tone = tone;
      toast.classList.remove('hidden');
      clearTimeout(window._toastTimer);
      window._toastTimer = setTimeout(() => toast.classList.add('hidden'), 2800);
    }

    /* =========================================================================
       NAVIGATION & IDENTITÉS VISUELLES
       ========================================================================= */
    function getAdjacentTabForSwipe(tabId, deltaX) {
      const currentIndex = BOTTOM_TABS.findIndex(tab => tab.id === tabId);
      if (currentIndex === -1) return null;
      const nextTab = BOTTOM_TABS[currentIndex + (deltaX < 0 ? 1 : -1)];
      return nextTab ? nextTab.id : null;
    }

    function initSwipeNavigation() {
      const main = document.getElementById('main-container');
      let touchStart = null;

      main.addEventListener('touchstart', event => {
        if (event.touches.length !== 1) {
          touchStart = null;
          return;
        }

        const target = event.target;
        if (target && typeof target.closest === 'function' &&
            target.closest('button, input, textarea, select, a, summary, [contenteditable="true"]')) {
          touchStart = null;
          return;
        }

        const touch = event.touches[0];
        touchStart = { x: touch.clientX, y: touch.clientY };
      }, { passive: true });

      main.addEventListener('touchmove', event => {
        if (!touchStart || event.touches.length !== 1) {
          touchStart = null;
          return;
        }

        const touch = event.touches[0];
        const deltaX = touch.clientX - touchStart.x;
        const deltaY = touch.clientY - touchStart.y;
        if (Math.abs(deltaX) > 10 && Math.abs(deltaX) > Math.abs(deltaY) * 1.3) {
          event.preventDefault();
        }
      }, { passive: false });

      main.addEventListener('touchend', event => {
        if (!touchStart || !event.changedTouches.length) {
          touchStart = null;
          return;
        }

        const touch = event.changedTouches[0];
        const deltaX = touch.clientX - touchStart.x;
        const deltaY = touch.clientY - touchStart.y;
        if (Math.abs(deltaX) >= 60 && Math.abs(deltaX) > Math.abs(deltaY) * 1.3) {
          const nextTab = getAdjacentTabForSwipe(currentTab, deltaX);
          if (nextTab) switchTab(nextTab);
        }
        touchStart = null;
      }, { passive: true });

      main.addEventListener('touchcancel', () => {
        touchStart = null;
      }, { passive: true });
    }

    function switchTab(tab, preserveScroll = false, preserveFilters = false) {
      currentTab = tab;
      randomViewMode = false;
      bottomNavMenuOpen = false;
      if (!preserveFilters) {
        filterState.search = '';
        filterState.statusFilter = 'all';
      }

      const header = document.getElementById('app-header');
      const bottomNav = document.getElementById('bottom-nav');
      const main = document.getElementById('main-container');

      if (tab === 'accueil') {
        header.classList.add('hidden');
        bottomNav.classList.add('hidden');
        bottomNav.classList.remove('flex');
        document.body.className = 'theme-clean min-h-screen flex flex-col';
        main.className = 'flex-1 max-w-4xl w-full mx-auto px-4 py-8 flex items-center justify-center';
        renderHomeView(main);
        return;
      }

      header.classList.remove('hidden');
      bottomNav.classList.remove('hidden');
      bottomNav.classList.add('flex');
      main.className = 'flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 pt-5 pb-24';

      applyThemeForTab(tab);

      if (['films', 'series', 'bd', 'livres'].includes(tab)) {
        renderUniverseView(main, tab);
      } else if (tab === 'stats') {
        renderStatsView(main);
      }
      if (!preserveScroll) window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function applyThemeForTab(tab) {
      const body = document.body;
      const header = document.getElementById('app-header');
      const logoIcon = document.getElementById('logo-icon');
      const logoText = document.getElementById('logo-text');
      const activeTitle = document.getElementById('header-active-title');
      const bottomNav = document.getElementById('bottom-nav');
      const btnAdd = document.getElementById('btn-add-global');
      const btnTmdb = document.getElementById('btn-tmdb');
      const btnBarcode = document.getElementById('btn-barcode');
      const btnBackup = document.getElementById('btn-backup');

      const tabMeta = BOTTOM_TABS.find(t => t.id === tab) || { label: tab, icon: '' };
      activeTitle.textContent = `${tabMeta.icon} ${tabMeta.label}`;

      const showTmdbBtn = tab === 'films' || tab === 'series';
      btnTmdb.classList.toggle('hidden', !showTmdbBtn);
      btnTmdb.classList.toggle('flex', showTmdbBtn);

      body.classList.remove('theme-clean', 'theme-films', 'theme-series', 'theme-livres', 'theme-bd');

      if (tab === 'films') {
        body.classList.add('theme-films');
        header.className = 'sticky top-0 z-30 backdrop-blur-md border-b border-[#facc15]/30 bg-[#0b1e5b]/90 text-white';
        logoIcon.className = 'w-9 h-9 rounded-xl flex items-center justify-center bg-[#facc15] text-[#0b1e5b] font-bold';
        logoText.className = 'hidden sm:inline text-lg font-bold tracking-wide font-blockbuster text-[#facc15] uppercase';
        activeTitle.className = 'text-xs sm:text-sm font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-xl bg-[#facc15]/15 text-[#facc15] border border-[#facc15]/35';
        bottomNav.className = 'fixed bottom-0 inset-x-0 z-30 border-t border-[#facc15]/30 bg-[#071440]/95 backdrop-blur-lg px-1 py-1.5 flex justify-around items-center text-white';
        btnAdd.className = 'px-3.5 py-2 rounded-xl text-xs sm:text-sm font-extrabold bg-[#facc15] text-[#0b1e5b] hover:bg-yellow-300 transition flex items-center gap-1';
        btnTmdb.className = 'px-3 py-2 rounded-xl text-xs sm:text-sm font-bold bg-[#facc15]/20 hover:bg-[#facc15]/30 text-[#facc15] border border-[#facc15]/40 transition items-center gap-1.5';
        btnBarcode.className = 'px-3 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-white/10 hover:bg-white/20 text-blue-100 transition flex items-center gap-1.5';
        btnBackup.className = 'p-2 sm:px-3 sm:py-2 rounded-xl text-xs sm:text-sm font-semibold bg-white/10 hover:bg-white/20 text-blue-100 transition flex items-center gap-1.5';
      } else if (tab === 'series') {
        body.classList.add('theme-series');
        header.className = 'sticky top-0 z-30 backdrop-blur-md border-b border-amber-700/40 bg-[#1f1916]/90 text-[#F5EFE6]';
        logoIcon.className = 'w-9 h-9 rounded-2xl flex items-center justify-center bg-amber-600/20 border-2 border-amber-500/60 text-amber-400';
        logoText.className = 'hidden sm:inline text-lg font-bold tracking-tight text-amber-100';
        activeTitle.className = 'text-xs sm:text-sm font-bold px-2.5 py-1 rounded-xl bg-amber-500/15 text-amber-300 border border-amber-500/30';
        bottomNav.className = 'fixed bottom-0 inset-x-0 z-30 border-t border-amber-700/40 bg-[#1f1916]/95 backdrop-blur-lg px-1 py-1.5 flex justify-around items-center text-[#F5EFE6]';
        btnAdd.className = 'px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold bg-amber-600 text-white hover:bg-amber-500 transition flex items-center gap-1';
        btnTmdb.className = 'px-3 py-2 rounded-xl text-xs sm:text-sm font-bold bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/40 transition items-center gap-1.5';
        btnBarcode.className = 'px-3 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-white/5 hover:bg-white/15 text-amber-200 transition flex items-center gap-1.5';
        btnBackup.className = 'p-2 sm:px-3 sm:py-2 rounded-xl text-xs sm:text-sm font-semibold bg-white/5 hover:bg-white/15 text-amber-200 transition flex items-center gap-1.5';
      } else if (tab === 'livres') {
        body.classList.add('theme-livres');
        header.className = 'sticky top-0 z-30 backdrop-blur-md border-b border-[#D6C7B2] bg-[#f6f1e7]/90 text-[#261C15]';
        logoIcon.className = 'w-9 h-9 rounded-xl flex items-center justify-center bg-[#5c2323] text-[#faf6ee]';
        logoText.className = 'hidden sm:inline text-lg font-bold tracking-tight font-library text-[#261C15]';
        activeTitle.className = 'text-xs sm:text-sm font-bold font-library px-2.5 py-1 rounded-xl bg-[#5c2323]/10 text-[#5c2323]';
        bottomNav.className = 'fixed bottom-0 inset-x-0 z-30 border-t border-[#D6C7B2] bg-[#f6f1e7]/95 backdrop-blur-lg px-1 py-1.5 flex justify-around items-center text-[#261C15]';
        btnAdd.className = 'px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold bg-[#234234] text-[#faf6ee] hover:bg-[#193026] transition flex items-center gap-1';
        btnBarcode.className = 'px-3 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-[#EBE1D1] hover:bg-[#DFD2BD] text-[#4A3828] transition flex items-center gap-1.5';
        btnBackup.className = 'p-2 sm:px-3 sm:py-2 rounded-xl text-xs sm:text-sm font-semibold bg-[#EBE1D1] hover:bg-[#DFD2BD] text-[#4A3828] transition flex items-center gap-1.5';
      } else if (tab === 'bd') {
        body.classList.add('theme-bd');
        header.className = 'sticky top-0 z-30 backdrop-blur-md border-b-2 border-[#18181b] bg-[#eab308]/95 text-[#18181b]';
        logoIcon.className = 'w-9 h-9 rounded-xl flex items-center justify-center bg-[#dc2626] text-white border-2 border-[#18181b]';
        logoText.className = 'hidden sm:inline text-lg font-extrabold tracking-tight font-comic text-[#18181b]';
        activeTitle.className = 'text-xs sm:text-sm font-extrabold font-comic px-2.5 py-1 rounded-xl bg-white text-[#18181b] border-2 border-[#18181b]';
        bottomNav.className = 'fixed bottom-0 inset-x-0 z-30 border-t-2 border-[#18181b] bg-[#eab308]/95 backdrop-blur-lg px-1 py-1.5 flex justify-around items-center text-[#18181b]';
        btnAdd.className = 'px-3.5 py-2 rounded-xl text-xs sm:text-sm font-extrabold bg-[#0284c7] text-white border-2 border-[#18181b] hover:bg-sky-700 transition flex items-center gap-1';
        btnBarcode.className = 'px-3 py-2 rounded-xl text-xs sm:text-sm font-bold bg-white border-2 border-[#18181b] text-[#18181b] hover:bg-slate-100 transition flex items-center gap-1.5';
        btnBackup.className = 'p-2 sm:px-3 sm:py-2 rounded-xl text-xs sm:text-sm font-bold bg-white border-2 border-[#18181b] text-[#18181b] hover:bg-slate-100 transition flex items-center gap-1.5';
      } else {
        body.classList.add('theme-clean');
        header.className = 'sticky top-0 z-30 backdrop-blur-md border-b border-slate-200 bg-white/90 text-slate-900';
        logoIcon.className = 'w-9 h-9 rounded-xl flex items-center justify-center bg-slate-900 text-white';
        logoText.className = 'hidden sm:inline text-lg font-bold tracking-tight text-slate-900';
        activeTitle.className = 'text-xs sm:text-sm font-bold px-2.5 py-1 rounded-xl bg-slate-100 text-slate-800';
        bottomNav.className = 'fixed bottom-0 inset-x-0 z-30 border-t border-slate-200 bg-white/95 backdrop-blur-lg px-1 py-1.5 flex justify-around items-center text-slate-800';
        btnAdd.className = 'px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold bg-slate-900 text-white hover:bg-slate-800 transition flex items-center gap-1';
        btnBarcode.className = 'px-3 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-slate-100 hover:bg-slate-200 text-slate-700 transition flex items-center gap-1.5';
        btnBackup.className = 'p-2 sm:px-3 sm:py-2 rounded-xl text-xs sm:text-sm font-semibold bg-slate-100 hover:bg-slate-200 text-slate-700 transition flex items-center gap-1.5';
      }

      renderBottomNav(tab);
    }

    function renderBottomNav(activeTab) {
      const bottomNav = document.getElementById('bottom-nav');
      const primaryTabs = BOTTOM_TABS.filter(t => t.id !== 'stats');
      const tabButtons = primaryTabs.map(t => {
        const isActive = t.id === activeTab && !randomViewMode;
        let activeStyle = isActive ? 'font-extrabold scale-105 opacity-100' : 'opacity-65 hover:opacity-100';
        if (isActive && activeTab === 'films') activeStyle += ' text-[#facc15]';
        if (isActive && activeTab === 'bd') activeStyle += ' text-[#dc2626]';
        return `
          <button type="button" onclick="switchTab('${t.id}')" class="flex flex-1 flex-col items-center justify-center min-w-[44px] min-h-[44px] py-1 px-0.5 sm:px-3 rounded-xl transition ${activeStyle}">
            <span class="text-base leading-none mb-0.5">${t.icon}</span>
            <span class="text-[11px] sm:text-xs tracking-tight">${t.label}</span>
          </button>
        `;
      }).join('');
      const menuIsActive = activeTab === 'stats' || randomViewMode;
      const moreMenu = bottomNavMenuOpen
        ? `
          <div id="bottom-nav-menu" class="bottom-nav-menu">
            <button type="button" onclick="switchTab('stats')" class="${activeTab === 'stats' ? 'bottom-nav-menu-active' : ''}">
              <span aria-hidden="true">📊</span><span>Stats</span>
            </button>
            <button type="button" onclick="switchToRandomForUniverse(randomCategory)" class="${randomViewMode ? 'bottom-nav-menu-active' : ''}">
              <span aria-hidden="true">🎲</span><span>Hasard</span>
            </button>
          </div>
        `
        : '';
      const moreButton = `
        <button type="button" onclick="toggleBottomNavMenu()" aria-expanded="${bottomNavMenuOpen}" aria-controls="bottom-nav-menu" class="flex flex-1 flex-col items-center justify-center min-w-[44px] min-h-[44px] py-1 px-0.5 sm:px-3 rounded-xl transition ${menuIsActive ? 'font-extrabold scale-105 opacity-100' : 'opacity-65 hover:opacity-100'}">
          <span class="text-base leading-none mb-0.5">•••</span>
          <span class="text-[11px] sm:text-xs tracking-tight">Plus</span>
        </button>
      `;
      bottomNav.innerHTML = moreMenu + tabButtons + moreButton;
    }

    function toggleBottomNavMenu() {
      bottomNavMenuOpen = !bottomNavMenuOpen;
      renderBottomNav(currentTab);
    }

    function switchToRandomForUniverse(category) {
      if (!UNIVERSE_TABS.some(tab => tab.id === category)) return;
      if (randomCategory !== category) {
        randomResults = [];
        randomRevealedCount = 0;
        randomPackOpened = false;
        randomSummaryShown = false;
      }
      randomCategory = category;
      randomViewMode = true;
      currentTab = category;
      bottomNavMenuOpen = false;
      applyThemeForTab(category);
      renderRandomView(document.getElementById('main-container'), category);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function openStatsForUniverse(category) {
      if (!UNIVERSE_TABS.some(tab => tab.id === category)) return;
      statsCategory = category;
      switchTab('stats');
    }

    /* =========================================================================
       1. ÉCRAN D'ACCUEIL MINIMALISTE (LOGO + TITRE + GRAND CARRÉ 4 UNIVERS)
       ========================================================================= */
    function renderHomeView(container) {
      container.innerHTML = `
        <div class="home-shell w-full flex flex-col items-center justify-center gap-7">
          <div class="flex flex-col items-center gap-2.5">
            <div class="brand-mark w-16 h-16 rounded-2xl flex items-center justify-center">
              <svg class="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <rect x="3" y="4" width="7" height="16" rx="1.5"></rect>
                <rect x="14" y="4" width="7" height="10" rx="1.5"></rect>
                <line x1="14" y1="18" x2="21" y2="18"></line>
              </svg>
            </div>
            <h1 class="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">MyCollection</h1>
            <p class="home-subtitle text-sm">Films, séries, BD et livres : tout ce que tu aimes, au même endroit.</p>
          </div>

          <div class="home-grid w-full max-w-md aspect-square rounded-3xl border border-white/80 p-4 sm:p-5 grid grid-cols-2 grid-rows-2 gap-3 sm:gap-4">
            ${UNIVERSE_TABS.map(u => `
              <button type="button" onclick="switchTab('${u.id}')" class="home-universe-card rounded-2xl border border-white/80 text-slate-800 hover:bg-slate-900 hover:text-white hover:border-slate-900 transition-all flex flex-col items-center justify-center gap-2 p-3 sm:p-4 group active:scale-[0.98]">
                <span class="text-3xl sm:text-4xl transition-transform group-hover:scale-110">${u.icon}</span>
                <span class="text-base sm:text-lg font-bold tracking-tight">${u.label}</span>
              </button>
            `).join('')}
          </div>
        </div>
      `;
    }

    /* =========================================================================
       2-5. VUES DES UNIVERS
       ========================================================================= */
    function renderFilmSagaGroups(films) {
      const groups = new Map();
      films.forEach(film => {
        const name = film.saga.trim();
        const key = name.toLocaleLowerCase('fr');
        if (!groups.has(key)) groups.set(key, { name, items: [] });
        groups.get(key).items.push(film);
      });

      return [...groups.values()]
        .sort((a, b) => a.name.localeCompare(b.name, 'fr', { sensitivity: 'base' }))
        .map(group => {
          const sagaFilms = group.items.sort((a, b) => {
            const orderA = Number(a.sagaOrder);
            const orderB = Number(b.sagaOrder);
            const hasOrderA = Number.isFinite(orderA) && orderA > 0;
            const hasOrderB = Number.isFinite(orderB) && orderB > 0;
            if (hasOrderA && hasOrderB && orderA !== orderB) return orderA - orderB;
            if (hasOrderA !== hasOrderB) return hasOrderA ? -1 : 1;
            const yearDiff = (a.year || 0) - (b.year || 0);
            return yearDiff !== 0
              ? yearDiff
              : (a.title || '').localeCompare(b.title || '', 'fr', { sensitivity: 'base' });
          });
          return `
            <section class="space-y-3">
              <div class="flex items-baseline justify-between border-b border-[#facc15]/30 pb-1">
                <h2 class="text-base sm:text-lg font-bold text-[#facc15]">
                  Saga : ${escapeHtml(group.name)} <span class="text-xs font-normal text-blue-200">(${sagaFilms.length})</span>
                </h2>
              </div>
              <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 sm:gap-5">
                ${sagaFilms.map(renderCard).join('')}
              </div>
            </section>
          `;
        }).join('');
    }

    function renderUniverseView(container, category) {
      const catItems = items.filter(i => i.category === category);
      const isMedia = category === 'films' || category === 'series';
      const doneLabel = isMedia ? 'Vu' : 'Lu';
      const todoLabel = isMedia ? 'À voir' : 'À lire';

      let filtered = catItems.filter(item => {
        if (filterState.statusFilter === 'done' && item.status !== 'done') return false;
        if (filterState.statusFilter === 'todo' && item.status !== 'todo') return false;
        if (filterState.statusFilter === 'in_progress' && item.status !== 'in_progress') return false;
        if (filterState.statusFilter === 'rewatch' && item.rewatchWanted !== true) return false;
        if (category === 'films' && filterState.sagaFilter !== 'all' && item.saga !== filterState.sagaFilter) return false;
        if (filterState.search.trim()) {
          const q = filterState.search.toLowerCase();
          const hay = [
            item.title, item.creator, item.nationality || '', item.synopsis || '',
            ...(item.actors || []), ...(item.genres || []),
            item.saga || '', item.boxsetName || '', item.editionLabel || '', item.barcode || ''
          ].join(' ').toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      });

      let sagaSortedItems = [];
      if (category === 'films') {
        const hasSaga = item => typeof item.saga === 'string' && item.saga.trim();
        if (filterState.filmSort === 'director_chrono') {
          const usesSagaGrouping = item => item.groupBySaga === true && hasSaga(item);
          sagaSortedItems = filtered.filter(usesSagaGrouping);
          filtered = filtered.filter(item => !usesSagaGrouping(item));
        } else if (filterState.filmSort === 'saga_asc') {
          sagaSortedItems = filtered.filter(hasSaga);
          filtered = filtered.filter(item => !hasSaga(item));
        }

        filtered.sort((a, b) => {
          if (filterState.filmSort === 'director_chrono') {
            const cmp = compareBySurname(a.creator, b.creator);
            if (cmp !== 0) return cmp;
            const yearDiff = (a.year || 0) - (b.year || 0);
            return yearDiff !== 0 ? yearDiff : (a.title || '').localeCompare(b.title || '', 'fr', { sensitivity: 'base' });
          }
          if (filterState.filmSort === 'year_desc') return (b.year || 0) - (a.year || 0);
          return (a.title || '').localeCompare(b.title || '', 'fr', { sensitivity: 'base' });
        });
      } else if (category === 'series') {
        filtered.sort((a, b) => (a.title || '').localeCompare(b.title || '', 'fr', { sensitivity: 'base' }));
      } else if (category === 'livres') {
        filtered.sort((a, b) => {
          const cmp = compareBySurname(a.creator, b.creator);
          return cmp !== 0 ? cmp : (a.title || '').localeCompare(b.title || '', 'fr', { sensitivity: 'base' });
        });
      } else if (category === 'bd') {
        filtered.sort((a, b) => {
          const keyA = a.saga || compareBySurname(a.creator, '') || a.title || '';
          const keyB = b.saga || compareBySurname(b.creator, '') || b.title || '';
          const cmp = keyA.localeCompare(keyB, 'fr', { sensitivity: 'base' });
          if (cmp !== 0) return cmp;
          return (a.sagaOrder || a.year || 0) - (b.sagaOrder || b.year || 0);
        });
      }

      let banner = '';
      let filterBar = '';

      if (category === 'films') {
        banner = `
          <div class="glass-panel glass-hero rounded-2xl p-5 sm:p-6 bg-[#071440] border-2 border-[#facc15] shadow-lg flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span class="inline-block px-2.5 py-0.5 rounded bg-[#facc15] text-[#0b1e5b] text-[11px] font-extrabold uppercase tracking-widest mb-1">
                BLOCKBUSTER • ${catItems.length} FILM(S)
              </span>
              <h1 class="text-2xl sm:text-3xl font-bold font-blockbuster text-[#facc15]">FILMS</h1>
            </div>
            ${renderUniverseQuickActions(
              'films',
              '+ Ajouter un film',
              'px-4 py-2.5 rounded-xl bg-[#facc15] text-[#0b1e5b] font-extrabold text-sm hover:bg-yellow-300 transition',
              'px-3 py-2.5 rounded-xl border border-[#facc15]/50 text-[#facc15] text-xs font-bold hover:bg-[#facc15]/10 transition'
            )}
          </div>
        `;
        const filmSagas = [...new Set(catItems.map(item => item.saga).filter(Boolean))]
          .sort((a, b) => a.localeCompare(b, 'fr', { sensitivity: 'base' }));
        filterBar = `
          <div class="glass-panel bg-[#081749]/90 p-3.5 rounded-2xl border border-[#facc15]/25 space-y-3">
            <div class="grid grid-cols-1 md:grid-cols-12 gap-3">
              <div class="md:col-span-4 relative">
                <input id="film-search" type="search" value="${escapeHtml(filterState.search)}" oninput="onFilmSearchInput(this)" placeholder="Rechercher un film, réalisateur, acteur, saga..." class="w-full px-3.5 py-2.5 pr-10 rounded-xl bg-[#0D2B78] border border-blue-400/30 text-white placeholder-blue-300/60 text-sm focus:outline-none focus:border-[#facc15]" />
                <button type="button" onclick="clearFilmSearch()" aria-label="Effacer la recherche" class="${filterState.search ? '' : 'hidden'} absolute right-2 top-1/2 -translate-y-1/2 px-2 py-1 text-blue-200 hover:text-white">✕</button>
              </div>
              <button type="button" onclick="toggleFilmFilters()" aria-expanded="${filmFiltersOpen}" aria-controls="film-filter-controls" class="md:hidden flex items-center justify-between px-3 py-2 rounded-xl border border-[#facc15]/40 text-[#facc15] text-sm font-bold">
                <span>Filtres</span>
                <span aria-hidden="true">${filmFiltersOpen ? '▲' : '▼'}</span>
              </button>
              <div id="film-filter-controls" class="${filmFiltersOpen ? '' : 'hidden'} md:block md:col-span-8">
                <div class="grid grid-cols-1 md:grid-cols-8 gap-3">
                  <div class="md:col-span-3">
                    <select onchange="filterState.filmSort=this.value;renderUniverseView(document.getElementById('main-container'),'films')" class="w-full px-3.5 py-2.5 rounded-xl bg-[#0D2B78] border border-blue-400/30 text-amber-200 text-sm font-medium focus:outline-none">
                      <option value="director_chrono" ${filterState.filmSort === 'director_chrono' ? 'selected' : ''}>Réalisateur (Nom A→Z) & Année</option>
                      <option value="saga_asc" ${filterState.filmSort === 'saga_asc' ? 'selected' : ''}>Saga (A→Z) & ordre des volets</option>
                      <option value="title_asc" ${filterState.filmSort === 'title_asc' ? 'selected' : ''}>Titre (A→Z)</option>
                      <option value="year_desc" ${filterState.filmSort === 'year_desc' ? 'selected' : ''}>Année (décroissant)</option>
                    </select>
                  </div>
                  <div class="md:col-span-3">
                    <select onchange="filterState.sagaFilter=this.value;renderUniverseView(document.getElementById('main-container'),'films')" class="w-full px-3.5 py-2.5 rounded-xl bg-[#0D2B78] border border-blue-400/30 text-amber-200 text-sm font-medium focus:outline-none">
                      <option value="all">Toutes les sagas</option>
                      ${filmSagas.map(saga => `<option value="${escapeHtml(saga)}" ${filterState.sagaFilter === saga ? 'selected' : ''}>${escapeHtml(saga)}</option>`).join('')}
                    </select>
                  </div>
                  <button type="button" onclick="resetFilmFilters()" title="Réinitialiser les filtres" aria-label="Réinitialiser les filtres" class="md:col-span-2 px-3 py-2 rounded-xl border border-[#facc15]/40 text-[#facc15] text-lg font-bold hover:bg-[#facc15]/10">
                    ↺
                  </button>
                  <div class="md:col-span-8 flex gap-1.5">
                    ${renderStatusPills(category, doneLabel, todoLabel, false, catItems, true)}
                  </div>
                </div>
              </div>
            </div>
          </div>
        `;
      } else if (category === 'series') {
        banner = `
          <div class="glass-panel glass-hero tv-bezel p-5 sm:p-6 bg-[#2a211c] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span class="text-xs font-semibold uppercase tracking-widest text-amber-400">Télé Rétro • ${catItems.length} Série(s)</span>
              <h1 class="text-2xl sm:text-3xl font-bold text-amber-100 mt-1">Séries</h1>
            </div>
            ${renderUniverseQuickActions(
              'series',
              '+ Ajouter une série',
              'px-4 py-2.5 rounded-xl bg-amber-600 text-white font-bold text-sm hover:bg-amber-500 transition',
              'px-3 py-2.5 rounded-xl border border-amber-500/50 text-amber-300 text-xs font-bold hover:bg-amber-500/10 transition'
            )}
          </div>
        `;
        filterBar = `
          <div class="glass-panel grid grid-cols-1 md:grid-cols-12 gap-3 bg-[#2a211c] p-3.5 rounded-2xl border border-amber-700/35">
            <div class="md:col-span-7">
              <input type="text" value="${escapeHtml(filterState.search)}" onchange="filterState.search=this.value;renderUniverseView(document.getElementById('main-container'),'series')" placeholder="Rechercher une série, créateur..." class="w-full px-3.5 py-2.5 rounded-xl bg-[#1D1815] border border-amber-700/40 text-amber-50 placeholder-amber-200/40 text-sm focus:outline-none" />
            </div>
            <div class="md:col-span-5 flex gap-1.5">${renderStatusPills(category, doneLabel, todoLabel, true)}</div>
          </div>
        `;
      } else if (category === 'livres') {
        banner = `
          <div class="glass-panel glass-hero rounded-2xl p-5 sm:p-6 bg-[#faf6ee] border border-[#D8C9B4] shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span class="text-xs font-semibold uppercase tracking-widest text-[#5c2323]">Bibliothèque • ${catItems.length} Livre(s)</span>
              <h1 class="text-2xl sm:text-3xl font-bold font-library text-[#261C15] mt-1">Livres</h1>
            </div>
            ${renderUniverseQuickActions(
              'livres',
              '+ Ajouter un livre',
              'px-4 py-2.5 rounded-xl bg-[#234234] text-[#faf6ee] font-bold text-sm hover:bg-[#193026] transition',
              'px-3 py-2.5 rounded-xl border border-[#5c2323]/35 text-[#5c2323] text-xs font-bold hover:bg-[#5c2323]/10 transition'
            )}
          </div>
        `;
        filterBar = `
          <div class="glass-panel grid grid-cols-1 md:grid-cols-12 gap-3 bg-[#faf6ee] p-3.5 rounded-2xl border border-[#D8C9B4]">
            <div class="md:col-span-7">
              <input type="text" value="${escapeHtml(filterState.search)}" onchange="filterState.search=this.value;renderUniverseView(document.getElementById('main-container'),'livres')" placeholder="Rechercher un livre, auteur, édition..." class="w-full px-3.5 py-2.5 rounded-xl bg-[#f6f1e7] border border-[#D6C7B2] text-[#261C15] placeholder-[#8A7560] text-sm focus:outline-none" />
            </div>
            <div class="md:col-span-5 flex gap-1.5">${renderStatusPills(category, doneLabel, todoLabel, true)}</div>
          </div>
        `;
      } else {
        banner = `
          <div class="glass-panel glass-hero ligne-claire-card rounded-2xl p-5 sm:p-6 bg-[#0284c7] text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span class="inline-block px-2.5 py-0.5 rounded bg-[#eab308] text-[#18181b] border border-[#18181b] text-xs font-extrabold uppercase tracking-wider mb-1">
                LIGNE CLAIRE • ${catItems.length} BD
              </span>
              <h1 class="text-2xl sm:text-3xl font-extrabold font-comic">BD</h1>
            </div>
            ${renderUniverseQuickActions(
              'bd',
              '+ Ajouter une BD',
              'px-4 py-2.5 rounded-xl bg-[#eab308] text-[#18181b] border-2 border-[#18181b] font-extrabold text-sm hover:bg-yellow-300 transition',
              'px-3 py-2.5 rounded-xl border-2 border-[#18181b] bg-white text-[#18181b] text-xs font-extrabold hover:bg-slate-100 transition'
            )}
          </div>
        `;
        filterBar = `
          <div class="glass-panel ligne-claire-card grid grid-cols-1 md:grid-cols-12 gap-3 bg-white p-3.5 rounded-2xl">
            <div class="md:col-span-8">
              <input type="text" value="${escapeHtml(filterState.search)}" onchange="filterState.search=this.value;renderUniverseView(document.getElementById('main-container'),'bd')" placeholder="Rechercher une BD, série, auteur..." class="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border-2 border-[#18181b] text-[#18181b] text-sm font-medium focus:outline-none" />
            </div>
            <div class="md:col-span-4 flex gap-1.5">${renderStatusPills(category, doneLabel, todoLabel)}</div>
          </div>
        `;
      }

      let gridHTML = '';
      if (!filtered.length && !sagaSortedItems.length) {
        gridHTML = `<div class="text-center py-14 rounded-2xl border border-dashed opacity-75"><p class="text-sm font-semibold">Aucun élément trouvé.</p></div>`;
      } else if (category === 'films' && filterState.filmSort === 'saga_asc') {
        const ungroupedHTML = filtered.length ? `
          <section class="space-y-3">
            <div class="flex items-baseline justify-between border-b border-[#facc15]/30 pb-1">
              <h2 class="text-base sm:text-lg font-bold text-[#facc15]">
                Films hors saga <span class="text-xs font-normal text-blue-200">(${filtered.length})</span>
              </h2>
            </div>
            <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 sm:gap-5">
              ${filtered.map(renderCard).join('')}
            </div>
          </section>
        ` : '';
        gridHTML = renderFilmSagaGroups(sagaSortedItems) + ungroupedHTML;
      } else if (category === 'films' && filterState.filmSort === 'director_chrono') {
        const groups = {};
        filtered.forEach(f => {
          const d = f.creator || 'Réalisateur inconnu';
          if (!groups[d]) groups[d] = [];
          groups[d].push(f);
        });
        const directorHTML = Object.keys(groups)
          .sort(compareBySurname)
          .map(dir => {
            const sortKey = getSurnameSortKey(dir);
            const firstLetter = sortKey ? sortKey.charAt(0).toUpperCase() : '';
            return `
              <section class="space-y-3">
                <div class="flex items-baseline justify-between border-b border-[#facc15]/30 pb-1">
                  <h2 class="text-base sm:text-lg font-bold text-[#facc15]">
                    ${escapeHtml(dir)} <span class="text-xs font-normal text-blue-200">(${groups[dir].length})</span>
                  </h2>
                  <span class="text-[11px] uppercase tracking-wider text-blue-200/75">Tri : ${escapeHtml(firstLetter)}</span>
                </div>
                <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 sm:gap-5">
                  ${groups[dir].map(renderCard).join('')}
                </div>
              </section>
            `;
          }).join('');
        gridHTML = directorHTML + renderFilmSagaGroups(sagaSortedItems);
      } else {
        gridHTML = `
          <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 sm:gap-5">
            ${filtered.map(renderCard).join('')}
          </div>
        `;
      }

      const activeFilmFilters = category === 'films'
        ? [
            filterState.search.trim() ? `Recherche : ${filterState.search.trim()}` : '',
            filterState.statusFilter !== 'all'
              ? `Statut : ${{ done: doneLabel, todo: todoLabel, rewatch: 'À revoir' }[filterState.statusFilter] || filterState.statusFilter}`
              : '',
            filterState.sagaFilter !== 'all' ? `Saga : ${filterState.sagaFilter}` : '',
            filterState.filmSort !== 'director_chrono' ? 'Tri modifié' : ''
          ].filter(Boolean)
        : [];
      const filmFilterSummary = category === 'films'
        ? `
          <div id="film-filter-summary" class="flex flex-wrap items-center gap-2 text-xs" aria-live="polite">
            <span class="px-2.5 py-1 rounded-full bg-[#facc15] text-[#0b1e5b] font-extrabold">${filtered.length + sagaSortedItems.length} film(s) affiché(s)</span>
            ${activeFilmFilters.map(label => `<span class="px-2.5 py-1 rounded-full border border-[#facc15]/35 bg-[#0D2B78] text-blue-100">${escapeHtml(label)}</span>`).join('')}
          </div>
        `
        : '';
      const alphabetIndexHTML = renderAlphabetIndex([...filtered, ...sagaSortedItems], category);
      const alphabetIndexClass = alphabetIndexHTML ? ' has-alphabet-index' : '';
      container.innerHTML = `<div class="space-y-6${alphabetIndexClass}">${banner}${filterBar}${filmFilterSummary}<div class="film-results space-y-8">${gridHTML}</div>${alphabetIndexHTML}</div>`;
      setupAlphabetIndexInteractions(category);
    }

    function renderUniverseQuickActions(category, addLabel, addClass, secondaryClass) {
      return `
        <div class="flex flex-wrap items-center gap-2 self-start sm:self-auto">
          <button type="button" onclick="openFormModal('${category}')" class="${addClass}">
            ${addLabel}
          </button>
          <button type="button" onclick="openStatsForUniverse('${category}')" title="Voir les statistiques de cet univers" aria-label="Voir les statistiques de cet univers" class="${secondaryClass}">
            📊 Stats
          </button>
          <button type="button" onclick="switchToRandomForUniverse('${category}')" title="Ouvrir Hasard pour cet univers" aria-label="Ouvrir Hasard pour cet univers" class="${secondaryClass}">
            🎲 Hasard
          </button>
        </div>
      `;
    }

    function renderStatusPills(category, doneLabel, todoLabel, includeInProgress = false, collectionItems = [], includeRewatch = false) {
      const todoPill = { id: 'todo', label: todoLabel, count: collectionItems.filter(item => item.status === 'todo').length };
      const donePill = { id: 'done', label: doneLabel, count: collectionItems.filter(item => item.status === 'done').length };
      const rewatchPill = { id: 'rewatch', label: 'À revoir', count: collectionItems.filter(item => item.rewatchWanted === true).length };
      const pills = category === 'films'
        ? [
            { id: 'all', label: 'Tous', count: collectionItems.length },
            todoPill,
            donePill,
            ...(includeRewatch ? [rewatchPill] : [])
          ]
        : [
            { id: 'all', label: 'Tous', count: collectionItems.length },
            donePill,
            ...(includeInProgress ? [{ id: 'in_progress', label: 'En cours' }] : []),
            todoPill
          ];
      return pills.map(s => {
        const active = filterState.statusFilter === s.id;
        let cls = 'flex-1 py-2 px-2 rounded-xl text-xs font-semibold transition text-center ';
        if (category === 'films') {
          cls += active ? 'bg-[#facc15] text-[#0b1e5b] font-extrabold' : 'bg-[#0D2B78] text-blue-200';
        } else if (category === 'series') {
          cls += active ? 'bg-amber-600 text-white' : 'bg-[#1D1815] text-amber-200/75';
        } else if (category === 'livres') {
          cls += active ? 'bg-[#234234] text-white' : 'bg-[#f6f1e7] text-[#5C4938]';
        } else {
          cls += active ? 'bg-[#dc2626] text-white border-2 border-[#18181b] font-extrabold' : 'bg-slate-100 text-[#18181b] border border-slate-300 font-bold';
        }
        const countLabel = Number.isInteger(s.count) ? `<span class="ml-1 opacity-75">${s.count}</span>` : '';
        return `<button type="button" data-filter-label="${s.id}" onclick="setUniverseStatusFilter('${category}','${s.id}')" class="${cls}">${s.label}${countLabel}</button>`;
      }).join('');
    }

    function onFilmSearchInput(input) {
      const cursor = input.selectionStart;
      filterState.search = input.value;
      renderUniverseView(document.getElementById('main-container'), 'films');
      const searchInput = document.getElementById('film-search');
      if (searchInput) {
        searchInput.focus();
        if (typeof searchInput.setSelectionRange === 'function') {
          searchInput.setSelectionRange(cursor, cursor);
        }

      }
    }

    function setUniverseStatusFilter(category, status) {
      filterState.statusFilter = status;
      renderUniverseView(document.getElementById('main-container'), category);
      if (category === 'films') showToast('Filtre de statut appliqué.', 'success');
    }

    function clearFilmSearch() {
      filterState.search = '';
      renderUniverseView(document.getElementById('main-container'), 'films');
      const searchInput = document.getElementById('film-search');
      if (searchInput) searchInput.focus();
    }

    function toggleFilmFilters() {
      filmFiltersOpen = !filmFiltersOpen;
      const controls = document.getElementById('film-filter-controls');
      if (controls) controls.classList.toggle('hidden', !filmFiltersOpen);
      const button = document.querySelector('[aria-controls="film-filter-controls"]');
      if (button) {
        button.setAttribute('aria-expanded', String(filmFiltersOpen));
        const chevron = button.querySelector('[aria-hidden="true"]');
        if (chevron) chevron.textContent = filmFiltersOpen ? '▲' : '▼';
      }
    }

    function resetFilmFilters() {
      filterState.search = '';
      filterState.statusFilter = 'all';
      filterState.filmSort = 'director_chrono';
      filterState.sagaFilter = 'all';
      renderUniverseView(document.getElementById('main-container'), 'films');
      showToast('Filtres réinitialisés.', 'success');
    }

    function getTitleInitial(title) {
      const normalizedTitle = String(title || '')
        .trim()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toUpperCase();
      const initial = normalizedTitle.charAt(0);
      return /^[A-Z]$/.test(initial) ? initial : '';
    }

    function getCreatorInitial(creator) {
      return getTitleInitial(getSurnameSortKey(creator));
    }

    function renderAlphabetIndex(collectionItems, category) {
      const isFilms = category === 'films';
      const getInitial = isFilms
        ? item => getCreatorInitial(item.creator)
        : item => getTitleInitial(item.title);
      const availableLetters = new Set(collectionItems.map(getInitial).filter(Boolean));
      if (!availableLetters.size) return '';

      const buttons = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').map(letter => `
        <button type="button" data-letter="${letter}" aria-label="${isFilms ? 'Aller aux réalisateurs commençant par' : 'Aller aux titres commençant par'} ${letter}" onclick="jumpToAlphabetLetter('${letter}', '${category}')" ${availableLetters.has(letter) ? '' : 'disabled'}>
          ${letter}
        </button>
      `).join('');
      return `<nav id="alphabet-index" aria-label="${isFilms ? 'Index alphabétique des réalisateurs' : 'Index alphabétique des titres'}">${buttons}</nav>`;
    }

    function jumpToAlphabetLetter(letter, category) {
      const attribute = category === 'films' ? 'data-creator-initial' : 'data-title-initial';
      const target = document.querySelector(`[${attribute}="${letter}"]`);
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    function setupAlphabetIndexInteractions(category) {
      if (typeof document === 'undefined') return;
      const nav = document.getElementById('alphabet-index');
      if (!nav) return;

      let activeLetter = '';
      const jumpAtPoint = event => {
        const element = document.elementFromPoint(event.clientX, event.clientY);
        const button = element && element.closest
          ? element.closest('#alphabet-index button:not(:disabled)')
          : null;
        if (!button) return;
        const letter = button.dataset.letter;
        if (letter === activeLetter) return;
        activeLetter = letter;
        jumpToAlphabetLetter(letter, category);
      };

      nav.addEventListener('pointerdown', event => {
        if (event.pointerType === 'mouse' && event.button !== 0) return;
        event.preventDefault();
        nav.setPointerCapture(event.pointerId);
        activeLetter = '';
        jumpAtPoint(event);
      });
      nav.addEventListener('pointermove', event => {
        if (!nav.hasPointerCapture(event.pointerId)) return;
        event.preventDefault();
        jumpAtPoint(event);
      });
      const releasePointer = event => {
        if (nav.hasPointerCapture(event.pointerId)) nav.releasePointerCapture(event.pointerId);
        activeLetter = '';
      };
      nav.addEventListener('pointerup', releasePointer);
      nav.addEventListener('pointercancel', releasePointer);
    }

    function renderCard(item, clickHandler) {
      const cardStyle = CARD_STYLES[item.category];
      if (!cardStyle) throw new Error(`Catégorie de fiche inconnue : ${item.category}`);

      const cardClickHandler = typeof clickHandler === 'string'
        ? clickHandler
        : `openDetailModal('${item.id}')`;
      const titleInitial = getTitleInitial(item.title);
      const creatorInitial = getCreatorInitial(item.creator);
      const isMedia = item.category === 'films' || item.category === 'series';
      const statusText = item.status === 'done'
        ? (isMedia ? 'Vu' : 'Lu')
        : (item.status === 'in_progress' ? 'En cours' : (isMedia ? 'À voir' : 'À lire'));
      const statusClass = item.status === 'done'
        ? 'tcg-status-done'
        : (item.status === 'in_progress' ? 'tcg-status-progress' : 'tcg-status-todo');
      const accent = /^#[\da-f]{6}$/i.test(item.color || '') ? item.color : cardStyle.accent;
      const secondaryLabel = item.saga
        ? `Saga : ${item.saga}${item.sagaOrder ? ` · Volet ${item.sagaOrder}` : ''}`
        : (item.editionLabel || (item.genres || []).slice(0, 2).join(' · ') || 'Carte de collection');
      const formatLabel = item.category === 'films'
        ? (item.videoFormat === '4K' ? '4K UHD' : (item.videoFormat === 'BR' ? 'Blu-ray' : item.videoFormat))
        : '';
      const metricValue = item.metric !== undefined && item.metric !== null && item.metric !== ''
        ? item.metric
        : '—';
      const metricLabel = `${metricValue} ${cardStyle.metricUnit}`;
      const durationBadge = item.category === 'films' && Number(item.metric) > 0
        ? `<span class="tcg-stat-badge tcg-duration-badge">${escapeHtml(metricLabel)}</span>`
        : '';
      const repeatCount = Number(item.rewatches) || 0;
      const repeatLabel = isMedia
        ? `revisionnage${repeatCount > 1 ? 's' : ''} supplémentaire${repeatCount > 1 ? 's' : ''}`
        : `relecture${repeatCount > 1 ? 's' : ''} supplémentaire${repeatCount > 1 ? 's' : ''}`;
      const rewatchBadge = repeatCount > 0
        ? `<span class="tcg-rewatch" title="${repeatCount} ${repeatLabel}">↻ ${repeatCount}</span>`
        : '';
      const rewatchAction = item.category === 'films'
        ? `<button type="button" onclick="event.stopPropagation();quickRewatch('${item.id}')" title="Ajouter un revisionnage" aria-label="Ajouter un revisionnage" class="tcg-rewatch-action">+1</button>`
        : '';
      const rewatchWantedBadge = item.category === 'films' && item.rewatchWanted === true
        ? '<span class="tcg-rewatch tcg-status-rewatch">À revoir</span>'
        : '';
      const posterWash = item.poster
        ? `<div class="tcg-poster-wash" aria-hidden="true"><img src="${escapeHtml(item.poster)}" alt="" loading="lazy" decoding="async" onerror="this.style.display='none'" /></div>`
        : '';
      const steelbookClass = item.category === 'films' && item.steelbook
        ? ' tcg-card-steelbook'
        : '';

      return `
        <article onclick="${cardClickHandler}" data-title-initial="${titleInitial}" data-creator-initial="${creatorInitial}" class="collection-card tcg-card tcg-card-${item.category}${steelbookClass} cursor-pointer" style="--tcg-accent:${accent}">
          <div class="tcg-card-face">
            ${posterWash}
            <div class="tcg-card-heading">
              <span class="tcg-type-badge"><span aria-hidden="true">${cardStyle.icon}</span>${cardStyle.label}</span>
              <span class="tcg-card-year">${escapeHtml(item.year || '—')}</span>
            </div>
            <h3 class="tcg-card-title" title="${escapeHtml(item.title)}">${escapeHtml(item.title)}</h3>
            <div class="tcg-art-window">
              ${item.poster
                ? `<img src="${escapeHtml(item.poster)}" alt="${escapeHtml(item.title)}" onerror="this.style.display='none'" class="tcg-art-image" />`
                : `<div class="tcg-art-placeholder" style="--tcg-art-color:${accent}">
                     <span class="tcg-art-icon" aria-hidden="true">${cardStyle.icon}</span>
                     <span class="tcg-art-hint">Illustration à ajouter</span>
                   </div>`
              }
            </div>
            <div class="tcg-card-creator">
              <span class="tcg-card-creator-name">${escapeHtml(item.creator || 'Créateur inconnu')}</span>
              ${rewatchBadge}
            </div>
            <p class="tcg-card-detail" title="${escapeHtml(secondaryLabel)}">${escapeHtml(secondaryLabel)}</p>
            <div class="tcg-card-footer">
              ${rewatchWantedBadge}
              <span class="tcg-status-badge ${statusClass}">${statusText}</span>
              ${durationBadge}
              <span class="tcg-stat-badge">${escapeHtml(formatLabel || metricLabel)}</span>
              ${rewatchAction}
            </div>
          </div>
        </article>
      `;
    }

    function quickRewatch(id) {
      const item = items.find(i => i.id === id);
      if (!item) return;
      const today = new Date().toISOString().slice(0, 10);
      if (item.status !== 'done') {
        item.status = 'done';
      } else {
        item.rewatches = (item.rewatches || 0) + 1;
      }
      item.dates = [...(item.dates || []), today];
      saveItems();
      renderUniverseView(document.getElementById('main-container'), item.category);
      showToast(`Visionnage enregistré pour « ${item.title} ».`, 'success');
    }

    function toggleRewatchWanted(id) {
      const item = items.find(i => i.id === id);
      if (!item || item.category !== 'films') return;
      item.rewatchWanted = item.rewatchWanted !== true;
      saveItems();
      openDetailModal(id);
      if (currentTab === 'films') {
        renderUniverseView(document.getElementById('main-container'), 'films');
      }
      showToast(
        item.rewatchWanted
          ? `« ${item.title} » ajouté aux films à revoir.`
          : `« ${item.title} » retiré des films à revoir.`,
        'success'
      );
    }

    /* =========================================================================
       6. STATS : COMPTEURS + TOP 10 RÉALISATEURS + TOP 10 ACTEURS + TOP 5 GENRES ET DÉCENNIES
       ========================================================================= */
    function renderStatsView(container) {
      const catItems = items.filter(i => i.category === statsCategory);
      const isMedia = statsCategory === 'films' || statsCategory === 'series';

      const totalCount = catItems.length;
      const doneCount = catItems.filter(i => i.status === 'done').length;
      const notDoneCount = totalCount - doneCount;
      const donePercent = totalCount ? Math.round((doneCount / totalCount) * 100) : 0;
      const notDonePercent = totalCount ? 100 - donePercent : 0;
      const totalViewsCount = catItems.reduce((sum, i) => {
        const base = i.status === 'done' ? 1 : 0;
        return sum + base + (i.rewatches || 0);
      }, 0);

      const dirCounts = {};
      const actCounts = {};
      const genCounts = {};
      const decadeCounts = {};

      catItems.forEach(i => {
        if (i.creator) dirCounts[i.creator] = (dirCounts[i.creator] || 0) + 1;
        (i.actors || []).forEach(a => { if (a) actCounts[a] = (actCounts[a] || 0) + 1; });
        (i.genres || []).forEach(g => { if (g) genCounts[g] = (genCounts[g] || 0) + 1; });
        const year = Number(i.year);
        if (Number.isInteger(year) && year > 0) {
          const decade = Math.floor(year / 10) * 10;
          decadeCounts[decade] = (decadeCounts[decade] || 0) + 1;
        }
      });

      const top10Dirs = Object.entries(dirCounts).sort((a, b) => b[1] - a[1] || compareBySurname(a[0], b[0])).slice(0, 10);
      const top10Acts = Object.entries(actCounts).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], 'fr')).slice(0, 10);
      const top5Gens = Object.entries(genCounts).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], 'fr')).slice(0, 5);
      const top5Decades = Object.entries(decadeCounts)
        .sort((a, b) => b[1] - a[1] || Number(a[0]) - Number(b[0]))
        .slice(0, 5);

      // Répartition des supports : fiches individuelles hors coffrets
      const standaloneItems = catItems.filter(i => !i.isBoxset);
      const supports = statsCategory === 'films'
        ? [
            { label: '4K Ultra HD', count: standaloneItems.filter(i => i.videoFormat === '4K').length },
            { label: 'Blu-ray (BR)', count: standaloneItems.filter(i => i.videoFormat === 'BR').length },
            { label: 'DVD', count: standaloneItems.filter(i => i.videoFormat === 'DVD').length }
          ]
        : Object.entries(catItems.reduce((acc, i) => {
            const k = i.editionLabel || 'Standard';
            acc[k] = (acc[k] || 0) + 1;
            return acc;
          }, {})).map(([label, count]) => ({ label, count }));

      const maxSup = Math.max(1, ...supports.map(s => s.count));

      container.innerHTML = `
        <div class="max-w-5xl mx-auto space-y-6">
          <div class="glass-panel flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200">
            <h1 class="text-2xl font-bold text-slate-900">Statistiques</h1>
            <div class="flex flex-wrap gap-1.5 bg-slate-100 p-1 rounded-xl">
              ${UNIVERSE_TABS.map(u => `
                <button type="button" onclick="statsCategory='${u.id}';renderStatsView(document.getElementById('main-container'))" class="px-3 py-1.5 rounded-lg text-xs font-semibold transition ${statsCategory === u.id ? 'bg-slate-900 text-white' : 'text-slate-600'}">${u.icon} ${u.label}</button>
              `).join('')}
            </div>
          </div>

          <!-- Compteurs globaux -->
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
            <div class="glass-panel bg-white p-4 sm:p-5 rounded-2xl border border-slate-200">
              <p class="text-xs font-semibold text-slate-500">Total collection</p>
              <p class="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">${totalCount}</p>
            </div>
            <div class="glass-panel bg-white p-4 sm:p-5 rounded-2xl border border-slate-200">
              <p class="text-xs font-semibold text-slate-500">${isMedia ? 'Vus' : 'Lus'} · ${donePercent}%</p>
              <p class="text-2xl sm:text-3xl font-extrabold text-emerald-600 mt-1">${doneCount}</p>
            </div>
            <div class="glass-panel bg-white p-4 sm:p-5 rounded-2xl border border-slate-200">
              <p class="text-xs font-semibold text-slate-500">${isMedia ? 'Non vus' : 'Non lus'} · ${notDonePercent}%</p>
              <p class="text-2xl sm:text-3xl font-extrabold text-rose-600 mt-1">${notDoneCount}</p>
            </div>
            <div class="glass-panel bg-white p-4 sm:p-5 rounded-2xl border border-slate-200">
              <p class="text-xs font-semibold text-slate-500">${isMedia ? 'Total visionnages' : 'Total lectures'}</p>
              <p class="text-2xl sm:text-3xl font-extrabold text-blue-700 mt-1">${totalViewsCount}</p>
            </div>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
            <!-- Supports (fiches individuelles hors coffrets) -->
            <div class="glass-panel bg-white p-5 rounded-2xl border border-slate-200 space-y-3">
              <h2 class="text-sm font-bold uppercase tracking-wider text-slate-500">Supports (fiches individuelles)</h2>
              ${supports.map(s => `
                <div>
                  <div class="flex justify-between text-xs font-semibold mb-1">
                    <span>${escapeHtml(s.label)}</span><span>${s.count}</span>
                  </div>
                  <div class="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                    <div class="h-full bg-slate-900 rounded-full" style="width:${Math.round((s.count / maxSup) * 100)}%"></div>
                  </div>
                </div>
              `).join('')}
            </div>

            <!-- Top 5 Genres -->
            <div class="glass-panel bg-white p-5 rounded-2xl border border-slate-200 space-y-3">
              <h2 class="text-sm font-bold uppercase tracking-wider text-slate-500">Top 5 Genres</h2>
              ${top5Gens.length ? top5Gens.map(([g, c], idx) => `
                <div class="flex items-center justify-between text-sm py-1 border-b border-slate-100 last:border-0">
                  <span><strong>#${idx + 1}</strong> ${escapeHtml(g)}</span>
                  <span class="px-2 py-0.5 rounded-full bg-slate-100 text-xs font-bold">${c}</span>
                </div>
              `).join('') : '<p class="text-xs text-slate-400">Aucun genre renseigné.</p>'}
            </div>

            <!-- Top 5 décennies -->
            <div class="glass-panel bg-white p-5 rounded-2xl border border-slate-200 space-y-3">
              <h2 class="text-sm font-bold uppercase tracking-wider text-slate-500">Top 5 décennies</h2>
              ${top5Decades.length ? top5Decades.map(([decade, count], idx) => `
                <div class="flex items-center justify-between text-sm py-1 border-b border-slate-100 last:border-0">
                  <span><strong>#${idx + 1}</strong> Années ${decade}</span>
                  <span class="px-2 py-0.5 rounded-full bg-slate-100 text-xs font-bold">${count} ${count === 1 ? 'titre' : 'titres'}</span>
                </div>
              `).join('') : '<p class="text-xs text-slate-400">Aucune année renseignée.</p>'}
            </div>

            <!-- Top 10 Réalisateurs / Auteurs -->
            <div class="glass-panel bg-white p-5 rounded-2xl border border-slate-200 space-y-3">
              <h2 class="text-sm font-bold uppercase tracking-wider text-slate-500">Top 10 ${statsCategory === 'films' ? 'Réalisateurs' : (statsCategory === 'series' ? 'Créateurs' : 'Auteurs')}</h2>
              ${top10Dirs.length ? top10Dirs.map(([d, c], idx) => `
                <div class="flex items-center justify-between text-sm py-1 border-b border-slate-100 last:border-0">
                  <span><strong>#${idx + 1}</strong> ${escapeHtml(d)}</span>
                  <span class="px-2 py-0.5 rounded-full bg-slate-900 text-white text-xs font-bold">${c}</span>
                </div>
              `).join('') : '<p class="text-xs text-slate-400">Aucune donnée.</p>'}
            </div>

            <!-- Top 10 Acteurs -->
            <div class="glass-panel bg-white p-5 rounded-2xl border border-slate-200 space-y-3">
              <h2 class="text-sm font-bold uppercase tracking-wider text-slate-500">Top 10 Acteurs</h2>
              ${top10Acts.length ? top10Acts.map(([a, c], idx) => `
                <div class="flex items-center justify-between text-sm py-1 border-b border-slate-100 last:border-0">
                  <span><strong>#${idx + 1}</strong> ${escapeHtml(a)}</span>
                  <span class="px-2 py-0.5 rounded-full bg-slate-900 text-white text-xs font-bold">${c}</span>
                </div>
              `).join('') : '<p class="text-xs text-slate-400">Aucun acteur renseigné.</p>'}
            </div>
          </div>
        </div>
      `;
    }

    /* =========================================================================
       7. HASARD : FILTRE DE STATUT UNIQUE, TIRAGE INDÉPENDANT DES SAGAS
       ========================================================================= */
    function normalizeGenre(genre) {
      return String(genre || '')
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase()
        .replace(/[^a-z0-9\s]/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();
    }

    function getRandomPool(category = randomCategory) {
      const booster = RANDOM_BOOSTERS.find(option => option.id === randomBoosterCategory);
      if (!booster) throw new Error(`Booster inconnu : ${randomBoosterCategory}`);

      return items.filter(i => {
        if (i.category !== category) return false;
        if (randomStatusFilter === 'todo' && i.status === 'done') return false;
        if (randomStatusFilter === 'done' && i.status !== 'done') return false;
        if (booster.genres.length) {
          const matchesGenre = (i.genres || []).some(genre => {
            const normalizedGenre = normalizeGenre(genre);
            return booster.genres.some(term => ` ${normalizedGenre} `.includes(` ${term} `));
          });
          if (!matchesGenre) return false;
        }
        return true;
      });
    }

    function renderRandomView(container, category = randomCategory) {
      const booster = RANDOM_BOOSTERS.find(option => option.id === randomBoosterCategory);
      if (!booster) throw new Error(`Booster inconnu : ${randomBoosterCategory}`);
      const pool = getRandomPool(category);
      const boosterCardCount = Math.min(RANDOM_BOOSTER_SIZE, pool.length);
      const boosterCardCountLabel = `${boosterCardCount} CARTE${boosterCardCount > 1 ? 'S' : ''} À DÉCOUVRIR`;
      const universe = UNIVERSE_TABS.find(tab => tab.id === category);
      const isMedia = category === 'films' || category === 'series';
      const statusOptions = [
        { id: 'todo', label: isMedia ? 'À voir' : 'À lire' },
        { id: 'done', label: isMedia ? 'Vu' : 'Lu' },
        { id: 'all', label: 'Tous' }
      ];
      const cardCount = randomResults.length;
      const cardsBehindCount = randomRevealedCount === 0
        ? Math.max(0, cardCount - 1)
        : Math.max(0, cardCount - randomRevealedCount);
      const visibleResult = randomRevealedCount ? randomResults[randomRevealedCount - 1] : null;
      const canRevealNext = randomRevealedCount < cardCount;
      const summaryReady = randomRevealedCount === cardCount && !randomSummaryShown;

      container.innerHTML = `
        <div class="max-w-5xl mx-auto space-y-6">
          <div class="glass-panel bg-white p-6 rounded-2xl border border-slate-200 space-y-5">
            <div>
              <h1 class="text-2xl font-bold text-slate-900">Hasard · ${universe ? universe.label : category}</h1>
              <p class="mt-1 text-sm text-slate-500">Choisis un thème et découvre jusqu’à quatre fiches de cet univers.</p>
            </div>

            <div class="grid grid-cols-2 sm:grid-cols-3 gap-2" aria-label="Choisir un booster">
              ${RANDOM_BOOSTERS.map(option => `
                <button type="button" onclick="randomBoosterCategory='${option.id}';randomResults=[];randomPackOpened=false;randomRevealedCount=0;randomSummaryShown=false;renderRandomView(document.getElementById('main-container'),randomCategory)" ${randomIsSpinning ? 'disabled' : ''} aria-pressed="${randomBoosterCategory === option.id}" class="booster-choice ${randomBoosterCategory === option.id ? 'booster-choice-selected' : ''}" style="--booster-accent:${option.accent}">
                  <span aria-hidden="true">${option.icon}</span><span>${option.label}</span>
                </button>
              `).join('')}
            </div>

            <div class="space-y-1.5">
              <label class="block text-xs font-bold uppercase tracking-wider text-slate-500">À inclure</label>
              <div class="grid grid-cols-3 gap-2 bg-slate-100 p-1 rounded-xl">
                ${statusOptions.map(opt => `
                  <button type="button" onclick="randomStatusFilter='${opt.id}';randomResults=[];randomPackOpened=false;randomRevealedCount=0;randomSummaryShown=false;renderRandomView(document.getElementById('main-container'),randomCategory)" ${randomIsSpinning ? 'disabled' : ''} class="py-2 px-3 rounded-lg text-xs font-bold transition ${randomStatusFilter === opt.id ? 'bg-slate-900 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'}">${opt.label}</button>
                `).join('')}
              </div>
            </div>

          </div>

          <div id="random-box" aria-live="polite">
            ${randomIsSpinning ? `
              <div class="booster-opening">
                <div class="booster-pack booster-pack-opening" style="--booster-accent:${booster.accent}" aria-label="Ouverture du booster ${escapeHtml(booster.label)}">
                  <span class="booster-pack-brand">MYCOLLECTION · TCG</span>
                  <span class="booster-pack-icon" aria-hidden="true">${booster.icon}</span>
                  <strong class="booster-pack-title">${escapeHtml(booster.label)}</strong>
                  <span class="booster-pack-count">${boosterCardCountLabel}</span>
                  <span class="booster-pack-seal" aria-hidden="true">✦</span>
                  <span class="booster-pack-flap booster-pack-flap-left" aria-hidden="true"></span>
                  <span class="booster-pack-flap booster-pack-flap-right" aria-hidden="true"></span>
                  <span class="booster-pack-tear-line" aria-hidden="true"></span>
                </div>
                <p class="text-sm font-semibold text-slate-600">Le booster s’ouvre…</p>
              </div>
            ` : !randomPackOpened ? `
              <div class="booster-opening">
                <button type="button" class="booster-pack booster-pack-button" onclick="openRandomBooster()" aria-label="Ouvrir le booster ${escapeHtml(booster.label)} contenant ${boosterCardCount} cartes" style="--booster-accent:${booster.accent}">
                  <span class="booster-pack-brand">MYCOLLECTION · TCG</span>
                  <span class="booster-pack-icon" aria-hidden="true">${booster.icon}</span>
                  <strong class="booster-pack-title">${escapeHtml(booster.label)}</strong>
                  <span class="booster-pack-count">${boosterCardCountLabel}</span>
                  <span class="booster-pack-seal" aria-hidden="true">✦</span>
                </button>
                <p class="text-sm font-semibold text-slate-600">Clique sur le booster pour l’ouvrir</p>
              </div>
            ` : `
              <section class="space-y-4">
                <div>
                  <h2 class="text-lg font-bold text-slate-900">Booster ouvert · ${randomRevealedCount}/${randomResults.length} cartes révélées</h2>
                  <p class="mt-1 text-sm text-slate-500">${randomRevealedCount === 0 ? 'Clique sur la carte visible pour révéler la première.' : canRevealNext ? 'Clique sur la carte visible pour révéler la suivante.' : 'Toutes les cartes du booster sont révélées.'}</p>
                </div>
                ${canRevealNext || summaryReady ? `
                  <div class="booster-card-stack" aria-label="Pile de ${cardCount} cartes">
                    ${Array.from({ length: cardsBehindCount }, (_, index) => {
                      const depth = index + 1;
                      const sideOffset = depth % 2 === 0 ? -4 : 4;
                      const tilt = depth % 2 === 0 ? -2 : 2;
                      return `<div class="booster-stack-layer" aria-hidden="true" style="--stack-offset:${depth * 6}px;--stack-side:${sideOffset}px;--stack-tilt:${tilt}deg;z-index:${cardsBehindCount - index}"></div>`;
                    }).join('')}
                    ${visibleResult ? `
                      <div class="booster-stack-top-card booster-stack-flip booster-stack-flip-new">
                        <div class="booster-stack-flip-inner">
                          <div class="booster-stack-card-side booster-stack-card-back" aria-hidden="true">
                            <span class="booster-card-back-logo">✦</span>
                            <strong>MYCOLLECTION</strong>
                          </div>
                          <div class="booster-stack-card-side booster-stack-card-front">
                            ${renderCard(visibleResult, summaryReady ? 'showRandomSummary()' : 'revealNextRandomCard()')}
                          </div>
                        </div>
                      </div>
                    ` : `
                      <button type="button" class="booster-stack-top-card booster-stack-top-back" onclick="revealNextRandomCard()" aria-label="Révéler la carte 1">
                        <span class="booster-card-back-logo" aria-hidden="true">✦</span>
                        <strong>MYCOLLECTION</strong>
                        <span class="booster-card-back-hint">Cliquer pour révéler</span>
                      </button>
                    `}
                  </div>
                ` : `
                  <div class="booster-revealed-grid" aria-label="${cardCount} cartes révélées">
                    ${randomResults.map(item => renderCard(item)).join('')}
                  </div>
                `}
                ${summaryReady ? `
                  <button type="button" onclick="showRandomSummary()" class="px-4 py-2 rounded-xl bg-slate-900 text-white text-sm font-bold hover:bg-slate-800">
                    Voir le récapitulatif
                  </button>
                ` : ''}
                <button type="button" onclick="resetRandomBooster()" class="px-4 py-2 rounded-xl border border-slate-300 bg-white text-sm font-bold text-slate-700 hover:bg-slate-50">
                  Ouvrir un autre booster
                </button>
              </section>
            `}
          </div>
        </div>
      `;
    }

    function chooseRandomItems(pool, count = RANDOM_BOOSTER_SIZE) {
      const shuffled = [...pool];
      for (let index = shuffled.length - 1; index > 0; index--) {
        const swapIndex = Math.floor(Math.random() * (index + 1));
        [shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]];
      }
      return shuffled.slice(0, count);
    }

    function openRandomBooster() {
      if (randomIsSpinning) return;
      const pool = getRandomPool(randomCategory);
      if (!pool.length) {
        showToast('Aucun élément disponible pour ce booster et ce filtre.');
        return;
      }

      randomResults = chooseRandomItems(pool);
      randomRevealedCount = 0;
      randomSummaryShown = false;
      randomIsSpinning = true;
      renderRandomView(document.getElementById('main-container'));
      setTimeout(() => {
        randomIsSpinning = false;
        randomPackOpened = true;
        if (randomViewMode) renderRandomView(document.getElementById('main-container'), randomCategory);
      }, 1100);
    }

    function revealNextRandomCard() {
      if (!randomPackOpened || randomRevealedCount >= randomResults.length) return;
      randomRevealedCount += 1;
      if (randomViewMode) renderRandomView(document.getElementById('main-container'), randomCategory);
    }

    function showRandomSummary() {
      if (!randomPackOpened || randomRevealedCount !== randomResults.length) return;
      randomSummaryShown = true;
      if (randomViewMode) renderRandomView(document.getElementById('main-container'), randomCategory);
    }

    function resetRandomBooster() {
      randomResults = [];
      randomRevealedCount = 0;
      randomPackOpened = false;
      randomSummaryShown = false;
      renderRandomView(document.getElementById('main-container'), randomCategory);
    }

    /* =========================================================================
       TMDB : CLÉ API MÉMORISÉE + SUGGESTIONS EN DIRECT DÈS LA FRAPPE
       ========================================================================= */
    function syncTmdbApiKey(val) {
      const clean = (val || '').trim();
      localStorage.setItem(TMDB_KEY_STORAGE, clean);
      const modalInput = document.getElementById('tmdb-api-key');
      const formInput = document.getElementById('form-tmdb-api-key');
      if (modalInput && modalInput.value !== clean) modalInput.value = clean;
      if (formInput && formInput.value !== clean) formInput.value = clean;
      refreshTmdbKeyUI();
    }

    function saveTmdbKeyExplicit() {
      syncTmdbApiKey(document.getElementById('tmdb-api-key').value);
      showToast('Clé API TMDB enregistrée.');
      onModalTmdbInputChange();
    }

    function saveTmdbKeyFromForm() {
      syncTmdbApiKey(document.getElementById('form-tmdb-api-key').value);
      showToast('Clé API TMDB enregistrée.');
      onFormTmdbInputChange();
    }

    function clearTmdbKey() {
      localStorage.removeItem(TMDB_KEY_STORAGE);
      document.getElementById('tmdb-api-key').value = '';
      document.getElementById('form-tmdb-api-key').value = '';
      refreshTmdbKeyUI();
      showToast('Clé API TMDB effacée.');
    }

    function refreshTmdbKeyUI() {
      const key = localStorage.getItem(TMDB_KEY_STORAGE) || '';
      const hasKey = key.length >= 6;
      const modalBadge = document.getElementById('tmdb-key-status');
      const formBadge = document.getElementById('form-tmdb-key-status');

      if (modalBadge) {
        modalBadge.textContent = hasKey ? 'Clé enregistrée ✓' : 'Non enregistrée';
        modalBadge.className = hasKey
          ? 'px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800'
          : 'px-2.5 py-0.5 rounded-full text-xs font-bold bg-slate-200 text-slate-700';
      }
      if (formBadge) {
        formBadge.textContent = hasKey ? 'Clé enregistrée ✓' : 'Clé non enregistrée';
        formBadge.className = hasKey
          ? 'text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800'
          : 'text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-slate-200 text-slate-700';
      }
    }

    function openTmdbModal() {
      const key = localStorage.getItem(TMDB_KEY_STORAGE) || '';
      document.getElementById('tmdb-api-key').value = key;
      document.getElementById('tmdb-search-mode').value = 'title';
      document.getElementById('tmdb-media-type').value = currentTab === 'series' ? 'tv' : 'movie';
      document.getElementById('tmdb-search-query').value = '';
      document.getElementById('tmdb-results').innerHTML = '<p class="text-xs text-slate-500">Commencez à taper un titre pour voir les suggestions TMDB apparaître automatiquement.</p>';
      resetTmdbDirectorSearch();
      updateModalTmdbSearchControls();
      refreshTmdbKeyUI();
      const m = document.getElementById('tmdb-modal');
      m.classList.remove('hidden');
      m.classList.add('flex');
      setTimeout(() => document.getElementById('tmdb-search-query').focus(), 60);
    }

    function openTmdbDirectorFromForm() {
      openTmdbModal();
      document.getElementById('tmdb-search-mode').value = 'director';
      onModalTmdbModeChange();
    }

    function closeTmdbModal() {
      if (modalTmdbDebounce) clearTimeout(modalTmdbDebounce);
      const m = document.getElementById('tmdb-modal');
      m.classList.add('hidden');
      m.classList.remove('flex');
    }

    function resetTmdbDirectorSearch() {
      tmdbDirectorCandidates = new Map();
      tmdbDirectorFilmography = [];
      selectedTmdbDirector = null;
      selectedTmdbDirectorMovieIds = new Set();
    }

    function updateModalTmdbSearchControls() {
      const isDirectorSearch = document.getElementById('tmdb-search-mode').value === 'director';
      const searchModeSelect = document.getElementById('tmdb-search-mode');
      const mediaTypeSelect = document.getElementById('tmdb-media-type');
      const queryInput = document.getElementById('tmdb-search-query');
      searchModeSelect.disabled = tmdbDirectorImportInProgress;
      mediaTypeSelect.classList.toggle('hidden', isDirectorSearch);
      mediaTypeSelect.disabled = tmdbDirectorImportInProgress;
      queryInput.disabled = tmdbDirectorImportInProgress;
      queryInput.placeholder = isDirectorSearch
        ? 'Commencez à taper un nom de réalisateur (2 caractères minimum)...'
        : 'Commencez à taper un titre (2 caractères minimum)...';
    }

    function onModalTmdbModeChange() {
      if (tmdbDirectorImportInProgress) return;
      if (modalTmdbDebounce) clearTimeout(modalTmdbDebounce);
      resetTmdbDirectorSearch();
      updateModalTmdbSearchControls();

      const query = document.getElementById('tmdb-search-query').value.trim();
      const box = document.getElementById('tmdb-results');
      if (query.length < 2) {
        box.innerHTML = `<p class="text-xs text-slate-500">${document.getElementById('tmdb-search-mode').value === 'director' ? 'Commencez à taper un nom pour rechercher un réalisateur.' : 'Commencez à taper un titre pour voir les suggestions TMDB apparaître automatiquement.'}</p>`;
        return;
      }

      box.innerHTML = '<p class="text-xs text-slate-500">Suggestions en cours...</p>';
      modalTmdbDebounce = setTimeout(() => searchTmdbModalCatalog(false), 300);
    }

    async function fetchExternalJSON(url, serviceName, timeoutMs = 10000) {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), timeoutMs);
      try {
        const response = await fetch(url, { signal: controller.signal });
        if (!response.ok) {
          throw new Error(`${serviceName} a répondu avec une erreur HTTP ${response.status}.`);
        }
        try {
          return await response.json();
        } catch {
          throw new Error(`${serviceName} a renvoyé une réponse illisible.`);
        }
      } catch (error) {
        if (error.name === 'AbortError') {
          throw new Error(`${serviceName} ne répond pas (délai dépassé).`);
        }
        if (error instanceof TypeError) {
          throw new Error(`Impossible de joindre ${serviceName}. Vérifiez votre connexion.`);
        }
        throw error;
      } finally {
        clearTimeout(timeoutId);
      }
    }

    async function fetchTmdbSearch(mediaType, query, year = '') {
      const apiKey = (localStorage.getItem(TMDB_KEY_STORAGE) || '').trim();
      if (!apiKey) throw new Error('Veuillez saisir votre clé API TMDB pour afficher les suggestions.');
      let url = `https://api.themoviedb.org/3/search/${mediaType}?api_key=${encodeURIComponent(apiKey)}&language=fr-FR&query=${encodeURIComponent(query)}`;
      if (year) {
        const param = mediaType === 'movie' ? 'year' : 'first_air_date_year';
        url += `&${param}=${encodeURIComponent(year)}`;
      }
      const data = await fetchExternalJSON(url, 'TMDB');
      if (!data || !Array.isArray(data.results)) {
        throw new Error('TMDB a renvoyé une réponse inattendue.');
      }
      return data.results;
    }

    function renderSuggestionCardHTML(entry, mediaType, fromModal) {
      const title = entry.title || entry.name || 'Sans titre';
      const y = (entry.release_date || entry.first_air_date || '').slice(0, 4) || '—';
      const poster = entry.poster_path ? `https://image.tmdb.org/t/p/w185${entry.poster_path}` : '';
      const typeLabel = mediaType === 'tv' ? 'Série' : 'Film';

      return `
        <button type="button" onclick="importTmdbIntoForm(${entry.id}, '${mediaType}', ${fromModal})" class="w-full text-left p-2.5 rounded-xl border border-slate-200 hover:border-blue-500 hover:bg-blue-50/70 transition flex items-center gap-3 bg-white">
          ${poster
            ? `<img src="${escapeHtml(poster)}" alt="${escapeHtml(title)}" class="w-10 h-14 object-cover rounded-lg shrink-0 bg-slate-100" />`
            : `<div class="w-10 h-14 rounded-lg bg-slate-200 flex items-center justify-center text-[10px] font-bold text-slate-500 shrink-0">${y}</div>`
          }
          <div class="min-w-0 flex-1">
            <div class="flex items-center justify-between gap-2">
              <p class="text-xs sm:text-sm font-bold text-slate-900 truncate">${escapeHtml(title)}</p>
              <span class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 shrink-0">${typeLabel} • ${y}</span>
            </div>
            <p class="text-[11px] text-slate-500 line-clamp-1 mt-0.5">${escapeHtml(entry.overview || 'Aucun synopsis disponible.')}</p>
          </div>
        </button>
      `;
    }

    function onModalTmdbInputChange() {
      if (tmdbDirectorImportInProgress) return;
      if (modalTmdbDebounce) clearTimeout(modalTmdbDebounce);
      const q = document.getElementById('tmdb-search-query').value.trim();
      const isDirectorSearch = document.getElementById('tmdb-search-mode').value === 'director';
      const box = document.getElementById('tmdb-results');
      if (isDirectorSearch) resetTmdbDirectorSearch();
      if (q.length < 2) {
        box.innerHTML = `<p class="text-xs text-slate-500">${isDirectorSearch ? 'Tapez au moins 2 caractères pour rechercher un réalisateur.' : 'Tapez au moins 2 caractères pour afficher les suggestions.'}</p>`;
        return;
      }
      box.innerHTML = '<p class="text-xs text-slate-500">Suggestions en cours...</p>';
      modalTmdbDebounce = setTimeout(() => searchTmdbModalCatalog(false), 300);
    }

    function renderTmdbDirectorSuggestionHTML(entry) {
      const department = entry.known_for_department || 'Réalisateur';
      const name = entry.name || 'Sans nom';
      const profile = entry.profile_path
        ? `https://image.tmdb.org/t/p/w185${entry.profile_path}`
        : '';
      return `
        <button type="button" onclick="loadTmdbDirectorFilmography(${entry.id})" class="w-full text-left p-2.5 rounded-xl border border-slate-200 hover:border-blue-500 hover:bg-blue-50/70 transition flex items-center gap-3 bg-white">
          ${profile
            ? `<img src="${escapeHtml(profile)}" alt="" class="w-10 h-14 object-cover rounded-lg shrink-0 bg-slate-100" />`
            : '<span aria-hidden="true" class="w-10 h-14 rounded-lg bg-slate-200 flex items-center justify-center text-lg shrink-0">🎬</span>'
          }
          <span class="min-w-0 flex-1">
            <span class="block text-sm font-bold text-slate-900">${escapeHtml(name)}</span>
            <span class="block text-[11px] text-slate-500">${escapeHtml(department)}</span>
          </span>
          <span aria-hidden="true" class="text-slate-400">›</span>
        </button>
      `;
    }

    async function searchTmdbModalCatalog(immediate = false) {
      if (immediate && modalTmdbDebounce) clearTimeout(modalTmdbDebounce);
      const searchMode = document.getElementById('tmdb-search-mode').value;
      const mediaType = document.getElementById('tmdb-media-type').value;
      const query = document.getElementById('tmdb-search-query').value.trim();
      const box = document.getElementById('tmdb-results');
      if (!query) {
        box.innerHTML = `<p class="text-xs text-slate-500">${searchMode === 'director' ? 'Entrez un nom pour rechercher un réalisateur sur TMDB.' : 'Entrez un titre pour rechercher sur TMDB.'}</p>`;
        return;
      }
      try {
        const list = (await fetchTmdbSearch(searchMode === 'director' ? 'person' : mediaType, query)).slice(0, 8);
        if (query !== document.getElementById('tmdb-search-query').value.trim()
          || searchMode !== document.getElementById('tmdb-search-mode').value
          || mediaType !== document.getElementById('tmdb-media-type').value) return;
        if (!list.length) {
          box.innerHTML = '<p class="text-xs text-slate-500">Aucune suggestion trouvée.</p>';
          return;
        }
        if (searchMode === 'director') {
          tmdbDirectorCandidates = new Map(list
            .filter(entry => entry && Number.isInteger(entry.id) && entry.id > 0 && typeof entry.name === 'string')
            .map(entry => [entry.id, entry]));
          if (!tmdbDirectorCandidates.size) {
            box.innerHTML = '<p class="text-xs text-slate-500">Aucun réalisateur trouvé.</p>';
            return;
          }
          box.innerHTML = [...tmdbDirectorCandidates.values()].map(renderTmdbDirectorSuggestionHTML).join('');
        } else {
          box.innerHTML = list.map(entry => renderSuggestionCardHTML(entry, mediaType, true)).join('');
        }
      } catch (err) {
        if (query !== document.getElementById('tmdb-search-query').value.trim()
          || searchMode !== document.getElementById('tmdb-search-mode').value
          || mediaType !== document.getElementById('tmdb-media-type').value) return;
        box.innerHTML = `<p class="text-xs text-rose-600 font-semibold">${escapeHtml(err.message)}</p>`;
      }
    }

    function normalizeTmdbFilmTitle(title) {
      return String(title || '')
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase()
        .replace(/[^\p{L}\p{N}]/gu, '');
    }

    function isTmdbFilmAlreadyCollected(movie, collection = items) {
      const movieId = Number(movie.id);
      const year = Number((movie.release_date || '').slice(0, 4)) || Number(movie.year);
      const titles = [movie.title, movie.original_title]
        .map(normalizeTmdbFilmTitle)
        .filter(Boolean);

      return collection.some(item => {
        if (item.category !== 'films') return false;
        if (Number(item.tmdbId) === movieId || item.id === `tmdb-${movieId}`) return true;
        if (!year || Number(item.year) !== year) return false;
        return titles.includes(normalizeTmdbFilmTitle(item.title));
      });
    }

    function renderTmdbDirectorFilmography() {
      const box = document.getElementById('tmdb-results');
      if (!selectedTmdbDirector) return;
      if (!tmdbDirectorFilmography.length) {
        box.innerHTML = `
          <button type="button" onclick="searchTmdbModalCatalog(true)" class="text-xs font-bold text-blue-700 hover:underline">← Retour aux réalisateurs</button>
          <p class="text-sm text-slate-600">Aucun film réalisé trouvé pour ${escapeHtml(selectedTmdbDirector.name)}.</p>
        `;
        return;
      }

      const movieRows = tmdbDirectorFilmography.map(movie => {
        const alreadyCollected = isTmdbFilmAlreadyCollected(movie);
        const title = movie.title || movie.original_title || 'Sans titre';
        const year = (movie.release_date || '').slice(0, 4) || 'Année inconnue';
        const poster = movie.poster_path ? `https://image.tmdb.org/t/p/w185${movie.poster_path}` : '';
        const checked = selectedTmdbDirectorMovieIds.has(movie.id);
        return `
          <label class="flex items-center gap-3 p-2.5 rounded-xl border ${alreadyCollected ? 'border-emerald-200 bg-emerald-50/60' : 'border-slate-200 bg-white hover:bg-blue-50/70'}">
            <input type="checkbox" value="${movie.id}" ${checked ? 'checked' : ''} ${alreadyCollected || tmdbDirectorImportInProgress ? 'disabled' : ''} onchange="toggleTmdbDirectorMovie(${movie.id}, this.checked)" class="h-4 w-4 shrink-0 rounded border-slate-300 text-blue-600 focus:ring-blue-500" />
            ${poster
              ? `<img src="${escapeHtml(poster)}" alt="" class="w-10 h-14 object-cover rounded-lg shrink-0 bg-slate-100" />`
              : '<span aria-hidden="true" class="w-10 h-14 rounded-lg bg-slate-200 flex items-center justify-center text-lg shrink-0">🎬</span>'
            }
            <span class="min-w-0 flex-1">
              <span class="block text-xs sm:text-sm font-bold text-slate-900">${escapeHtml(title)}</span>
              <span class="block text-[11px] text-slate-500">${escapeHtml(year)}</span>
            </span>
            ${alreadyCollected ? '<span class="text-[10px] font-bold text-emerald-700">Déjà dans la collection</span>' : ''}
          </label>
        `;
      }).join('');

      box.innerHTML = `
        <button type="button" onclick="searchTmdbModalCatalog(true)" ${tmdbDirectorImportInProgress ? 'disabled' : ''} class="text-xs font-bold text-blue-700 hover:underline disabled:opacity-50">← Retour aux réalisateurs</button>
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <p class="text-sm font-bold text-slate-800">${escapeHtml(selectedTmdbDirector.name)} · ${tmdbDirectorFilmography.length} films réalisés</p>
          <p id="tmdb-selected-count" class="text-xs font-semibold text-slate-500" aria-live="polite"></p>
        </div>
        <p id="tmdb-batch-feedback" class="text-xs font-semibold text-blue-800" role="status"></p>
        <div class="max-h-80 overflow-y-auto space-y-1.5 pr-0.5">${movieRows}</div>
        <button type="button" id="tmdb-add-selected" onclick="addSelectedTmdbDirectorMovies()" disabled class="w-full px-4 py-2.5 rounded-xl bg-blue-600 text-white text-sm font-bold disabled:cursor-not-allowed disabled:opacity-50 hover:bg-blue-700">
          Ajouter la sélection
        </button>
      `;
      updateTmdbSelectedMovieCount();
    }

    function updateTmdbSelectedMovieCount() {
      const count = selectedTmdbDirectorMovieIds.size;
      const countLabel = document.getElementById('tmdb-selected-count');
      const addButton = document.getElementById('tmdb-add-selected');
      if (countLabel) countLabel.textContent = `${count} film${count === 1 ? '' : 's'} sélectionné${count === 1 ? '' : 's'}`;
      if (addButton) {
        addButton.disabled = count === 0 || tmdbDirectorImportInProgress;
        addButton.textContent = tmdbDirectorImportInProgress
          ? 'Ajout en cours…'
          : `Ajouter ${count ? `les ${count} films sélectionnés` : 'la sélection'}`;
      }
    }

    function toggleTmdbDirectorMovie(movieId, isSelected) {
      if (tmdbDirectorImportInProgress) return;
      if (!tmdbDirectorFilmography.some(movie => movie.id === movieId)
        || isTmdbFilmAlreadyCollected(tmdbDirectorFilmography.find(movie => movie.id === movieId))) return;
      if (isSelected) selectedTmdbDirectorMovieIds.add(movieId);
      else selectedTmdbDirectorMovieIds.delete(movieId);
      updateTmdbSelectedMovieCount();
    }

    async function loadTmdbDirectorFilmography(personId) {
      const person = tmdbDirectorCandidates.get(personId);
      const box = document.getElementById('tmdb-results');
      if (!person || document.getElementById('tmdb-search-mode').value !== 'director') {
        box.innerHTML = '<p class="text-xs text-rose-600 font-semibold">Cette suggestion de réalisateur n’est plus disponible. Relancez la recherche.</p>';
        return;
      }

      selectedTmdbDirector = person;
      tmdbDirectorFilmography = [];
      selectedTmdbDirectorMovieIds = new Set();
      box.innerHTML = `<p class="text-xs text-slate-500">Chargement des films réalisés par ${escapeHtml(person.name)}…</p>`;

      const apiKey = (localStorage.getItem(TMDB_KEY_STORAGE) || '').trim();
      if (!apiKey) {
        box.innerHTML = `
          <button type="button" onclick="searchTmdbModalCatalog(true)" class="text-xs font-bold text-blue-700 hover:underline">← Retour aux réalisateurs</button>
          <p class="text-xs text-rose-600 font-semibold">Veuillez enregistrer votre clé API TMDB pour charger la filmographie.</p>
          <button type="button" onclick="loadTmdbDirectorFilmography(${personId})" class="text-xs font-bold text-blue-700 hover:underline">Réessayer</button>
        `;
        return;
      }

      try {
        const credits = await fetchExternalJSON(
          `https://api.themoviedb.org/3/person/${personId}/movie_credits?api_key=${encodeURIComponent(apiKey)}&language=fr-FR`,
          'TMDB'
        );
        if (selectedTmdbDirector !== person) return;
        if (!credits || !Array.isArray(credits.crew)) {
          throw new Error('TMDB a renvoyé une filmographie inattendue.');
        }

        const uniqueMovies = new Map();
        credits.crew
          .filter(movie => movie.job === 'Director' && Number.isInteger(movie.id) && movie.id > 0)
          .forEach(movie => {
            if (!uniqueMovies.has(movie.id)) uniqueMovies.set(movie.id, movie);
          });
        tmdbDirectorFilmography = [...uniqueMovies.values()].sort((movieA, movieB) =>
          (movieB.release_date || '').localeCompare(movieA.release_date || '')
          || (movieA.title || '').localeCompare(movieB.title || '', 'fr')
        );
        renderTmdbDirectorFilmography();
      } catch (error) {
        if (selectedTmdbDirector !== person) return;
        box.innerHTML = `
          <button type="button" onclick="searchTmdbModalCatalog(true)" class="text-xs font-bold text-blue-700 hover:underline">← Retour aux réalisateurs</button>
          <p class="text-xs text-rose-600 font-semibold">${escapeHtml(error.message)}</p>
          <button type="button" onclick="loadTmdbDirectorFilmography(${personId})" class="text-xs font-bold text-blue-700 hover:underline">Réessayer</button>
        `;
      }
    }

    function createTmdbDirectorFilm(detail, directorName) {
      if (!detail || typeof detail !== 'object' || !Number.isInteger(detail.id) || !detail.id) {
        throw new Error('TMDB a renvoyé une fiche de film invalide.');
      }
      const title = detail.title || detail.original_title;
      if (typeof title !== 'string' || !title.trim()) {
        throw new Error('TMDB a renvoyé un film sans titre.');
      }

      const crew = (detail.credits && Array.isArray(detail.credits.crew)) ? detail.credits.crew : [];
      const directors = [...new Set(crew.filter(member => member.job === 'Director' && member.name).map(member => member.name))];
      if (!directors.some(name => name.toLowerCase() === directorName.toLowerCase())) directors.push(directorName);
      const countries = (detail.production_countries || []).map(country => country.name).filter(Boolean);

      return {
        id: `tmdb-${detail.id}`,
        tmdbId: detail.id,
        category: 'films',
        title: title.trim(),
        year: parseInt((detail.release_date || '').slice(0, 4), 10) || 2024,
        creator: directors.join(', '),
        actors: (((detail.credits && detail.credits.cast) || []).slice(0, 5)).map(actor => actor.name).filter(Boolean),
        genres: (detail.genres || []).map(genre => genre.name).filter(Boolean),
        metric: detail.runtime || 120,
        saga: '',
        sagaOrder: null,
        groupBySaga: false,
        nationality: countries.join(' / '),
        barcode: '',
        synopsis: detail.overview || '',
        videoFormat: 'BR',
        steelbook: false,
        isBoxset: false,
        boxsetName: '',
        editionLabel: '',
        status: 'todo',
        rewatches: 0,
        dates: [],
        color: '#0b1e5b',
        poster: detail.poster_path ? `https://image.tmdb.org/t/p/w500${detail.poster_path}` : ''
      };
    }

    async function addSelectedTmdbDirectorMovies() {
      if (tmdbDirectorImportInProgress || !selectedTmdbDirector) return;
      const directorName = selectedTmdbDirector.name;
      const selectedMovies = tmdbDirectorFilmography
        .filter(movie => selectedTmdbDirectorMovieIds.has(movie.id));
      if (!selectedMovies.length) return;

      const apiKey = (localStorage.getItem(TMDB_KEY_STORAGE) || '').trim();
      if (!apiKey) {
        showToast('Veuillez enregistrer votre clé API TMDB.');
        return;
      }

      tmdbDirectorImportInProgress = true;
      updateModalTmdbSearchControls();
      renderTmdbDirectorFilmography();
      const outcomes = [];
      for (let index = 0; index < selectedMovies.length; index += 4) {
        const batch = selectedMovies.slice(index, index + 4);
        outcomes.push(...await Promise.allSettled(batch.map(async movie => {
          if (isTmdbFilmAlreadyCollected(movie)) return { movie, duplicate: true };
          const detail = await fetchExternalJSON(
            `https://api.themoviedb.org/3/movie/${movie.id}?api_key=${encodeURIComponent(apiKey)}&language=fr-FR&append_to_response=credits`,
            'TMDB'
          );
          return { movie, entry: createTmdbDirectorFilm(detail, directorName) };
        })));
      }

      const added = [];
      const failedMovieIds = new Set();
      let duplicates = 0;
      const failures = [];
      outcomes.forEach((outcome, index) => {
        const movie = selectedMovies[index];
        if (outcome.status === 'rejected') {
          failedMovieIds.add(movie.id);
          failures.push(outcome.reason && outcome.reason.message ? outcome.reason.message : String(outcome.reason || 'Erreur inconnue'));
          return;
        }
        if (outcome.value.duplicate || isTmdbFilmAlreadyCollected(outcome.value.entry, [...items, ...added])) {
          duplicates += 1;
          return;
        }
        added.push(outcome.value.entry);
      });

      if (added.length) {
        const previousItems = items;
        items = [...added, ...items];
        if (!saveItems()) {
          items = previousItems;
          added.length = 0;
          failures.push('La collection n’a pas pu être sauvegardée.');
          selectedMovies
            .filter(movie => !isTmdbFilmAlreadyCollected(movie))
            .forEach(movie => failedMovieIds.add(movie.id));
        } else {
          switchTab('films');
          closeFormModal();
        }
      }

      tmdbDirectorImportInProgress = false;
      updateModalTmdbSearchControls();
      selectedTmdbDirectorMovieIds = failedMovieIds;
      renderTmdbDirectorFilmography();
      const feedback = document.getElementById('tmdb-batch-feedback');
      const summary = `${added.length} film${added.length === 1 ? '' : 's'} ajouté${added.length === 1 ? '' : 's'}, ${duplicates} déjà présent${duplicates === 1 ? '' : 's'}${failures.length ? `, ${failures.length} erreur${failures.length === 1 ? '' : 's'} : ${failures[0]}` : ''}.`;
      if (feedback) {
        feedback.textContent = summary;
        feedback.className = failures.length ? 'text-xs font-semibold text-rose-700' : 'text-xs font-semibold text-emerald-700';
      }
      showToast(summary);
    }

    function onFormTmdbInputChange() {
      if (formTmdbDebounce) clearTimeout(formTmdbDebounce);
      const q = document.getElementById('form-tmdb-query').value.trim();
      const wrap = document.getElementById('form-tmdb-suggestions-wrap');
      const listEl = document.getElementById('form-tmdb-suggestions');
      const feedback = document.getElementById('form-tmdb-feedback');

      if (q.length < 2) {
        wrap.classList.add('hidden');
        listEl.innerHTML = '';
        feedback.textContent = '';
        return;
      }

      wrap.classList.remove('hidden');
      feedback.textContent = 'Recherche de suggestions...';
      formTmdbDebounce = setTimeout(() => runFormTmdbSearch(false), 300);
    }

    async function runFormTmdbSearch(immediate = false) {
      if (immediate && formTmdbDebounce) clearTimeout(formTmdbDebounce);
      const cat = document.getElementById('field-category').value;
      const mediaType = cat === 'series' ? 'tv' : 'movie';
      const query = document.getElementById('form-tmdb-query').value.trim();
      const year = document.getElementById('form-tmdb-year').value.trim();
      const wrap = document.getElementById('form-tmdb-suggestions-wrap');
      const listEl = document.getElementById('form-tmdb-suggestions');
      const feedback = document.getElementById('form-tmdb-feedback');

      if (!query || query.length < 2) return;
      wrap.classList.remove('hidden');

      try {
        const list = (await fetchTmdbSearch(mediaType, query, year)).slice(0, 7);
        if (query !== document.getElementById('form-tmdb-query').value.trim()
          || year !== document.getElementById('form-tmdb-year').value.trim()
          || mediaType !== (document.getElementById('field-category').value === 'series' ? 'tv' : 'movie')) return;
        if (!list.length) {
          feedback.textContent = 'Aucune suggestion trouvée sur TMDB.';
          listEl.innerHTML = '';
          return;
        }
        feedback.textContent = 'Cliquez sur une suggestion pour remplir la fiche :';
        listEl.innerHTML = list.map(entry => renderSuggestionCardHTML(entry, mediaType, false)).join('');
      } catch (err) {
        if (query !== document.getElementById('form-tmdb-query').value.trim()
          || year !== document.getElementById('form-tmdb-year').value.trim()
          || mediaType !== (document.getElementById('field-category').value === 'series' ? 'tv' : 'movie')) return;
        feedback.textContent = err.message;
        listEl.innerHTML = '';
      }
    }

    async function importTmdbIntoForm(tmdbId, mediaType, fromModal) {
      const apiKey = (localStorage.getItem(TMDB_KEY_STORAGE) || '').trim();
      if (!apiKey) return;

      try {
        const d = await fetchExternalJSON(
          `https://api.themoviedb.org/3/${mediaType}/${tmdbId}?api_key=${encodeURIComponent(apiKey)}&language=fr-FR&append_to_response=credits`,
          'TMDB'
        );
        if (!d || typeof d !== 'object') throw new Error('TMDB a renvoyé une réponse inattendue.');

        const targetCat = mediaType === 'tv' ? 'series' : 'films';
        if (fromModal) {
          closeTmdbModal();
          openFormModal(targetCat);
        }

        const title = d.title || d.name || '';
        const yearStr = (d.release_date || d.first_air_date || '').slice(0, 4);
        const year = yearStr ? parseInt(yearStr, 10) : 2024;
        const crew = (d.credits && d.credits.crew) || [];
        const director = (crew.find(c => c.job === 'Director') || crew[0] || {}).name || ((d.created_by && d.created_by[0]) ? d.created_by[0].name : '');
        const actors = (((d.credits && d.credits.cast) || []).slice(0, 5)).map(a => a.name);
        const genres = (d.genres || []).map(g => g.name);
        const countries = (d.production_countries || []).map(c => c.name);
        const nationality = countries.length ? countries.join(' / ') : ((d.origin_country || []).join(' / '));
        const synopsis = d.overview || '';
        const poster = d.poster_path ? `https://image.tmdb.org/t/p/w500${d.poster_path}` : '';
        const metric = mediaType === 'movie' ? (d.runtime || 120) : (d.number_of_episodes || 10);

        document.getElementById('field-title').value = title;
        document.getElementById('field-year').value = year;
        document.getElementById('field-creator').value = director;
        document.getElementById('field-actors').value = actors.join(', ');
        document.getElementById('field-genres').value = genres.join(', ');
        document.getElementById('field-nationality').value = nationality;
        document.getElementById('field-synopsis').value = synopsis;
        document.getElementById('field-poster').value = poster;
        document.getElementById('field-metric').value = metric;

        const fb = document.getElementById('form-tmdb-feedback');
        if (fb) fb.textContent = `Fiche préremplie depuis TMDB : ${title}`;
        showToast(`« ${title} » prérempli depuis TMDB.`);
      } catch (error) {
        showToast(error.message);
      }
    }

    /* =========================================================================
       FORMULAIRE CRUD + JOURNAL DE DATES
       ========================================================================= */
    function populateDatalists() {
      const sagas = [...new Set(items.map(i => i.saga).filter(Boolean))].sort((a, b) => a.localeCompare(b, 'fr'));
      document.getElementById('saga-datalist').innerHTML = sagas.map(s => `<option value="${escapeHtml(s)}"></option>`).join('');

    }

    function setFormCategory(cat) {
      document.getElementById('field-category').value = cat;
      document.querySelectorAll('.cat-btn').forEach(btn => {
        btn.className = btn.dataset.cat === cat
          ? 'cat-btn min-h-[44px] py-2 px-2 rounded-xl border-2 border-slate-900 bg-slate-900 text-white text-xs font-bold transition'
          : 'cat-btn min-h-[44px] py-2 px-2 rounded-xl border border-slate-200 bg-slate-50 text-slate-700 text-xs font-bold hover:bg-slate-100 transition';
      });

      const isMedia = cat === 'films' || cat === 'series';
      document.getElementById('form-tmdb-section').classList.toggle('hidden', !isMedia);
      document.getElementById('wrap-actors').classList.toggle('hidden', !isMedia);
      document.getElementById('wrap-group-by-saga').classList.toggle('hidden', cat !== 'films');
      document.getElementById('film-editions-block').classList.toggle('hidden', cat !== 'films');
      document.getElementById('other-edition-block').classList.toggle('hidden', cat === 'films');

      document.getElementById('label-creator').textContent =
        cat === 'films' ? 'Réalisateur *' : cat === 'series' ? 'Créateur *' : cat === 'livres' ? 'Auteur *' : 'Auteur / Scénariste *';
      document.getElementById('label-metric').textContent =
        cat === 'films' ? 'Durée (min)' : cat === 'series' ? 'Épisodes' : 'Pages';
      document.getElementById('label-rewatches').textContent =
        isMedia ? 'Nombre de revisionnages' : 'Nombre de relectures';
      document.getElementById('label-dates').textContent =
        isMedia ? 'Dates de visionnage' : 'Dates de lecture';

      if (isMedia && document.getElementById('form-tmdb-query').value.trim().length >= 2) {
        onFormTmdbInputChange();
      }
    }

    function syncStatusAndRewatches() {
      const status = document.getElementById('field-status').value;
      const rwEl = document.getElementById('field-rewatches');
      if (status !== 'done') rwEl.value = 0;
    }

    function renderFormDates() {
      const list = document.getElementById('form-dates-list');
      if (!formDatesTemp.length) {
        list.innerHTML = '<span class="text-xs text-slate-400">Aucune date enregistrée.</span>';
        return;
      }
      list.innerHTML = formDatesTemp.map((d, idx) => `
        <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white border border-slate-300 text-xs font-semibold text-slate-700">
          <span>${escapeHtml(d)}</span>
          <button type="button" onclick="removeFormDate(${idx})" class="text-rose-600 hover:text-rose-800 font-bold">✕</button>
        </span>
      `).join('');
    }

    function addFormDate() {
      const input = document.getElementById('field-new-date');
      const val = input.value;
      if (!val) return;
      formDatesTemp.push(val);
      formDatesTemp.sort();
      input.value = '';
      document.getElementById('field-status').value = 'done';
      if (formDatesTemp.length > 1) {
        document.getElementById('field-rewatches').value = formDatesTemp.length - 1;
      }
      renderFormDates();
    }

    function removeFormDate(idx) {
      formDatesTemp.splice(idx, 1);
      if (formDatesTemp.length >= 1) {
        document.getElementById('field-rewatches').value = Math.max(0, formDatesTemp.length - 1);
      }
      renderFormDates();
    }

    function openFormModal(defaultCat = null, editItem = null) {
      populateDatalists();
      const form = document.getElementById('item-form');
      form.reset();
      document.getElementById('form-tmdb-section').open = false;
      document.getElementById('form-details').open = false;
      document.getElementById('form-tmdb-suggestions-wrap').classList.add('hidden');
      document.getElementById('form-tmdb-suggestions').innerHTML = '';
      document.getElementById('form-tmdb-api-key').value = localStorage.getItem(TMDB_KEY_STORAGE) || '';
      document.getElementById('field-new-date').value = new Date().toISOString().slice(0, 10);
      refreshTmdbKeyUI();

      const cat = editItem ? editItem.category : (defaultCat || (['films', 'series', 'bd', 'livres'].includes(currentTab) ? currentTab : 'films'));
      setFormCategory(cat);

      if (editItem) {
        document.getElementById('form-modal-title').textContent = `Modifier « ${editItem.title} »`;
        document.getElementById('field-id').value = editItem.id;
        document.getElementById('field-title').value = editItem.title;
        document.getElementById('field-year').value = editItem.year || 2024;
        document.getElementById('field-creator').value = editItem.creator || '';
        document.getElementById('field-actors').value = (editItem.actors || []).join(', ');
        document.getElementById('field-genres').value = (editItem.genres || []).join(', ');
        document.getElementById('field-metric').value = editItem.metric || 120;
        document.getElementById('field-saga').value = editItem.saga || '';
        document.getElementById('field-sagaOrder').value = editItem.sagaOrder || '';
        document.getElementById('field-group-by-saga').checked =
          editItem.category === 'films' && editItem.groupBySaga === true;
        document.getElementById('field-nationality').value = editItem.nationality || '';
        document.getElementById('field-barcode').value = editItem.barcode || '';
        document.getElementById('field-synopsis').value = editItem.synopsis || '';
        document.getElementById('field-videoFormat').value = editItem.videoFormat || 'BR';
        document.getElementById('field-steelbook').checked = !!editItem.steelbook;
        document.getElementById('field-editionLabel').value = editItem.editionLabel || '';
        document.getElementById('field-status').value = editItem.status || 'done';
        document.getElementById('field-rewatches').value = editItem.rewatches || 0;
        document.getElementById('field-color').value = editItem.color || '#0b1e5b';
        document.getElementById('field-poster').value = editItem.poster || '';
        formDatesTemp = [...(editItem.dates || [])];
      } else {
        document.getElementById('form-modal-title').textContent = 'Ajouter à la collection';
        document.getElementById('field-id').value = '';
        document.getElementById('field-videoFormat').value = 'BR';
        document.getElementById('field-status').value = 'todo';
        document.getElementById('field-rewatches').value = 0;
        formDatesTemp = [];
      }

      renderFormDates();
      const m = document.getElementById('form-modal');
      form.scrollTop = 0;
      m.scrollTop = 0;
      m.classList.remove('hidden');
      m.classList.add('flex');
    }

    function closeFormModal() {
      if (formTmdbDebounce) clearTimeout(formTmdbDebounce);
      const m = document.getElementById('form-modal');
      m.classList.add('hidden');
      m.classList.remove('flex');
    }

    function handleFormSubmit(e) {
      e.preventDefault();
      const id = document.getElementById('field-id').value;
      const scrollPosition = window.scrollY;
      const category = document.getElementById('field-category').value;
      const status = document.getElementById('field-status').value;
      const saga = document.getElementById('field-saga').value.trim();
      const groupBySaga = category === 'films' && document.getElementById('field-group-by-saga').checked;

      if (groupBySaga && !saga) {
        showToast('Indique le nom de la saga pour ranger ce film en fin de liste.');
        document.getElementById('field-saga').focus();
        return;
      }

      const entry = {
        id: id || ('item-' + Date.now()),
        category,
        title: document.getElementById('field-title').value.trim(),
        year: parseInt(document.getElementById('field-year').value, 10) || 2024,
        creator: document.getElementById('field-creator').value.trim(),
        actors: document.getElementById('field-actors').value.split(',').map(s => s.trim()).filter(Boolean),
        genres: document.getElementById('field-genres').value.split(',').map(s => s.trim()).filter(Boolean),
        metric: parseInt(document.getElementById('field-metric').value, 10) || 0,
        saga,
        sagaOrder: parseInt(document.getElementById('field-sagaOrder').value, 10) || null,
        groupBySaga,
        nationality: document.getElementById('field-nationality').value.trim(),
        barcode: document.getElementById('field-barcode').value.trim(),
        synopsis: document.getElementById('field-synopsis').value.trim(),
        videoFormat: category === 'films' ? document.getElementById('field-videoFormat').value : 'BR',
        steelbook: category === 'films' ? document.getElementById('field-steelbook').checked : false,
        isBoxset: category === 'films' && id ? !!items.find(i => i.id === id)?.isBoxset : false,
        boxsetName: category === 'films' && id ? (items.find(i => i.id === id)?.boxsetName || '') : '',
        editionLabel: category !== 'films' ? document.getElementById('field-editionLabel').value.trim() : '',
        status,
        rewatches: status === 'done' ? (parseInt(document.getElementById('field-rewatches').value, 10) || 0) : 0,
        rewatchWanted: category === 'films' && id ? !!items.find(i => i.id === id)?.rewatchWanted : false,
        dates: [...formDatesTemp],
        color: document.getElementById('field-color').value || '#0b1e5b',
        poster: document.getElementById('field-poster').value.trim()
      };

      if (id) {
        const idx = items.findIndex(i => i.id === id);
        if (idx !== -1) items[idx] = entry;
      } else {
        items.unshift(entry);
      }

      saveItems();
      closeFormModal();
      switchTab(currentTab === 'accueil' ? category : currentTab, Boolean(id), Boolean(id));
      if (id) window.scrollTo(0, scrollPosition);
      showToast(`« ${entry.title} » enregistré.`, 'success');
    }

    function openDetailModal(id) {
      const item = items.find(i => i.id === id);
      if (!item) return;

      const isMedia = item.category === 'films' || item.category === 'series';
      const statusLabel = item.status === 'done'
        ? (isMedia ? 'Vu' : 'Lu')
        : (item.status === 'in_progress' ? 'En cours' : (isMedia ? 'À voir' : 'À lire'));
      const borderCls = (item.category === 'films' && item.steelbook) ? 'steelbook-border' : 'border border-slate-200';

      const box = document.getElementById('detail-modal-content');
      box.className = `bg-white text-slate-900 rounded-2xl max-w-xl w-full shadow-2xl overflow-hidden my-auto ${borderCls}`;
      box.innerHTML = `
        <div class="p-5 text-white flex items-start gap-4" style="background: linear-gradient(135deg, ${item.color || '#0b1e5b'}, #0F172A);">
          ${item.poster
            ? `<img src="${escapeHtml(item.poster)}" alt="${escapeHtml(item.title)}" onerror="this.style.display='none'" class="w-20 h-28 object-cover rounded-xl shrink-0 border border-white/25" />`
            : ''
          }
          <div class="flex-1 min-w-0">
            <span class="text-xs font-bold uppercase tracking-widest opacity-80">${item.year} • ${escapeHtml(item.creator)}</span>
            <h3 class="text-xl font-bold mt-1 leading-snug">${escapeHtml(item.title)}</h3>
            ${item.nationality ? `<p class="text-xs text-blue-100 mt-1">Nationalité : <strong>${escapeHtml(item.nationality)}</strong></p>` : ''}
            ${item.saga ? `<p class="text-xs font-semibold text-amber-300 mt-1">Saga : ${escapeHtml(item.saga)}${item.sagaOrder ? ' #' + item.sagaOrder : ''}</p>` : ''}
          </div>
          <button type="button" onclick="closeDetailModal()" class="p-2 rounded-xl bg-white/15 hover:bg-white/25 text-white shrink-0">✕</button>
        </div>

        <div class="p-6 space-y-4 max-h-[75vh] overflow-y-auto">
          <div class="flex flex-wrap gap-2">
            <span class="px-3 py-1 rounded-full text-xs font-bold ${item.status === 'done' ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-100 text-slate-700'}">
              ${statusLabel}${(item.rewatches || 0) > 0 ? ' • ' + item.rewatches : ''}
            </span>
            ${item.category === 'films' && item.videoFormat === '4K' ? '<span class="px-2.5 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-bold">4K</span>' : ''}
            ${item.category === 'films' && item.videoFormat === 'BR' ? '<span class="px-2.5 py-1 rounded-full bg-sky-100 text-sky-900 text-xs font-bold">BR</span>' : ''}
            ${item.category === 'films' && Number(item.metric) > 0 ? `<span class="px-2.5 py-1 rounded-full bg-slate-100 text-slate-800 text-xs font-bold">${escapeHtml(item.metric)} min</span>` : ''}
            ${item.isBoxset && item.boxsetName ? `<span class="px-2.5 py-1 rounded-full bg-indigo-100 text-indigo-900 text-xs font-bold">${escapeHtml(item.boxsetName)}</span>` : ''}
            ${item.editionLabel ? `<span class="px-2.5 py-1 rounded-full bg-slate-100 text-slate-800 text-xs font-bold">${escapeHtml(item.editionLabel)}</span>` : ''}
          </div>

          ${item.synopsis ? `
            <div>
              <p class="text-xs font-bold uppercase tracking-wider text-slate-400">Synopsis</p>
              <p class="text-sm text-slate-700 leading-relaxed mt-1">${escapeHtml(item.synopsis)}</p>
            </div>
          ` : ''}

          ${(item.actors && item.actors.length) ? `
            <div>
              <p class="text-xs font-bold uppercase tracking-wider text-slate-400">Casting</p>
              <p class="text-sm text-slate-700 mt-0.5">${escapeHtml(item.actors.join(', '))}</p>
            </div>
          ` : ''}

          ${(item.genres && item.genres.length) ? `
            <div>
              <p class="text-xs font-bold uppercase tracking-wider text-slate-400">Genres</p>
              <p class="text-sm text-slate-700 mt-0.5">${escapeHtml(item.genres.join(', '))}</p>
            </div>
          ` : ''}

          <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
            <div class="flex items-center justify-between">
              <p class="text-xs font-bold uppercase tracking-wider text-slate-500">${isMedia ? 'Dates de visionnage' : 'Dates de lecture'}</p>
              <button type="button" onclick="addTodayDateToItem('${item.id}')" class="px-2.5 py-1 rounded-lg bg-slate-900 text-white text-xs font-bold hover:bg-slate-800">
                + Aujourd'hui
              </button>
            </div>
            <div class="flex flex-wrap gap-1.5">
              ${(item.dates && item.dates.length)
                ? item.dates.map((d, idx) => `
                    <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white border border-slate-300 text-xs font-semibold text-slate-700">
                      <span>${escapeHtml(d)}</span>
                      <button type="button" onclick="removeDateFromItem('${item.id}', ${idx})" class="text-rose-600 hover:text-rose-800 font-bold">✕</button>
                    </span>
                  `).join('')
                : '<span class="text-xs text-slate-400">Aucune date enregistrée.</span>'
              }
            </div>
          </div>

          <div class="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2">
            <div class="flex flex-wrap gap-2">
              <button type="button" onclick="addTodayDateToItem('${item.id}')" class="px-3.5 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold hover:bg-slate-800">
                +1 ${isMedia ? 'Revisionnage' : 'Relecture'}
              </button>
              ${item.category === 'films' ? `
                <button type="button" onclick="toggleRewatchWanted('${item.id}')" class="px-3.5 py-2 rounded-xl ${item.rewatchWanted ? 'bg-amber-100 text-amber-900' : 'border border-amber-300 text-amber-800'} text-xs font-bold hover:bg-amber-100">
                  ${item.rewatchWanted ? 'Retirer de « À revoir »' : 'Ajouter à « À revoir »'}
                </button>
              ` : ''}
            </div>
            <div class="flex items-center gap-2">
              <button type="button" onclick="closeDetailModal();openFormModal('${item.category}',items.find(x=>x.id==='${item.id}'))" class="px-3.5 py-2 rounded-xl border border-slate-300 text-slate-700 text-xs font-semibold hover:bg-slate-50">
                Modifier
              </button>
              <button type="button" onclick="confirmDeleteItem('${item.id}')" class="px-3.5 py-2 rounded-xl bg-rose-50 text-rose-700 text-xs font-semibold hover:bg-rose-100">
                Supprimer
              </button>
            </div>
          </div>
        </div>
      `;

      const m = document.getElementById('detail-modal');
      m.classList.remove('hidden');
      m.classList.add('flex');
    }

    function closeDetailModal() {
      const m = document.getElementById('detail-modal');
      m.classList.add('hidden');
      m.classList.remove('flex');
    }

    function addTodayDateToItem(id) {
      const item = items.find(i => i.id === id);
      if (!item) return;
      const today = new Date().toISOString().slice(0, 10);
      if (item.status !== 'done') {
        item.status = 'done';
      } else {
        item.rewatches = (item.rewatches || 0) + 1;
      }
      item.dates = [...(item.dates || []), today];
      saveItems();
      openDetailModal(id);
      if (['films', 'series', 'bd', 'livres'].includes(currentTab)) {
        renderUniverseView(document.getElementById('main-container'), currentTab);
      }
    }

    function removeDateFromItem(id, dateIdx) {
      const item = items.find(i => i.id === id);
      if (!item || !Array.isArray(item.dates)) return;
      item.dates.splice(dateIdx, 1);
      if (item.status === 'done' && item.dates.length >= 1) {
        item.rewatches = Math.max(0, item.dates.length - 1);
      } else if (item.dates.length === 0 && (item.rewatches || 0) > 0) {
        item.rewatches = Math.max(0, item.rewatches - 1);
      }
      saveItems();
      openDetailModal(id);
      if (['films', 'series', 'bd', 'livres'].includes(currentTab)) {
        renderUniverseView(document.getElementById('main-container'), currentTab);
      }
    }

    /* =========================================================================
       CONFIRMATIONS PERSONNALISÉES (SANS alert() NI confirm())
       ========================================================================= */
    function openConfirmModal(title, text, onConfirm) {
      document.getElementById('confirm-modal-title').textContent = title;
      document.getElementById('confirm-modal-text').textContent = text;
      const okBtn = document.getElementById('confirm-modal-ok');
      okBtn.onclick = () => {
        closeConfirmModal();
        onConfirm();
      };
      const m = document.getElementById('confirm-modal');
      m.classList.remove('hidden');
      m.classList.add('flex');
    }

    function closeConfirmModal() {
      const m = document.getElementById('confirm-modal');
      m.classList.add('hidden');
      m.classList.remove('flex');
    }

    function confirmDeleteItem(id) {
      const item = items.find(i => i.id === id);
      if (!item) return;
      openConfirmModal(
        'Supprimer la fiche',
        `Voulez-vous vraiment supprimer « ${item.title} » de votre collection ?`,
        () => {
          items = items.filter(i => i.id !== id);
          saveItems();
          closeDetailModal();
          switchTab(currentTab);
          showToast('Fiche supprimée.', 'success');
        }
      );
    }

    function confirmResetDemoData() {
      openConfirmModal(
        'Réinitialiser les données',
        'Remplacer toute la collection actuelle par les données d’exemple MyCollection V3 ?',
        () => {
          items = cloneDefaultItems();
          saveItems();
          closeDataModal();
          switchTab(currentTab);
          showToast('Données d’exemple restaurées.', 'success');
        }
      );
    }

    /* =========================================================================
       SCANNER CODE-BARRES (CAMÉRA + SAISIE MANUELLE)
       ========================================================================= */
    function openBarcodeModal() {
      document.getElementById('barcode-status-msg').textContent = '';
      const m = document.getElementById('barcode-modal');
      m.classList.remove('hidden');
      m.classList.add('flex');
    }

    function closeBarcodeModal() {
      stopBarcodeCamera();
      const m = document.getElementById('barcode-modal');
      m.classList.add('hidden');
      m.classList.remove('flex');
    }

    async function startBarcodeCamera() {
      const video = document.getElementById('barcode-video');
      const placeholder = document.getElementById('barcode-placeholder');
      const msg = document.getElementById('barcode-status-msg');
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        msg.textContent = 'Caméra indisponible sur cet appareil ; saisissez le code manuellement.';
        return;
      }
      try {
        barcodeStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
        video.srcObject = barcodeStream;
        video.classList.remove('hidden');
        placeholder.classList.add('hidden');
        await video.play();

        if ('BarcodeDetector' in window) {
          const det = new BarcodeDetector({ formats: ['ean_13', 'ean_8', 'upc_a', 'upc_e', 'code_128'] });
          msg.textContent = 'Caméra active — visez le code-barres...';
          const loop = async () => {
            if (!barcodeStream) return;
            try {
              const codes = await det.detect(video);
              if (codes && codes.length) {
                document.getElementById('barcode-manual-input').value = codes[0].rawValue;
                stopBarcodeCamera();
                lookupBarcodeValue();
                return;
              }
            } catch (_) {}
            barcodeScanFrame = requestAnimationFrame(loop);
          };
          barcodeScanFrame = requestAnimationFrame(loop);
        } else {
          msg.textContent = 'Caméra active : saisissez le code lu ci-dessus.';
        }
      } catch (_) {
        msg.textContent = 'Accès caméra refusé ; utilisez le champ de saisie manuelle.';
      }
    }

    function stopBarcodeCamera() {
      if (barcodeScanFrame) cancelAnimationFrame(barcodeScanFrame);
      barcodeScanFrame = null;
      if (barcodeStream) {
        barcodeStream.getTracks().forEach(t => t.stop());
        barcodeStream = null;
      }
      const v = document.getElementById('barcode-video');
      const p = document.getElementById('barcode-placeholder');
      if (v) { v.pause(); v.srcObject = null; v.classList.add('hidden'); }
      if (p) p.classList.remove('hidden');
    }

    async function lookupBarcodeValue() {
      const code = (document.getElementById('barcode-manual-input').value || '').trim();
      const msg = document.getElementById('barcode-status-msg');
      if (!code) return;

      const found = items.find(i => i.barcode && i.barcode.trim() === code);
      if (found) {
        closeBarcodeModal();
        openDetailModal(found.id);
        showToast(`Déjà dans votre collection : ${found.title}`);
        return;
      }

      const isIsbn = code.startsWith('978') || code.startsWith('979');
      let openLibraryError = '';
      if (isIsbn) {
        msg.textContent = 'Recherche ISBN sur OpenLibrary...';
        try {
          const data = await fetchExternalJSON(
            `https://openlibrary.org/api/books?bibkeys=ISBN:${encodeURIComponent(code)}&format=json&jscmd=data`,
            'OpenLibrary'
          );
          if (!data || typeof data !== 'object') {
            throw new Error('OpenLibrary a renvoyé une réponse inattendue.');
          }
          const book = data[`ISBN:${code}`];
          closeBarcodeModal();
          openFormModal('livres');
          document.getElementById('field-barcode').value = code;
          if (book) {
            document.getElementById('field-title').value = book.title || '';
            if (book.authors && book.authors[0]) document.getElementById('field-creator').value = book.authors[0].name || '';
            if (book.number_of_pages) document.getElementById('field-metric').value = book.number_of_pages;
            if (book.publish_date) {
              const m = String(book.publish_date).match(/\d{4}/);
              if (m) document.getElementById('field-year').value = parseInt(m[0], 10);
            }
            if (book.cover && book.cover.large) document.getElementById('field-poster').value = book.cover.large;
            showToast(`Livre trouvé : ${book.title}`);
          } else {
            showToast(`Code ISBN ${code} prêt à enregistrer.`);
          }
          return;
        } catch (error) {
          openLibraryError = error.message;
        }
      }

      closeBarcodeModal();
      const targetCat = ['films', 'series', 'bd', 'livres'].includes(currentTab) ? currentTab : 'films';
      openFormModal(targetCat);
      document.getElementById('field-barcode').value = code;
      showToast(openLibraryError
        ? `OpenLibrary indisponible : ${openLibraryError} Code prérempli.`
        : `Code-barres ${code} prérempli.`);
    }

    /* =========================================================================
       EXPORT / IMPORT JSON
       ========================================================================= */
    function openDataModal() {
      const m = document.getElementById('data-modal');
      m.classList.remove('hidden');
      m.classList.add('flex');
    }

    function closeDataModal() {
      const m = document.getElementById('data-modal');
      m.classList.add('hidden');
      m.classList.remove('flex');
    }

    function exportJSON() {
      const blob = new Blob([JSON.stringify(items, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `mycollection-v3-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
      showToast('Sauvegarde JSON téléchargée.');
    }

    function importJSON(e, mode = 'replace') {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = ev => {
        let data;
        try {
          data = JSON.parse(ev.target.result);
        } catch {
          showToast('Le fichier JSON est illisible ou mal formé.');
          return;
        }

        let normalized;
        try {
          normalized = normalizeImportedItems(data);
        } catch (error) {
          showToast(error.message);
          return;
        }

        if (mode === 'merge') {
          const existingIds = new Set(items.map(i => i.id));
          const added = normalized.filter(i => !existingIds.has(i.id));
          items = [...added, ...items];
          showToast(`${added.length} nouvelle(s) fiche(s) fusionnée(s).`);
        } else {
          items = normalized;
          showToast('Collection importée.');
        }
        saveItems();
        closeDataModal();
        switchTab(currentTab);
      };
      reader.onerror = () => showToast('Impossible de lire ce fichier JSON.');
      reader.readAsText(file);
    }

    function escapeHtml(str) {
      if (str === null || str === undefined) return '';
      return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');
    }

    window.addEventListener('DOMContentLoaded', initApp);
    window.addEventListener('load', () => {
      if (!('serviceWorker' in navigator)) return;
      navigator.serviceWorker.register('./service-worker.js').catch(() => {
        showToast('Le mode hors ligne n’a pas pu être activé.');
      });
    });
