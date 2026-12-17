(() => {
  const script = document.currentScript;
  const root = new URL('.', script.src);
  const deviceUrl = new URL('downloads/device/devices.xml', root);
  const infoUrl = new URL('downloads/device/devices_info.xml', root);
  const text = (node, tag) => node.querySelector(tag)?.textContent?.trim() || '';
  const xml = async (url) => {
    const response = await fetch(url, {cache: 'no-store'});
    if (!response.ok) throw new Error(`Failed to load ${url.pathname}`);
    return new DOMParser().parseFromString(await response.text(), 'application/xml');
  };
  const safe = (value) => String(value).replace(/[&<>"']/g, (char) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
  const maintainerAvatar = (name) => /^bangkkuser$/i.test(name) ? '<img class="maintainer-avatar" src="https://avatars.githubusercontent.com/u/275179888?s=64&amp;v=4" alt="" loading="lazy"> ' : '';

  function addSiteControls() {
    const nav = document.querySelector('.topbar nav');
    if (!nav) return;
    if (![...nav.querySelectorAll('a')].some((link) => link.textContent.trim().toLowerCase() === 'downloads')) {
      const downloads = document.createElement('a');
      downloads.href = new URL('downloads/', root).href;
      downloads.textContent = 'downloads';
      nav.append(downloads);
    }
    const button = document.createElement('button');
    button.className = 'theme-toggle';
    button.type = 'button';
    const setTheme = (theme) => {
      document.documentElement.dataset.theme = theme;
      button.textContent = theme === 'dark' ? 'light mode' : 'dark mode';
      button.setAttribute('aria-label', theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
    };
    let saved = 'light';
    try { saved = localStorage.getItem('chessdr0id-theme') || 'light'; } catch (_) {}
    setTheme(saved === 'dark' ? 'dark' : 'light');
    button.addEventListener('click', () => {
      const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
      setTheme(next);
      try { localStorage.setItem('chessdr0id-theme', next); } catch (_) {}
    });
    nav.append(button);
    document.querySelectorAll('footer').forEach((footer) => {
      if (footer.querySelector('a[href="https://github.com/chessdr0id"]')) return;
      const github = document.createElement('a');
      github.href = 'https://github.com/chessdr0id';
      github.textContent = 'GitHub ↗';
      github.rel = 'noopener noreferrer';
      footer.append(github);
    });
  }

  async function loadCatalog() {
    const grid = document.querySelector('#device-grid');
    if (!grid) return;
    try {
      const [devices, info] = await Promise.all([xml(deviceUrl), xml(infoUrl)]);
      const details = new Map([...info.querySelectorAll('device')].map((item) => [item.getAttribute('id'), item]));
      const entries = [...devices.querySelectorAll('device')].map((item) => {
        const id = item.getAttribute('id');
        return { id, item: details.get(id) };
      }).filter(({item}) => item);
      const count = document.querySelector('.count');
      if (count) count.textContent = `${String(entries.length).padStart(2, '0')} devices`;
      grid.innerHTML = entries.map(({id, item}) => {
        const name = text(item, 'name');
        const model = text(item, 'model');
        const imageValue = text(item, 'image');
        const image = imageValue ? new URL(imageValue, root).href : '';
        const description = text(item, 'description');
        const maintainer = text(item, 'maintainer');
        const releases = item.querySelectorAll('release').length;
        return `<a class="device-card" href="devices/${safe(id)}.html"><div class="card-visual harpia-visual"><img src="${safe(image)}" alt="${safe(name)}" loading="lazy"><span class="tag ${releases ? 'current' : ''}">${releases ? 'downloads available' : 'coming soon'}</span></div><div class="card-copy"><div class="card-title"><div><h3>${safe(name)}</h3><p>motorola · ${safe(text(item, 'year'))}</p></div><span class="arrow">↗</span></div><div class="codename">codename <code>${safe(id)}</code> · ${safe(model)}</div><div class="card-specs"><span>${safe(description)}</span>${maintainer ? `<span class="maintainer">${maintainerAvatar(maintainer)}maintainer ${safe(maintainer)}</span>` : ''}</div></div></a>`;
      }).join('') || '<p>No devices are listed.</p>';
    } catch (error) {
      grid.innerHTML = `<p class="notice warn">Could not load the device catalog: ${safe(error.message)}.</p>`;
    }
  }

  async function loadDownloads() {
    let area = document.querySelector('[data-device-downloads]');
    if (!area) {
      const id = location.pathname.match(/\/devices\/([^/]+)\.html$/)?.[1];
      const detail = document.querySelector('.detail-grid');
      if (id && detail) {
        const panel = document.createElement('section');
        panel.className = 'download-panel';
        panel.innerHTML = `<p class="eyebrow">chessdr0id packages</p><h2>downloads</h2><div data-device-downloads="${safe(id)}"><p>Loading…</p></div>`;
        detail.parentNode.insertBefore(panel, detail);
        area = panel.querySelector('[data-device-downloads]');
      }
    }
    if (!area) return;
    const id = area.dataset.deviceDownloads;
    try {
      const [devices, info] = await Promise.all([xml(deviceUrl), xml(infoUrl)]);
      if (![...devices.querySelectorAll('device')].some((item) => item.getAttribute('id') === id)) throw new Error('Device not listed');
      const item = [...info.querySelectorAll('device')].find((node) => node.getAttribute('id') === id);
      const releases = item ? [...item.querySelectorAll('release')] : [];
      if (!releases.length) {
        area.innerHTML = '<p class="small">No packages have been published for this device yet.</p>';
        return;
      }
      area.innerHTML = releases.map((release) => `<div class="release"><p><strong>chessdr0id ${safe(release.getAttribute('version'))}</strong><span>${safe(release.getAttribute('date'))} · ${safe(release.getAttribute('build'))}</span></p><ul>${[...release.querySelectorAll('file')].map((file) => {
        const name = file.getAttribute('name');
        const digest = file.getAttribute('sha256');
        const href = new URL(`downloads/device/${encodeURIComponent(id)}/${encodeURIComponent(name)}`, root).href;
        return `<li><a href="${href}" download>${safe(file.getAttribute('type'))} · ${safe(name)}</a>${digest ? `<small>sha256: <code>${safe(digest)}</code></small>` : ''}</li>`;
      }).join('')}</ul></div>`).join('');
    } catch (error) {
      area.innerHTML = `<p class="notice warn">Could not load downloads: ${safe(error.message)}.</p>`;
    }
  }
  async function loadDownloadCatalog() {
    const catalog = document.querySelector('#downloads-catalog');
    if (!catalog) return;
    try {
      const [devices, info] = await Promise.all([xml(deviceUrl), xml(infoUrl)]);
      const details = new Map([...info.querySelectorAll('device')].map((item) => [item.getAttribute('id'), item]));
      catalog.innerHTML = [...devices.querySelectorAll('device')].map((device) => {
        const id = device.getAttribute('id');
        const item = details.get(id);
        if (!item) return '';
        const files = [...item.querySelectorAll('release file')];
        const name = safe(text(item, 'name'));
        const imageValue = text(item, 'image');
        const image = safe(imageValue ? new URL(imageValue, root).href : '');
        const model = safe(text(item, 'model'));
        const maintainer = safe(text(item, 'maintainer'));
        const links = files.map((file) => {
          const fileName = file.getAttribute('name');
          const href = new URL(`${encodeURIComponent(id)}/${encodeURIComponent(fileName)}`, deviceUrl).href;
          const digest = file.getAttribute('sha256');
          return `<li><a class="download-button" href="${href}" download>Download ${safe(file.getAttribute('type'))}<span>↓</span></a><div class="file-info"><strong>${safe(fileName)}</strong>${digest ? `<small>SHA-256: <code>${safe(digest)}</code></small>` : ''}</div></li>`;
        }).join('');
        return `<section class="download-device" id="${safe(id)}"><div class="download-device-head"><img src="${image}" alt="${name}" loading="lazy"><div><p class="eyebrow">${safe(id)}</p><h2>${name}</h2><p>${model}</p>${maintainer ? `<p class="small maintainer">${maintainerAvatar(maintainer)}<span>maintainer ${maintainer}</span></p>` : ''}</div></div>${links ? `<ul class="download-files">${links}</ul>` : '<p class="small">No downloads are available for this device yet.</p>'}</section>`;
      }).join('') || '<p>No devices are listed.</p>';
    } catch (error) {
      catalog.innerHTML = `<p class="notice warn">Could not load downloads: ${safe(error.message)}.</p>`;
    }
  }
  addSiteControls();
  loadCatalog();
  loadDownloads();
  loadDownloadCatalog();
})();
