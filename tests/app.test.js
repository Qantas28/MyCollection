const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const vm = require('node:vm');

const projectRoot = path.join(__dirname, '..');
const appSource = fs.readFileSync(path.join(projectRoot, 'app.js'), 'utf8');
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

function loadServiceWorker() {
  const listeners = new Map();
  const cachedAssets = [];
  const context = {
    URL,
    caches: {
      open: async () => ({
        addAll: async assets => cachedAssets.push(...assets)
      })
    },
    self: {
      addEventListener: (name, listener) => listeners.set(name, listener),
      skipWaiting: async () => {}
    }
  };
  vm.createContext(context);
  vm.runInContext(serviceWorkerSource, context, { filename: 'service-worker.js' });
  return { listeners, cachedAssets };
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
  assert.ok(serviceWorker.cachedAssets.includes('./app.js'));
  assert.ok(serviceWorker.cachedAssets.includes('./tailwind.generated.css'));
  assert.ok(serviceWorker.cachedAssets.includes('./icon-512.png'));
  for (const asset of serviceWorker.cachedAssets) {
    const relativePath = asset === './' ? 'index.html' : asset.slice(2);
    assert.ok(fs.existsSync(path.join(projectRoot, relativePath)), `${asset} should exist`);
  }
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
