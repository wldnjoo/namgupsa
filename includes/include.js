(function () {
  'use strict';

  const $ = window.jQuery;
  if ($ && $.holdReady) $.holdReady(true);
  let resolveReady, rejectReady;
  window.SiteIncludesReady = new Promise(function (resolve, reject) {
    resolveReady = resolve;
    rejectReady = reject;
  });

  function resourceURL(value, base) {
    if (!value || /^(?:#|\?|data:|javascript:|mailto:|tel:)/i.test(value)) return value;
    return new URL(value, base).href;
  }

  function prepare(html, slot, url, name) {
    const template = document.createElement('template');
    template.innerHTML = html;
    const root = template.content.firstElementChild;
    const expected = name === 'header.html' ? 'HEADER' : 'FOOTER';
    if (!root || root.tagName !== expected) throw new Error('Invalid include: ' + name);

    root.querySelectorAll('script').forEach(function (script) { script.remove(); });
    [root, ...root.querySelectorAll('*')].forEach(function (element) {
      ['href', 'src', 'poster', 'data-src', 'data-bg', 'data-background'].forEach(function (attribute) {
        if (element.hasAttribute(attribute)) {
          element.setAttribute(attribute, resourceURL(element.getAttribute(attribute), url));
        }
      });
      if (element.hasAttribute('srcset') && !element.getAttribute('srcset').includes('data:')) {
        element.setAttribute('srcset', element.getAttribute('srcset').split(',').map(function (part) {
          const pieces = part.trim().split(/\s+/);
          pieces[0] = resourceURL(pieces[0], url);
          return pieces.join(' ');
        }).join(', '));
      }
      if (element.hasAttribute('style')) {
        element.setAttribute('style', element.getAttribute('style').replace(/url\((['"]?)([^)'"]+)\1\)/g,
          function (_, quote, value) { return 'url("' + resourceURL(value.trim(), url) + '")'; }));
      }
    });

    if (name === 'header.html') {
      const heading = root.querySelector('#hd_h1');
      if (heading && slot.dataset.pageTitle !== undefined) heading.textContent = slot.dataset.pageTitle;
      if (slot.dataset.mainPopup === 'false') root.querySelector('#hd_pop')?.remove();
      window.$navi = slot.dataset.menu || '0_0';
    }
    return root;
  }

  async function load(slot) {
    const url = new URL(slot.dataset.include, document.baseURI).href;
    const name = new URL(url).pathname.split('/').pop();
    const cached = window.SiteIncludeCache && window.SiteIncludeCache[name];
    let node;
    if (location.protocol !== 'file:') {
      try {
        const response = await fetch(url, { cache: 'no-store', credentials: 'same-origin' });
        if (!response.ok) throw new Error('Include response: ' + response.status);
        node = prepare(await response.text(), slot, url, name);
      } catch (error) {
        if (cached === undefined) throw error;
      }
    }
    if (!node) {
      if (cached === undefined) throw new Error('Missing include cache: ' + name);
      node = prepare(cached, slot, url, name);
    }
    slot.replaceWith(node);
  }

  async function start() {
    const slots = [...document.querySelectorAll('template[data-include]')];
    const results = await Promise.allSettled(slots.map(load));
    if ($ && $.holdReady) $.holdReady(false);
    const failed = results.find(function (result) { return result.status === 'rejected'; });
    if (failed) {
      rejectReady(failed.reason);
      return;
    }
    document.dispatchEvent(new CustomEvent('site:includes-ready', { detail: { count: slots.length } }));
    resolveReady(slots.length);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, { once: true });
  else start();
})();
