const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { prepareDesktop } = require('../scripts/prepare-desktop.cjs');
const root = path.resolve(__dirname, '..');
test('desktop packages the current public pages without source trees or service workers', () => {
  prepareDesktop();
  const out = path.join(root, 'desktop/dist');
  assert.deepEqual(fs.readdirSync(out).sort(), ['assets', 'index.html', 'manifest.json', 'pages']);
  for (const file of ['index.html', 'pages/login.html', 'pages/app-v2.html', 'pages/settings.html', 'pages/calendar.html', 'pages/donnees.html']) {
    const html = fs.readFileSync(path.join(out, file), 'utf8');
    assert(!html.includes("if ('serviceWorker' in navigator"));
    for (const match of html.matchAll(/(?:src|href)="([^"#]+)"/g)) {
      const value = match[1];
      if (/^(https?:|mailto:|tel:)/.test(value)) continue;
      assert(fs.existsSync(path.resolve(out, path.dirname(file), value.split('?')[0])), `${file}: ${value}`);
    }
  }
  assert.equal(fs.readFileSync(path.join(out, 'assets/js/task-store.js'), 'utf8'), fs.readFileSync(path.join(root, 'assets/js/task-store.js'), 'utf8'));
  assert.throws(() => prepareDesktop(path.join(root, 'other')));
});
function bridge() {
  const calls = [], listeners = {}, blobs = new Map(); let sequence = 0;
  class Anchor { constructor(href, download) { this.href = href; this.download = download; } hasAttribute(name) { return name === 'download' && this.download != null; } click() {} }
  const ctx = { location: { protocol: 'https:', hostname: 'tauri.localhost', href: 'https://tauri.localhost/pages/app-v2.html', origin: 'https://tauri.localhost' },
    URL: class extends URL {}, Blob, Event, HTMLAnchorElement: Anchor, alert() {}, document: { documentElement: { lang: 'fr' }, addEventListener(name, fn) { listeners[name] = fn; } } };
  ctx.URL.createObjectURL = blob => { const url = 'blob:test-'+(++sequence); blobs.set(url, blob); return url; };
  ctx.URL.revokeObjectURL = url => blobs.delete(url);
  ctx.window = { __TAURI__: { core: { async invoke(command, args) { calls.push({ command, args }); return true; } } }, addEventListener() {}, dispatchEvent: () => true };
  ctx.confirm = () => true;
  vm.createContext(ctx); vm.runInContext(fs.readFileSync('desktop/bridge.js', 'utf8'), ctx);
  return { ctx, calls, listeners, Anchor };
}
test('desktop downloads go through the native save dialog with exact UTF-8 content', async () => {
  const { ctx, calls, Anchor } = bridge();
  const text = 'Titre;Échéance\r\nSéance;2026-11-20';
  const url = ctx.URL.createObjectURL(new Blob([text]));
  new Anchor(url, 'tasks.csv').click();
  await new Promise(resolve => setImmediate(resolve));
  assert.equal(calls[0].command, 'save_export'); assert.equal(calls[0].args.filename, 'tasks.csv'); assert.equal(calls[0].args.content, text);
});
test('desktop external links use the system browser and closing respects unsaved changes', async () => {
  const { ctx, calls, listeners, Anchor } = bridge();
  const event = href => ({ target: { closest: () => new Anchor(href) }, preventDefault() { this.prevented = true; }, stopImmediatePropagation() {} });
  const external = event('https://calendar.google.com/calendar/render?text=Test'); listeners.click(external);
  assert(external.prevented); assert.equal(calls[0].command, 'open_external');
  const local = event('https://tauri.localhost/pages/calendar.html'); listeners.click(local); assert(!local.prevented);
  ctx.window.dispatchEvent = () => false; ctx.confirm = () => false;
  await ctx.window.TodoDesktop.requestClose(); assert.equal(calls.length, 1);
  ctx.confirm = () => true; await ctx.window.TodoDesktop.requestClose(); assert.equal(calls[1].command, 'close_window');
});
