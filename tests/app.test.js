const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const vm = require('node:vm');

const projectRoot = path.join(__dirname, '..');
const appSource = fs.readFileSync(path.join(projectRoot, 'app.js'), 'utf8');
const indexSource = fs.readFileSync(path.join(projectRoot, 'index.html'), 'utf8');
const stylesSource = fs.readFileSync(path.join(projectRoot, 'styles.css'), 'utf8');
const serviceWorkerSource = fs.readFileSync(path.join(projectRoot, 'service-worker.js'), 'utf8');

function loadApp(fetchImplementation = async () => {
  throw new Error('Unexpected network request in test.');
}) {
  const context = {
    AbortController,
    TypeError,
    clearTimeout,
    fetch: fetchImplementation,
    localStorage: { getItem: () => null },
    setTimeout,
    window: { addEventListener: () => {} }
  };
  vm.createContext(context);
  vm.runInContext(appSource, context, { filename: 'app.js' });
  return context;
}

function loadServiceWorker(fetchImplementation = async () => {
  throw new Error('Unexpected network request in test.');
}, cacheMatch = async () => undefined) {
  const listeners = new Map();
  const cachedAssets = [];
  const cachedResponses = [];
  const context = {
    URL,
    fetch: fetchImplementation,
    caches: {
      open: async () => ({
        addAll: async assets => cachedAssets.push(...assets),
        put: async (request, response) => cachedResponses.push({ request, response })
      }),
      match: cacheMatch
    },
    self: {
      addEventListener: (name, listener) => listeners.set(name, listener),
      skipWaiting: async () => {},
      location: { origin: 'https://example.com' }
    }
  };
  vm.createContext(context);
  vm.runInContext(serviceWorkerSource, context, { filename: 'service-worker.js' });
  return { listeners, cachedAssets, cachedResponses };
}

test('an empty saved collection stays empty and missing data gets the examples', () => {
  const app = loadApp();

  assert.equal(app.parseStoredItems('[]').length, 0);
  assert.ok(app.parseStoredItems(null).length > 0);
});

test('import normalization accepts valid legacy items and fills defaults', () => {
  const app = loadApp();
  const [item] = app.normalizeImportedItems([{
    id: 'film-imported',
    category: 'films',
    title: 'Film importé',
    completed: true
  }]);

  assert.equal(item.status, 'done');
  assert.equal(item.dates.length, 0);
});

test('opening the form resets both modal and form scroll positions', () => {
  const app = loadApp();
  const elements = new Map();
  const addElement = id => {
    const element = {
      value: '',
      checked: false,
      innerHTML: '',
      textContent: '',
      scrollTop: 0,
      classList: { add: () => {}, remove: () => {} },
      reset: () => {}
    };
    elements.set(id, element);
    return element;
  };
  const form = addElement('item-form');
  const modal = addElement('form-modal');
  const tmdbDetails = addElement('form-tmdb-section');
  const additionalDetails = addElement('form-details');
  [
    'form-tmdb-suggestions-wrap',
    'form-tmdb-suggestions',
    'form-tmdb-api-key',
    'field-new-date',
    'form-modal-title',
    'field-id',
    'field-videoFormat',
    'field-status',
    'field-rewatches'
  ].forEach(addElement);
  app.document = { getElementById: id => elements.get(id) };
  app.populateDatalists = () => {};
  app.refreshTmdbKeyUI = () => {};
  app.setFormCategory = () => {};
  app.renderFormDates = () => {};
  app.toggleBoxsetInput = () => {};
  form.scrollTop = 480;
  modal.scrollTop = 120;
  tmdbDetails.open = true;
  additionalDetails.open = true;

  app.openFormModal();

  assert.equal(form.scrollTop, 0);
  assert.equal(modal.scrollTop, 0);
  assert.equal(tmdbDetails.open, false);
  assert.equal(additionalDetails.open, false);
});

test('random pools stay within the selected universe', () => {
  const app = loadApp();
  vm.runInContext(`
    items = [
      { id: 'film', category: 'films', genres: [] },
      { id: 'livre', category: 'livres', genres: [] }
    ];
    randomBoosterCategory = 'all';
    randomStatusFilter = 'all';
  `, app);

  assert.deepEqual(Array.from(app.getRandomPool('films'), item => item.id), ['film']);
  assert.deepEqual(Array.from(app.getRandomPool('livres'), item => item.id), ['livre']);
});

test('the form no longer asks for a boxset', () => {
  assert.ok(!indexSource.includes('field-isBoxset'));
  assert.ok(!indexSource.includes('field-boxsetName'));
  assert.ok(!appSource.includes('toggleBoxsetInput'));
});

test('the app uses local font files instead of Google Fonts', () => {
  assert.ok(!indexSource.includes('fonts.googleapis.com'));
  assert.ok(!indexSource.includes('fonts.gstatic.com'));
  assert.ok(stylesSource.includes("url('./fonts/inter-400.ttf')"));
  assert.ok(stylesSource.includes("url('./fonts/lora-700.ttf')"));
  assert.ok(stylesSource.includes("url('./fonts/oswald-700.ttf')"));
  assert.ok(stylesSource.includes("url('./fonts/space-grotesk-700.ttf')"));
});

test('mobile styles simplify decorative card effects', () => {
  const mobileStyles = stylesSource.slice(stylesSource.indexOf('@media (max-width: 639px)'));

  assert.ok(mobileStyles.includes('.tcg-poster-wash'));
  assert.ok(mobileStyles.includes('display: none'));
  assert.ok(mobileStyles.includes('background: var(--tcg-accent)'));
  assert.ok(mobileStyles.includes('background: #111827'));
});

test('switching tabs can preserve the active non-viewed filter', () => {
  const app = loadApp();
  const classList = { add: () => {}, remove: () => {} };
  const elements = {
    'app-header': { classList },
    'bottom-nav': { classList, className: '' },
    'main-container': { className: '' }
  };
  app.document = {
    body: { className: '' },
    getElementById: id => elements[id]
  };
  app.applyThemeForTab = () => {};
  app.renderUniverseView = () => {};
  app.window.scrollTo = () => {};
  vm.runInContext(`filterState = { search: 'x', statusFilter: 'todo' };`, app);

  app.switchTab('films', false, true);

  assert.equal(vm.runInContext('filterState.search', app), 'x');
  assert.equal(vm.runInContext('filterState.statusFilter', app), 'todo');
});

test('film filters support instant search, saga selection and reset', () => {
  const app = loadApp();
  const searchInput = {
    value: 'dune',
    selectionStart: 4,
    focus: () => {},
    setSelectionRange: () => {}
  };
  app.document = {
    getElementById: id => id === 'film-search'
      ? searchInput
      : { innerHTML: '', dataset: {}, classList: { add: () => {}, remove: () => {} } }
  };
  app.renderUniverseView = () => {};
  vm.runInContext(`filterState = { search: '', statusFilter: 'done', filmSort: 'year_desc', sagaFilter: 'Dune' };`, app);

  app.onFilmSearchInput(searchInput);
  assert.equal(vm.runInContext('filterState.search', app), 'dune');

  app.resetFilmFilters();
  assert.equal(vm.runInContext('filterState.search', app), '');
  assert.equal(vm.runInContext('filterState.statusFilter', app), 'all');
  assert.equal(vm.runInContext('filterState.filmSort', app), 'director_chrono');
  assert.equal(vm.runInContext('filterState.sagaFilter', app), 'all');
});

test('film view renders saga filtering and counts', () => {
  const app = loadApp();
  const container = { innerHTML: '' };
  vm.runInContext(`
    items = [
      { id: 'dune', category: 'films', title: 'Dune', creator: 'Villeneuve', status: 'done', saga: 'Dune', genres: [] },
      { id: 'alien', category: 'films', title: 'Alien', creator: 'Scott', status: 'todo', saga: 'Alien', genres: [] }
    ];
    filterState = { search: '', statusFilter: 'all', filmSort: 'title_asc', sagaFilter: 'Dune' };
  `, app);
  app.document = { getElementById: () => null };

  app.renderUniverseView(container, 'films');

  assert.ok(container.innerHTML.includes('oninput="onFilmSearchInput(this)"'));
  assert.ok(container.innerHTML.includes('Toutes les sagas'));
  assert.ok(container.innerHTML.includes('Dune'));
  assert.ok(!container.innerHTML.includes('>Alien</h3>'));
  assert.ok(container.innerHTML.includes('Tous<span class="ml-1 opacity-75">2</span>'));
});

test('film status filters place Vu after À voir', () => {
  const app = loadApp();
  const html = app.renderStatusPills(
    'films',
    'Vu',
    'À voir',
    false,
    [
      { status: 'done', rewatchWanted: false },
      { status: 'todo', rewatchWanted: true }
    ],
    true
  );

  assert.ok(html.indexOf('>Tous') < html.indexOf('>À voir'));
  assert.ok(html.indexOf('>À voir') < html.indexOf('>Vu'));
  assert.ok(html.indexOf('>Vu') < html.indexOf('>À revoir'));
});

test('status filter actions update the selected universe and show feedback', () => {
  const app = loadApp();
  app.document = { getElementById: () => ({}) };
  app.renderUniverseView = () => {};
  app.showToast = (message, tone) => {
    app.toastMessage = message;
    app.toastTone = tone;
  };
  vm.runInContext(`filterState = { statusFilter: 'all' };`, app);

  app.setUniverseStatusFilter('films', 'done');

  assert.equal(vm.runInContext('filterState.statusFilter', app), 'done');
  assert.equal(app.toastMessage, 'Filtre de statut appliqué.');
  assert.equal(app.toastTone, 'success');
});

test('film filter summary reports visible count and active filters', () => {
  const app = loadApp();
  const container = { innerHTML: '' };
  vm.runInContext(`
    items = [
      { id: 'dune', category: 'films', title: 'Dune', creator: 'Villeneuve', status: 'done', saga: 'Dune', genres: [] },
      { id: 'alien', category: 'films', title: 'Alien', creator: 'Scott', status: 'todo', saga: 'Alien', genres: [] }
    ];
    filterState = { search: '', statusFilter: 'done', filmSort: 'title_asc', sagaFilter: 'Dune' };
  `, app);
  app.document = { getElementById: () => null };

  app.renderUniverseView(container, 'films');

  assert.ok(container.innerHTML.includes('1 film(s) affiché(s)'));
  assert.ok(container.innerHTML.includes('Statut : Vu'));
  assert.ok(container.innerHTML.includes('Saga : Dune'));
  assert.ok(container.innerHTML.includes('Tri modifié'));
});

test('mobile film filters are collapsed by default and toggle independently', () => {
  const app = loadApp();
  const controls = {
    classList: {
      toggle: (name, force) => { controls.hidden = force; }
    },
    hidden: false
  };
  const chevron = { textContent: '' };
  const button = {
    setAttribute: (name, value) => { button[name] = value; },
    querySelector: () => chevron
  };
  app.document = {
    getElementById: id => id === 'film-filter-controls' ? controls : null,
    querySelector: () => button
  };

  app.toggleFilmFilters();
  assert.equal(vm.runInContext('filmFiltersOpen', app), true);
  assert.equal(controls.hidden, false);
  assert.equal(button['aria-expanded'], 'true');
  assert.equal(chevron.textContent, '▲');

  app.toggleFilmFilters();
  assert.equal(vm.runInContext('filmFiltersOpen', app), false);
  assert.equal(controls.hidden, true);
  assert.equal(chevron.textContent, '▼');
});

test('bottom navigation keeps primary universes and moves secondary actions to Plus', () => {
  const app = loadApp();
  const bottomNav = { innerHTML: '' };
  app.document = { getElementById: () => bottomNav };
  vm.runInContext('bottomNavMenuOpen = false;', app);

  app.renderBottomNav('films');

  assert.ok(bottomNav.innerHTML.includes('>Films</span>'));
  assert.ok(bottomNav.innerHTML.includes('>Plus</span>'));
  assert.ok(!bottomNav.innerHTML.includes('>Stats</span>'));
  assert.ok(!bottomNav.innerHTML.includes('>Hasard</span>'));

  vm.runInContext('bottomNavMenuOpen = true;', app);
  app.renderBottomNav('films');

  assert.ok(bottomNav.innerHTML.includes('id="bottom-nav-menu"'));
  assert.ok(bottomNav.innerHTML.includes('>Stats</span>'));
  assert.ok(bottomNav.innerHTML.includes('>Hasard</span>'));
});

test('universe quick actions open stats and hasard for the selected universe', () => {
  const app = loadApp();
  const switchedTabs = [];
  app.switchTab = tab => switchedTabs.push(tab);
  app.randomCategory = 'films';
  app.randomViewMode = false;

  app.openStatsForUniverse('livres');

  assert.equal(vm.runInContext('statsCategory', app), 'livres');
  assert.deepEqual(switchedTabs, ['stats']);

  const actionsHtml = app.renderUniverseQuickActions(
    'films',
    '+ Ajouter un film',
    'add-class',
    'secondary-class'
  );
  assert.ok(actionsHtml.includes("openStatsForUniverse('films')"));
  assert.ok(actionsHtml.includes("switchToRandomForUniverse('films')"));
  assert.ok(actionsHtml.includes('📊 Stats'));
  assert.ok(actionsHtml.includes('🎲 Hasard'));
});

test('rewatch flags toggle on film fiches', () => {
  const app = loadApp();
  vm.runInContext(`
    items = [
      { id: 'film-one', category: 'films', title: 'Film 1', status: 'todo', rewatchWanted: false },
      { id: 'film-two', category: 'films', title: 'Film 2', status: 'todo', rewatchWanted: false }
    ];
    currentTab = 'films';
  `, app);
  app.document = { getElementById: () => ({}) };
  app.saveItems = () => {};
  app.openDetailModal = () => {};
  app.renderUniverseView = () => {};
  app.showToast = () => {};

  app.toggleRewatchWanted('film-one');
  assert.equal(vm.runInContext('items[0].rewatchWanted', app), true);

});

test('saving an edited item preserves the collection scroll position', () => {
  const app = loadApp();
  const fields = new Map();
  const addField = (id, value = '', checked = false) => fields.set(id, { value, checked });
  [
    'field-id',
    'field-category',
    'field-isBoxset',
    'field-status',
    'field-saga',
    'field-group-by-saga',
    'field-title',
    'field-year',
    'field-creator',
    'field-actors',
    'field-genres',
    'field-metric',
    'field-sagaOrder',
    'field-nationality',
    'field-barcode',
    'field-synopsis',
    'field-videoFormat',
    'field-steelbook',
    'field-boxsetName',
    'field-editionLabel',
    'field-rewatches',
    'field-color',
    'field-poster'
  ].forEach(id => addField(id));
  addField('field-id', 'film-to-edit');
  addField('field-category', 'films');
  addField('field-status', 'done');
  addField('field-title', 'Film modifié');
  addField('field-year', '2022');
  addField('field-creator', 'Réalisateur');
  addField('field-metric', '120');
  addField('field-videoFormat', 'BR');
  addField('field-color', '#0b1e5b');
  app.document = { getElementById: id => fields.get(id) };
  app.window.scrollY = 640;
  app.window.scrollTo = (x, y) => { app.window.scrollY = typeof x === 'object' ? x.top : y; };
  app.switchTab = (tab, preserveScroll) => {
    if (!preserveScroll) app.window.scrollTo(0, 0);
  };
  app.saveItems = () => {};
  app.closeFormModal = () => {};
  app.showToast = () => {};
  vm.runInContext(`items = [{ id: 'film-to-edit', category: 'films', title: 'Ancien titre' }]; currentTab = 'films';`, app);

  app.handleFormSubmit({ preventDefault: () => {} });

  assert.equal(app.window.scrollY, 640);
  assert.equal(vm.runInContext('items[0].title', app), 'Film modifié');
});

test('saga, editions and viewing history stay outside optional form details', () => {
  const detailsStart = indexSource.indexOf('<details id="form-details"');
  const detailsEnd = indexSource.indexOf('</details>', detailsStart);
  assert.notEqual(detailsStart, -1);
  assert.notEqual(detailsEnd, -1);
  const optionalDetails = indexSource.slice(detailsStart, detailsEnd);

  for (const id of [
    'field-saga',
    'field-sagaOrder',
    'film-editions-block',
    'other-edition-block',
    'field-rewatches',
    'field-new-date',
    'form-dates-list'
  ]) {
    assert.ok(indexSource.includes(`id="${id}"`), `${id} should remain in the form`);
    assert.ok(!optionalDetails.includes(`id="${id}"`), `${id} should be visible outside optional details`);
  }
});

test('selected films are grouped after director groups by saga and saga order', () => {
  const app = loadApp();
  const films = [
    { id: 'director-film', category: 'films', title: 'Director film', year: 2020, creator: 'Zulu Director', status: 'todo' },
    { id: 'unselected-saga-film', category: 'films', title: 'Unselected saga film', year: 2021, creator: 'Alpha Director', saga: 'Dune', sagaOrder: 3, status: 'todo' },
    { id: 'dune-two', category: 'films', title: 'Dune two', year: 2024, creator: 'Other Director', saga: 'Dune', sagaOrder: 2, groupBySaga: true, status: 'todo' },
    { id: 'alien-one', category: 'films', title: 'Alien one', year: 1979, creator: 'Other Director', saga: 'Alien', sagaOrder: 1, groupBySaga: true, status: 'todo' },
    { id: 'dune-one', category: 'films', title: 'Dune one', year: 2021, creator: 'Other Director', saga: 'Dune', sagaOrder: 1, groupBySaga: true, status: 'todo' }
  ];
  vm.runInContext(`items = ${JSON.stringify(films)}; filterState.statusFilter = 'all'; filterState.filmSort = 'director_chrono';`, app);
  const container = { innerHTML: '' };

  app.renderUniverseView(container, 'films');

  const html = container.innerHTML;
  assert.ok(html.indexOf('Unselected saga film') < html.indexOf('Saga : Alien'));
  assert.ok(html.indexOf('Saga : Alien <span') < html.indexOf('Saga : Dune <span'));
  assert.ok(html.indexOf('Dune one') < html.indexOf('Dune two'));
});

test('the saga sort groups every film alphabetically and keeps films without a saga last', () => {
  const app = loadApp();
  const films = [
    { id: 'without-saga', category: 'films', title: 'Without saga', year: 2020, creator: 'Director', status: 'todo' },
    { id: 'unselected-dune', category: 'films', title: 'Unselected Dune', year: 2024, creator: 'Director', saga: 'Dune', sagaOrder: 3, status: 'todo' },
    { id: 'dune-two', category: 'films', title: 'Dune two', year: 2024, creator: 'Director', saga: 'Dune', sagaOrder: 2, status: 'todo' },
    { id: 'alien-one', category: 'films', title: 'Alien one', year: 1979, creator: 'Director', saga: 'Alien', sagaOrder: 1, status: 'todo' },
    { id: 'dune-one', category: 'films', title: 'Dune one', year: 2021, creator: 'Director', saga: 'Dune', sagaOrder: 1, status: 'todo' }
  ];
  vm.runInContext(`items = ${JSON.stringify(films)}; filterState.statusFilter = 'all'; filterState.filmSort = 'saga_asc';`, app);
  const container = { innerHTML: '' };

  app.renderUniverseView(container, 'films');

  const html = container.innerHTML;
  assert.ok(html.indexOf('Saga : Alien') < html.indexOf('Saga : Dune'));
  assert.ok(html.indexOf('Dune one') < html.indexOf('Dune two'));
  assert.ok(html.indexOf('Dune two') < html.indexOf('Unselected Dune'));
  assert.ok(html.indexOf('Unselected Dune') < html.indexOf('Films hors saga'));
});

test('alphabet index jumps to available director initials and handles accents', () => {
  const app = loadApp();
  const films = [
    { id: 'alpha', category: 'films', title: 'Alpha', creator: 'Director A', status: 'todo' },
    { id: 'accent', category: 'films', title: 'Été', creator: 'Director É', status: 'todo' }
  ];
  vm.runInContext(`items = ${JSON.stringify(films)}; filterState.statusFilter = 'all'; filterState.filmSort = 'title_asc';`, app);
  const container = { innerHTML: '' };
  app.renderUniverseView(container, 'films');

  assert.ok(container.innerHTML.includes('aria-label="Index alphabétique des réalisateurs"'));
  assert.ok(container.innerHTML.includes('data-letter="A"'));
  assert.ok(container.innerHTML.includes('data-letter="E"'));
  assert.match(container.innerHTML, /data-letter="B"[^>]*disabled/);
  assert.ok(container.innerHTML.includes('data-creator-initial="E"'));

  let scrollOptions;
  app.document = {
    querySelector: selector => {
      assert.equal(selector, '[data-creator-initial="E"]');
      return { scrollIntoView: options => { scrollOptions = options; } };
    }
  };
  app.jumpToAlphabetLetter('E', 'films');
  assert.equal(scrollOptions.behavior, 'smooth');
  assert.equal(scrollOptions.block, 'start');
});

test('swipe navigation follows all sections and stops at both ends', () => {
  const app = loadApp();

  assert.equal(app.getAdjacentTabForSwipe('accueil', -80), 'films');
  assert.equal(app.getAdjacentTabForSwipe('films', 80), 'accueil');
  assert.equal(app.getAdjacentTabForSwipe('stats', -80), null);
  assert.equal(app.getAdjacentTabForSwipe('accueil', 80), null);
});

test('horizontal swipes navigate while vertical movement and controls are ignored', () => {
  const app = loadApp();
  const listeners = new Map();
  const main = {
    addEventListener: (name, listener) => listeners.set(name, listener)
  };
  const navigatedTabs = [];
  app.document = { getElementById: () => main };
  app.switchTab = tab => navigatedTabs.push(tab);
  vm.runInContext(`currentTab = 'films';`, app);
  app.initSwipeNavigation();

  let prevented = false;
  const horizontalStart = { clientX: 220, clientY: 100 };
  const horizontalEnd = { clientX: 150, clientY: 108 };
  listeners.get('touchstart')({
    touches: [horizontalStart],
    target: { closest: () => null }
  });
  listeners.get('touchmove')({
    touches: [horizontalEnd],
    preventDefault: () => { prevented = true; }
  });
  listeners.get('touchend')({ changedTouches: [horizontalEnd] });

  assert.equal(prevented, true);
  assert.deepEqual(navigatedTabs, ['series']);

  navigatedTabs.length = 0;
  const verticalStart = { clientX: 220, clientY: 100 };
  const verticalEnd = { clientX: 215, clientY: 180 };
  listeners.get('touchstart')({
    touches: [verticalStart],
    target: { closest: () => null }
  });
  listeners.get('touchmove')({
    touches: [verticalEnd],
    preventDefault: () => { throw new Error('Vertical scrolling should remain enabled.'); }
  });
  listeners.get('touchend')({ changedTouches: [verticalEnd] });
  assert.deepEqual(navigatedTabs, []);

  listeners.get('touchstart')({
    touches: [horizontalStart],
    target: { closest: () => true }
  });
  listeners.get('touchend')({ changedTouches: [horizontalEnd] });
  assert.deepEqual(navigatedTabs, []);
});

test('random picks retain the selected sequel instead of forcing the first saga title', () => {
  const app = loadApp();
  const sagaItems = [
    { id: 'saga-one', category: 'films', title: 'Premier opus', saga: 'Saga', sagaOrder: 1, status: 'todo' },
    { id: 'saga-two', category: 'films', title: 'Deuxième opus', saga: 'Saga', sagaOrder: 2, status: 'todo' }
  ];
  const container = { innerHTML: '' };
  vm.runInContext(`items = ${JSON.stringify(sagaItems)}; randomBoosterCategory = 'all'; randomStatusFilter = 'all'; randomCategory = 'films'; randomViewMode = true; currentTab = 'films'; Math.random = () => 0.99;`, app);
  app.document = { getElementById: () => container };
  app.setTimeout = callback => callback();

  app.openRandomBooster();

  assert.ok(vm.runInContext('randomResults.some(item => item.title === "Deuxième opus")', app));
  assert.equal(vm.runInContext('randomResults.length', app), 2);
});

test('booster opening stacks four cards and reveals them one at a time', () => {
  const app = loadApp();
  const randomItems = ['Alpha', 'Bravo', 'Charlie', 'Delta'].map((title, index) => ({
    id: `item-${index}`,
    category: 'films',
    title,
    status: 'todo'
  }));
  const container = { innerHTML: '' };
  let finishSpin;
  vm.runInContext(`items = ${JSON.stringify(randomItems)}; randomBoosterCategory = 'all'; randomStatusFilter = 'all'; randomCategory = 'films'; randomViewMode = true; currentTab = 'films';`, app);
  app.document = { getElementById: () => container };
  app.setTimeout = callback => { finishSpin = callback; };

  app.renderRandomView(container);
  assert.ok(container.innerHTML.includes('booster-pack-button'));
  assert.ok(container.innerHTML.includes('onclick="openRandomBooster()"'));

  app.openRandomBooster();
  assert.equal(vm.runInContext('randomIsSpinning', app), true);
  assert.ok(container.innerHTML.includes('booster-pack'));
  assert.ok(container.innerHTML.includes('Ouverture du booster'));

  finishSpin();
  const resultIds = JSON.parse(vm.runInContext('JSON.stringify(randomResults.map(item => item.id))', app));
  assert.equal(vm.runInContext('randomIsSpinning', app), false);
  assert.equal(vm.runInContext('randomPackOpened', app), true);
  assert.equal(vm.runInContext('randomRevealedCount', app), 0);
  assert.equal(resultIds.length, 4);
  assert.equal(new Set(resultIds).size, 4);
  assert.equal((container.innerHTML.match(/class="booster-stack-layer"/g) || []).length, 3);
  assert.ok(container.innerHTML.includes('class="booster-stack-top-card booster-stack-top-back"'));

  app.revealNextRandomCard();
  assert.equal(vm.runInContext('randomRevealedCount', app), 1);
  assert.equal((container.innerHTML.match(/booster-stack-layer/g) || []).length, 3);
  assert.equal((container.innerHTML.match(/booster-stack-flip-new/g) || []).length, 1);

  app.revealNextRandomCard();
  assert.equal(vm.runInContext('randomRevealedCount', app), 2);
  assert.equal((container.innerHTML.match(/booster-stack-layer/g) || []).length, 2);

  app.revealNextRandomCard();
  assert.equal(vm.runInContext('randomRevealedCount', app), 3);
  assert.equal((container.innerHTML.match(/booster-stack-layer/g) || []).length, 1);

  app.revealNextRandomCard();
  assert.equal(vm.runInContext('randomRevealedCount', app), 4);
  assert.equal((container.innerHTML.match(/booster-stack-layer/g) || []).length, 0);
  assert.ok(container.innerHTML.includes('booster-stack-flip-new'));
  assert.ok(container.innerHTML.includes('Voir le récapitulatif'));

  app.showRandomSummary();
  assert.equal(vm.runInContext('randomSummaryShown', app), true);
  assert.ok(container.innerHTML.includes('class="booster-revealed-grid"'));
  assert.equal((container.innerHTML.match(/class="collection-card tcg-card/g) || []).length, 4);
  for (const title of ['Alpha', 'Bravo', 'Charlie', 'Delta']) {
    assert.ok(container.innerHTML.includes(title));
  }
  assert.ok(container.innerHTML.includes('Toutes les cartes du booster sont révélées.'));
});

test('all boosters draw only from films and genre boosters match their genres', () => {
  const app = loadApp();
  const genreItems = [
    { id: 'drama', category: 'films', genres: ['Romance'] },
    { id: 'action', category: 'films', genres: ['Aventure'] },
    { id: 'comedy', category: 'films', genres: ['Comédie'] },
    { id: 'science', category: 'films', genres: ['Science-Fiction'] },
    { id: 'thriller', category: 'films', genres: ['Policier'] },
    { id: 'no-genre', category: 'films', genres: [] },
    { id: 'series', category: 'series', genres: ['Drame'] },
    { id: 'comic', category: 'bd', genres: [] },
    { id: 'book', category: 'livres', genres: [] }
  ];
  vm.runInContext(`items = ${JSON.stringify(genreItems)}; randomStatusFilter = 'all';`, app);
  const expected = {
    'drame-romance': ['drama'],
    'action-aventure': ['action'],
    'comedie': ['comedy'],
    'science-fantastique': ['science'],
    'thriller-policier': ['thriller'],
    'all': ['drama', 'action', 'comedy', 'science', 'thriller', 'no-genre']
  };

  for (const [booster, expectedIds] of Object.entries(expected)) {
    vm.runInContext(`randomBoosterCategory = ${JSON.stringify(booster)};`, app);
    const actualIds = JSON.parse(vm.runInContext('JSON.stringify(getRandomPool().map(item => item.id))', app));
    assert.deepEqual(actualIds, expectedIds);
  }
});

test('statistics rank decades by item count within the selected category', () => {
  const app = loadApp();
  const statItems = [
    { id: 'film-1981', category: 'films', title: 'Film 1981', year: 1981 },
    { id: 'film-1989', category: 'films', title: 'Film 1989', year: 1989 },
    { id: 'film-1992', category: 'films', title: 'Film 1992', year: 1992 },
    { id: 'series-1975', category: 'series', title: 'Série 1975', year: 1975 },
    { id: 'film-no-year', category: 'films', title: 'Film sans année' }
  ];
  vm.runInContext(`items = ${JSON.stringify(statItems)}; statsCategory = 'films';`, app);
  const container = { innerHTML: '' };

  app.renderStatsView(container);

  assert.ok(container.innerHTML.includes('Top 5 décennies'));
  assert.ok(container.innerHTML.indexOf('Années 1980') < container.innerHTML.indexOf('Années 1990'));
  assert.ok(!container.innerHTML.includes('Années 1970'));
  assert.ok(container.innerHTML.includes('2 titres'));
});

test('film statistics include viewed and not viewed percentages', () => {
  const app = loadApp();
  vm.runInContext(`
    items = [
      { id: 'done-one', category: 'films', title: 'Vu 1', status: 'done' },
      { id: 'done-two', category: 'films', title: 'Vu 2', status: 'done' },
      { id: 'todo-one', category: 'films', title: 'À voir', status: 'todo' }
    ];
    statsCategory = 'films';
  `, app);
  const container = { innerHTML: '' };

  app.renderStatsView(container);

  assert.ok(container.innerHTML.includes('Vus · 67%'));
  assert.ok(container.innerHTML.includes('Non vus · 33%'));
});

test('all collection cards share the collectible layout and keep category details', () => {
  const app = loadApp();
  const examples = [
    { category: 'films', label: 'FILM', title: 'Dune II', status: 'done', videoFormat: '4K', saga: 'Dune', sagaOrder: 2 },
    { category: 'series', label: 'SÉRIE', title: 'Série test', status: 'in_progress' },
    { category: 'bd', label: 'BD', title: 'Album test', status: 'todo' },
    { category: 'livres', label: 'LIVRE', title: 'Livre test', status: 'done' }
  ];

  for (const item of examples) {
    const html = app.renderCard({
      creator: 'Auteur test',
      year: 2024,
      metric: 120,
      ...item
    });

    assert.ok(html.includes('tcg-card-face'));
    assert.ok(html.includes(`tcg-card-${item.category}`));
    assert.ok(html.includes(item.label));
    assert.ok(html.includes(item.title));
    assert.ok(html.includes('tcg-art-placeholder'));
  }

  const filmHtml = app.renderCard({
    category: 'films',
    title: 'Dune II',
    creator: 'Denis Villeneuve',
    year: 2024,
    metric: 166,
    status: 'done',
    videoFormat: '4K',
    saga: 'Dune',
    sagaOrder: 2
  });
  assert.ok(filmHtml.includes('4K UHD'));
  assert.ok(filmHtml.includes('Saga : Dune · Volet 2'));

  const bookHtml = app.renderCard({
    category: 'livres',
    title: 'Livre test',
    creator: 'Auteur test',
    status: 'done',
    rewatches: 2
  });
  assert.ok(bookHtml.includes('2 relectures supplémentaires'));

  const posterHtml = app.renderCard({
    category: 'films',
    title: 'Film avec affiche',
    status: 'todo',
    poster: 'https://images.example.test/poster.jpg'
  });
  assert.ok(posterHtml.includes('class="tcg-poster-wash"'));

  const steelbookHtml = app.renderCard({
    category: 'films',
    title: 'Steelbook test',
    status: 'todo',
    steelbook: true
  });
  const standardFilmHtml = app.renderCard({
    category: 'films',
    title: 'Standard test',
    status: 'todo'
  });
  assert.ok(steelbookHtml.includes('tcg-card-steelbook'));
  assert.ok(!steelbookHtml.includes('STEELBOOK'));
  assert.ok(!standardFilmHtml.includes('tcg-card-steelbook'));
  assert.ok(!standardFilmHtml.includes('STEELBOOK'));
});

test('film status badges use distinct classes for viewed, todo and rewatch states', () => {
  const app = loadApp();
  const base = {
    category: 'films',
    title: 'Film test',
    creator: 'Réalisateur',
    year: 2024,
    genres: []
  };

  const doneHtml = app.renderCard({ ...base, status: 'done' });
  const todoHtml = app.renderCard({ ...base, status: 'todo' });
  const rewatchHtml = app.renderCard({ ...base, status: 'done', rewatchWanted: true });

  assert.ok(doneHtml.includes('tcg-status-done'));
  assert.ok(todoHtml.includes('tcg-status-todo'));
  assert.ok(rewatchHtml.includes('tcg-status-rewatch'));
});

test('film cards and details display the recorded duration', () => {
  const app = loadApp();
  const cardHtml = app.renderCard({
    category: 'films',
    title: 'Film durée',
    creator: 'Réalisateur',
    status: 'done',
    metric: 142,
    videoFormat: 'BR'
  });

  assert.ok(cardHtml.includes('tcg-duration-badge'));
  assert.ok(cardHtml.includes('142 min'));
  assert.ok(cardHtml.includes('Blu-ray'));
});

test('map indexes do not replace card detail handlers', () => {
  const app = loadApp();
  const html = app.renderCard({
    id: 'second-card',
    category: 'films',
    title: 'Deuxième carte',
    creator: 'Réalisateur test',
    status: 'todo'
  }, 1);

  assert.ok(html.includes("onclick=\"openDetailModal('second-card')\""));
  assert.ok(!html.includes('onclick="1"'));
});

test('the PWA manifest provides install metadata and icons', () => {
  const manifest = JSON.parse(fs.readFileSync(path.join(projectRoot, 'manifest.webmanifest'), 'utf8'));

  assert.equal(manifest.display, 'standalone');
  assert.ok(manifest.icons.some(icon => icon.sizes === '192x192'));
  assert.ok(manifest.icons.some(icon => icon.sizes === '512x512'));
  for (const icon of manifest.icons) {
    assert.ok(fs.existsSync(path.join(projectRoot, icon.src.slice(2))));
  }
});

test('the service worker caches the local app shell during installation', async () => {
  const serviceWorker = loadServiceWorker();
  let installation;

  serviceWorker.listeners.get('install')({
    waitUntil: promise => { installation = promise; }
  });
  await installation;

  assert.ok(serviceWorker.cachedAssets.includes('./index.html'));
  assert.ok(serviceWorker.cachedAssets.includes('./app.js?v=film-duration'));
  assert.ok(serviceWorker.cachedAssets.includes('./fonts/inter-400.ttf'));
  assert.ok(serviceWorker.cachedAssets.includes('./tailwind.generated.css?v=film-filters'));
  assert.ok(serviceWorker.cachedAssets.includes('./icon-512.png'));
  for (const asset of serviceWorker.cachedAssets) {
    const relativePath = asset === './'
      ? 'index.html'
      : asset.slice(2).split('?')[0];
    assert.ok(fs.existsSync(path.join(projectRoot, relativePath)), `${asset} should exist`);
  }
});

test('the service worker refreshes app files from the network and falls back to cache', async () => {
  const networkResponse = {
    ok: true,
    clone() { return this; }
  };
  const serviceWorker = loadServiceWorker(async () => networkResponse);
  let responsePromise;

  serviceWorker.listeners.get('fetch')({
    request: { method: 'GET', url: 'https://example.com/app.js' },
    respondWith: promise => { responsePromise = promise; }
  });

  assert.equal(await responsePromise, networkResponse);
  assert.equal(serviceWorker.cachedResponses.length, 1);

  const cachedResponse = {};
  const fallbackWorker = loadServiceWorker(
    async () => { throw new Error('offline'); },
    async () => cachedResponse
  );
  fallbackWorker.listeners.get('fetch')({
    request: { method: 'GET', url: 'https://example.com/app.js' },
    respondWith: promise => { responsePromise = promise; }
  });

  assert.equal(await responsePromise, cachedResponse);
});

test('import normalization rejects invalid collections and duplicate identifiers', () => {
  const app = loadApp();
  const validItem = { id: 'same-id', category: 'films', title: 'Titre' };

  assert.throws(() => app.normalizeImportedItems({}), /liste de fiches/);
  assert.throws(() => app.normalizeImportedItems([null]), /format invalide/);
  assert.throws(() => app.normalizeImportedItems([{ ...validItem, category: 'unknown' }]), /univers/);
  assert.throws(() => app.normalizeImportedItems([
    validItem,
    { ...validItem, title: 'Autre titre' }
  ]), /double/);
  assert.throws(() => app.normalizeImportedItems([
    { ...validItem, actors: 'not a list' }
  ]), /liste de textes/);
});

test('external JSON requests return valid JSON responses', async () => {
  const app = loadApp(async (_url, options) => {
    assert.ok(options.signal);
    return { ok: true, json: async () => ({ value: 'ok' }) };
  });

  const result = await app.fetchExternalJSON('https://example.test/data', 'Test API');

  assert.equal(result.value, 'ok');
});

test('external JSON requests report HTTP and network errors', async () => {
  const httpApp = loadApp(async () => ({ ok: false, status: 503 }));
  await assert.rejects(
    httpApp.fetchExternalJSON('https://example.test/data', 'Test API'),
    /HTTP 503/
  );

  const networkApp = loadApp(async () => {
    throw new TypeError('network unavailable');
  });
  await assert.rejects(
    networkApp.fetchExternalJSON('https://example.test/data', 'Test API'),
    /Impossible de joindre Test API/
  );
});

test('external JSON requests report invalid responses and timeouts', async () => {
  const invalidApp = loadApp(async () => ({
    ok: true,
    json: async () => { throw new SyntaxError('invalid JSON'); }
  }));
  await assert.rejects(
    invalidApp.fetchExternalJSON('https://example.test/data', 'Test API'),
    /réponse illisible/
  );

  const timeoutApp = loadApp((_url, { signal }) => new Promise((_resolve, reject) => {
    signal.addEventListener('abort', () => {
      const error = new Error('aborted');
      error.name = 'AbortError';
      reject(error);
    }, { once: true });
  }));
  await assert.rejects(
    timeoutApp.fetchExternalJSON('https://example.test/data', 'Test API', 5),
    /délai dépassé/i
  );
});

test('TMDB director search lists distinct films with director credits only', async () => {
  const requests = [];
  const app = loadApp(async url => {
    requests.push(url);
    if (url.includes('/search/person')) {
      return {
        ok: true,
        json: async () => ({
          results: [{ id: 42, name: 'Réalisateur Test', known_for_department: 'Directing' }]
        })
      };
    }
    return {
      ok: true,
      json: async () => ({
        crew: [
          { id: 201, job: 'Director', title: 'Film récent', release_date: '2024-01-01' },
          { id: 201, job: 'Producer', title: 'Film récent', release_date: '2024-01-01' },
          { id: 202, job: 'Producer', title: 'Film produit', release_date: '2023-01-01' },
          { id: 203, job: 'Director', title: 'Film ancien', release_date: '2020-01-01' }
        ]
      })
    };
  });
  const elements = new Map();
  const getElement = id => {
    if (!elements.has(id)) {
      elements.set(id, {
        value: '',
        innerHTML: '',
        textContent: '',
        disabled: false,
        className: '',
        classList: { toggle: () => {}, add: () => {}, remove: () => {} }
      });
    }
    return elements.get(id);
  };
  getElement('tmdb-search-mode').value = 'director';
  getElement('tmdb-media-type').value = 'movie';
  getElement('tmdb-search-query').value = 'Réalisateur Test';
  app.document = { getElementById: getElement };
  app.localStorage = { getItem: () => 'test-api-key' };

  await app.searchTmdbModalCatalog(true);
  assert.ok(requests[0].includes('/search/person'));
  assert.ok(getElement('tmdb-results').innerHTML.includes('loadTmdbDirectorFilmography(42)'));

  await app.loadTmdbDirectorFilmography(42);
  const resultsHTML = getElement('tmdb-results').innerHTML;
  assert.ok(requests[1].includes('/person/42/movie_credits'));
  assert.ok(resultsHTML.includes('Film récent'));
  assert.ok(resultsHTML.includes('Film ancien'));
  assert.ok(!resultsHTML.includes('Film produit'));
  assert.equal((resultsHTML.match(/type="checkbox"/g) || []).length, 2);
});

test('TMDB director batch import skips duplicates and reports failed movie imports', async () => {
  const requests = [];
  let savedItems = '';
  let selectedTab = '';
  let toastMessage = '';
  const app = loadApp(async url => {
    requests.push(url);
    if (url.includes('/movie/501?')) {
      return {
        ok: true,
        json: async () => ({
          id: 501,
          title: 'Nouveau film',
          release_date: '2022-05-01',
          runtime: 110,
          genres: [{ name: 'Drame' }],
          production_countries: [{ name: 'France' }],
          credits: {
            crew: [{ job: 'Director', name: 'Réalisateur Test' }],
            cast: [{ name: 'Acteur Test' }]
          },
          poster_path: '/poster.jpg',
          overview: 'Synopsis du film.'
        })
      };
    }
    return { ok: false, status: 503 };
  });
  const elements = new Map();
  const getElement = id => {
    if (!elements.has(id)) {
      elements.set(id, {
        value: '',
        innerHTML: '',
        textContent: '',
        disabled: false,
        className: '',
        classList: { toggle: () => {}, add: () => {}, remove: () => {} }
      });
    }
    return elements.get(id);
  };
  getElement('tmdb-search-mode').value = 'director';
  getElement('tmdb-media-type').value = 'movie';
  getElement('tmdb-search-query').value = 'Réalisateur Test';
  getElement('tmdb-results');
  app.document = { getElementById: getElement };
  app.localStorage = {
    getItem: () => 'test-api-key',
    setItem: (_key, value) => { savedItems = value; }
  };
  app.switchTab = tab => { selectedTab = tab; };
  app.showToast = message => { toastMessage = message; };
  vm.runInContext(`
    items = [
      { id: 'existing-film', category: 'films', title: 'Déjà présent', year: 2000 },
      { id: 'same-title-series', category: 'series', title: 'Déjà présent', year: 2000 }
    ];
    selectedTmdbDirector = { id: 42, name: 'Réalisateur Test' };
    tmdbDirectorFilmography = [
      { id: 501, title: 'Nouveau film', release_date: '2022-05-01' },
      { id: 502, title: 'Déjà présent', release_date: '2000-01-01' },
      { id: 503, title: 'Erreur réseau', release_date: '2001-01-01' }
    ];
    selectedTmdbDirectorMovieIds = new Set([501, 502, 503]);
  `, app);

  await app.addSelectedTmdbDirectorMovies();

  const items = JSON.parse(vm.runInContext('JSON.stringify(items)', app));
  assert.equal(items.filter(item => item.category === 'films').length, 2);
  assert.equal(items[0].id, 'tmdb-501');
  assert.equal(items[0].creator, 'Réalisateur Test');
  assert.equal(items[0].status, 'todo');
  assert.ok(requests.some(url => url.includes('/movie/501?')));
  assert.ok(requests.some(url => url.includes('/movie/503?')));
  assert.ok(!requests.some(url => url.includes('/movie/502?')));
  assert.equal(selectedTab, 'films');
  assert.equal(JSON.parse(savedItems)[0].tmdbId, 501);
  assert.match(toastMessage, /1 film ajouté, 1 déjà présent, 1 erreur/);
  assert.deepEqual(
    JSON.parse(vm.runInContext('JSON.stringify([...selectedTmdbDirectorMovieIds])', app)),
    [503]
  );
});
