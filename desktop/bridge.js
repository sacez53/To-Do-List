// This script is injected only by the native application, before each local page loads.
(() => {
  if (!['tauri:', 'https:', 'http:'].includes(location.protocol) || !['localhost', 'tauri.localhost'].includes(location.hostname)) return;
  const invoke = (name, args) => window.__TAURI__.core.invoke(name, args);
  const message = (fr, en) => document.documentElement.lang === 'en' ? en : fr;
  let downloads = 0, closing = false;
  const blobs = new Map();
  const createURL = URL.createObjectURL.bind(URL), revokeURL = URL.revokeObjectURL.bind(URL);
  URL.createObjectURL = blob => { const url = createURL(blob); blobs.set(url, blob); return url; };
  URL.revokeObjectURL = url => { blobs.delete(url); revokeURL(url); };
  async function saveDownload(link) {
    const blob = blobs.get(link.href);
    if (!blob) throw new Error(message('Téléchargement indisponible.', 'Download unavailable.'));
    downloads++;
    try { await invoke('save_export', { filename: link.download, content: await blob.text() }); }
    finally { downloads--; }
  }
  const nativeClick = HTMLAnchorElement.prototype.click;
  HTMLAnchorElement.prototype.click = function () {
    if (this.hasAttribute('download')) {
      saveDownload(this).catch(error => alert(String(error))); return;
    }
    return nativeClick.call(this);
  };
  document.addEventListener('click', event => {
    const link = event.target.closest('a[href]');
    if (!link) return;
    const url = new URL(link.href, location.href);
    if (link.hasAttribute('download')) {
      event.preventDefault(); event.stopImmediatePropagation(); saveDownload(link).catch(error => alert(String(error))); return;
    }
    if (url.origin === location.origin) return;
    event.preventDefault(); event.stopImmediatePropagation();
    invoke('open_external', { url: url.href }).catch(error => alert(String(error)));
  }, true);
  window.open = url => {
    if (url) invoke('open_external', { url: new URL(url, location.href).href }).catch(error => alert(String(error)));
    return null;
  };
  window.TodoDesktop = {
    async requestClose() {
      if (closing) return;
      const event = new Event('beforeunload', { cancelable: true });
      const allowed = window.dispatchEvent(event);
      if ((!allowed || downloads > 0) && !confirm(message('Des modifications ou un export sont en cours. Fermer quand même ?', 'Changes or an export are in progress. Close anyway?'))) return;
      closing = true;
      try { await invoke('close_window'); } catch (error) { closing = false; alert(String(error)); }
    }
  };
  window.addEventListener('beforeunload', event => { if (downloads > 0) event.preventDefault(); });
})();
