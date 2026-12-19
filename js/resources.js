// "Resources" tab: the official rulebooks, campaign guides, investigator rules,
// taboo lists and errata, all hosted by Fantasy Flight Games. PDFs open in the in-app reader
// (js/pdfview.js) at #resources/<id>; nothing is copied into this repo.
// Links checked against FFG's support page (December 2026). When FFG posts a new file,
// add it here; products with nothing posted yet link to their product page instead.

const D9 = 'https://cdn.svc.asmodee.net/production-fantasyflightgames/uploads/2026/09/';
const D12 = 'https://cdn.svc.asmodee.net/production-fantasyflightgames/uploads/2026/12/';
const FFG = 'https://www.fantasyflightgames.com/';
const SUPPORT = FFG + 'product/arkham-horror-the-card-game/';

// Each group: { title, ch, note?, docs: [[label, url, kind?]] }. kind 'page' = a web page, not a PDF.
const SECTIONS = [
  {
    id: 'main', title: 'Main manuals',
    blurb: 'How to play, and the full rules. For Chapter Two, the Arkham Grimoire is the living rules reference: rules, FAQ, errata and the taboo list in one book. The Chapter One books still apply to older products.',
    groups: [
      { title: 'Chapter Two', ch: 2, docs: [
        ['Core Set (2026) Rulebook: learn to play', D9 + 'ahc100_rulebook-web.pdf'],
        ['Arkham Grimoire v1.2: rules reference, FAQ, errata and taboos', D12 + 'Arkham-Grimoire-v1.2-web-1.pdf'],
      ] },
      { title: 'Chapter One', ch: 1, docs: [
        ['Learn to Play (Revised Core Set)', D9 + 'ahc60_learn_to_play_web-1.pdf'],
        ['Rules Reference', D9 + 'ahc60_rules_reference_eng-compressed.pdf'],
        ['FAQ v2.5 (February 2026): errata, rulings and taboo list', D9 + 'ahc_faq_v25_february_2026-web-1.pdf'],
        ['Rules Reference on ArkhamDB, with later rules added in colour', 'https://arkhamdb.com/rules', 'page'],
      ] },
    ],
  },
  {
    id: 'campaigns', title: 'Campaign expansions',
    blurb: 'The campaign guide for each campaign box, plus its Return to box where there is one.',
    groups: [
      { title: 'Brethren of Ash (Core Set 2026)', ch: 2, docs: [['Campaign Guide', D9 + 'ahc100_campaign_guide-web.pdf']] },
      { title: 'Children of Blood', ch: 2, docs: [['Campaign Guide', D9 + 'ahc106_campaign_guide-web.pdf']] },
      { title: 'Traces to Nowhere', ch: 2, docs: [['Campaign Guide', D9 + 'AHC107_Campaign-Guide.pdf']] },
      { title: 'The Menagerie of Terror', ch: 2, note: 'No guide posted online yet.', docs: [['Product page', FFG + 'product/the-menagerie-of-terror-campaign-expansion/', 'page']] },
      { title: 'Night of the Zealot (Core Set)', ch: 1, docs: [
        ['Campaign Rules', D9 + 'night_of_the_zealot_campaign_guide.pdf'],
        ['Return to the Night of the Zealot', D9 + 'ahc26_rules_insert.pdf'],
      ] },
      { title: 'The Dunwich Legacy', ch: 1, docs: [
        ['Campaign Rules', D9 + 'ahc66_campaign_guide_v6-compressed.pdf'],
        ['Return to the Dunwich Legacy', D9 + 'return_to_the_dunwich_legacy_rules.pdf'],
      ] },
      { title: 'The Path to Carcosa', ch: 1, docs: [
        ['Campaign Rules', D9 + 'ahc68_campaign_guide_v4-compressed.pdf'],
        ['Return to the Path to Carcosa', D9 + 'ahc36_rules_insert.pdf'],
      ] },
      { title: 'The Forgotten Age', ch: 1, docs: [
        ['Campaign Rules', D9 + 'ahc73_campaign_guide_v2-compressed.pdf'],
        ['Return to the Forgotten Age', D9 + 'ahc46_rules_insert.pdf'],
      ] },
      { title: 'The Circle Undone', ch: 1, docs: [
        ['Campaign Rules', D9 + 'ahc75_campaign_guide-compressed.pdf'],
        ['Return to the Circle Undone', D9 + 'ahc61_rules_insert_v2.pdf'],
      ] },
      { title: 'The Dream-Eaters', ch: 1, docs: [
        ['Campaign A Rules (The Dream-Quest)', D9 + 'ahc79_campaign_guide_a-web.pdf'],
        ['Campaign B Rules (The Web of Dreams)', D9 + 'ahc79_campaign_guide_b-web.pdf'],
      ] },
      { title: 'The Innsmouth Conspiracy', ch: 1, docs: [['Campaign Rules', D9 + 'ahc82_campaign_guide-web_1.pdf']] },
      { title: 'Edge of the Earth', ch: 1, docs: [['Campaign Rules', D9 + 'ahc64_edge_of_the_earth_campaign_guide-compressed.pdf']] },
      { title: 'The Scarlet Keys', ch: 1, docs: [
        ['Campaign Rules', D9 + 'ahc70_the_scarlet_keys_campaign_guide-compressed.pdf'],
        ['World Map Sheet', D9 + 'ahc70_world_map_sheet.pdf'],
      ] },
      { title: 'The Feast of Hemlock Vale', ch: 1, docs: [['Campaign Rules', D9 + 'ahc77_campaign_guide_web-compressed.pdf']] },
      { title: 'The Drowned City', ch: 1, docs: [['Campaign Rules', D9 + 'ahc84_campaign_guide-web_1.pdf']] },
    ],
  },
  {
    id: 'investigators', title: 'Investigator expansions',
    blurb: 'The rules insert for each investigator expansion and investigator deck: new keywords, customizable cards and deckbuilding notes.',
    groups: [
      { title: 'Investigator Decks (Chapter Two)', ch: 2, docs: [
        ['Tommy Muldoon', D9 + 'ahc101_rules.pdf'],
        ['Carolyn Fern', D9 + 'ahc102_rules.pdf'],
        ['André Patel', D9 + 'ahc103_rules.pdf'],
        ['Marie Lambeau', D9 + 'ahc104_rules.pdf'],
        ['Miguel de la Cruz', D9 + 'ahc105_rules.pdf'],
      ] },
      { title: 'Wayfarers of Kingsport', ch: 2, note: 'No rules posted online yet.', docs: [['Product page', FFG + 'product/wayfarers-of-kingsport-investigator-expansion/', 'page']] },
      { title: 'Power of the Dreamlands', ch: 2, note: 'No rules posted online yet.', docs: [['Product page', FFG + 'product/power-of-the-dreamlands/', 'page']] },
      { title: 'The Dunwich Legacy', ch: 1, docs: [['Investigator Rules', D9 + 'ahc65_dunwich_legacy_rules_insert-compressed.pdf']] },
      { title: 'The Path to Carcosa', ch: 1, docs: [['Investigator Rules', D9 + 'ahc67_rules_insert_v2-compressed.pdf']] },
      { title: 'The Forgotten Age', ch: 1, docs: [['Investigator Rules', D9 + 'ahc72_forgotten_age_rules_insert-compressed.pdf']] },
      { title: 'The Circle Undone', ch: 1, docs: [['Investigator Rules', D9 + 'ahc74_rules_insert-compressed.pdf']] },
      { title: 'The Dream-Eaters', ch: 1, docs: [['Investigator Rules', D9 + 'ahc78_rules_insert.pdf']] },
      { title: 'The Innsmouth Conspiracy', ch: 1, docs: [['Investigator Rules', D9 + 'ahc81_rules_insert.pdf']] },
      { title: 'Edge of the Earth', ch: 1, docs: [['Investigator Rules', D9 + 'ahc63_edge_of_the_earth_rules_insert-compressed.pdf']] },
      { title: 'The Scarlet Keys', ch: 1, docs: [
        ['Investigator Rules', D9 + 'ahc69_scarlet_keys_rules_insert-compressed.pdf'],
        ['Customizable Upgrade Sheets', D9 + 'ahc69_upgrades_v5.pdf'],
        ['Upgrade Sheets (printer-friendly)', D9 + 'ahc69_upgrades_printer_friendly.pdf'],
      ] },
      { title: 'The Feast of Hemlock Vale', ch: 1, docs: [['Investigator Rules', D9 + 'ahc76_rules_insert_web-compressed.pdf']] },
      { title: 'The Drowned City', ch: 1, docs: [['Investigator Rules', D9 + 'ahc83_rules_insert-web.pdf']] },
      { title: 'Investigator Starter Decks', ch: 1, note: 'No rules insert; the decklists for every starter deck are in one sheet.', docs: [['Investigator Decklists', D9 + 'ahc_decklists_v7.pdf']] },
    ],
  },
  {
    id: 'scenarios', title: 'Standalone scenarios',
    blurb: 'Rules for side stories and scenario packs that come with their own rulebook.',
    groups: [
      { title: 'Chapter Two', ch: 2, docs: [
        ['The Haunting of Winchester Mystery House: product page (no rules posted yet)', FFG + 'product/the-haunting-of-winchester-mystery-house-scenario-pack/', 'page'],
      ] },
      { title: 'Chapter One', ch: 1, docs: [
        ['Murder at the Excelsior Hotel', D9 + 'ahc38_rules.pdf'],
        ['The Blob That Ate Everything', D9 + 'ahc45_rulebook.pdf'],
        ['The Blob That Ate Everything ELSE!', D9 + 'gcop2301_the_blob_that_ate_everything_else_rules_v7.pdf'],
        ['War of the Outer Gods', D9 + 'ahc59_rulebook.pdf'],
        ['Machinations Through Time', D9 + 'ahc62_rulebook.pdf'],
        ['Fortune and Folly', D9 + 'ahc71_rulebook_v2-compressed.pdf'],
        ['The Midwinter Gala', D9 + 'ahc80_rulebook-web.pdf'],
        ['Film Fatale', D9 + 'ahc85_film_fatale_rulebook-web.pdf'],
        ['The Labyrinths of Lunacy', D9 + 'the_labyrinths_of_lunacy_rules.pdf'],
        ['Guardians of the Abyss', D9 + 'guardians_of_the_abyss_rules.pdf'],
        ['The Meddling of Meowlathotep', D9 + 'pahc01_rules.pdf'],
      ] },
    ],
  },
  {
    id: 'taboos', title: 'Taboos & changes',
    blurb: 'The taboo list is optional: it makes some cards cost more or less XP, changes their text, or forbids them. Errata are card changes that always apply. Chapter Two keeps both in the Grimoire; Chapter One keeps them in its FAQ.',
    groups: [
      { title: 'Chapter Two (Grimoire v1.2, December 2026)', ch: 2, docs: [
        ['Arkham Grimoire v1.2: taboo list and errata', D12 + 'Arkham-Grimoire-v1.2-web-1.pdf'],
        ['Printable Taboo Cards (Grimoire v1.2)', D12 + 'AHC-Grimoire-1.2-Taboo-Cards-web-1.pdf'],
        ['A Change in the Mythos: what changed and why', FFG + 'a-change-in-the-mythos/', 'page'],
      ] },
      { title: 'Chapter One (FAQ v2.5, February 2026)', ch: 1, docs: [
        ['FAQ v2.5: taboo list and errata', D9 + 'ahc_faq_v25_february_2026-web-1.pdf'],
        ['Printable Taboo Cards v2.5', D9 + 'chapter_one_taboo_cards_v25_web.pdf'],
        ['Printable Taboo Cards v2.5: customizable upgrades', D9 + 'chapter_one_taboo_cards_v25_customizable_upgrades.pdf'],
        ['Turning the Page: what changed and why', FFG + 'turning-the-page/', 'page'],
      ] },
    ],
  },
];

import { openPdf } from './pdfview.js';

// A short id per PDF for its #resources/<id> link: the file name without ".pdf".
const docId = url => url.split('/').pop().replace(/\.pdf$/i, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const PDFS = new Map(); // id -> { id, label, url, group }
for (const s of SECTIONS) for (const g of s.groups) for (const [label, url, kind] of g.docs) {
  if (kind === 'page') continue;
  const id = docId(url);
  if (!PDFS.has(id)) PDFS.set(id, { id, label, url, group: g.title.startsWith('Chapter') ? `${s.title} · ${g.title}` : g.title });
}

export function initResources(ui) {
  const { esc, store } = ui;
  const root = document.querySelector('#view-resources');
  let sec = SECTIONS.some(s => s.id === store.get('res-sec')) ? store.get('res-sec') : 'main';
  let ch = store.get('res-ch') || 'all';
  let q = '';

  const link = ([label, url, kind]) => kind === 'page'
    ? `<li><a class="res-link" href="${esc(url)}" target="_blank" rel="noopener"><span class="res-kind page">Web</span><span>${esc(label)}</span><span class="res-ext" aria-label="opens in a new tab">↗</span></a></li>`
    : `<li><a class="res-link" href="#resources/${docId(url)}"><span class="res-kind">PDF</span><span>${esc(label)}</span></a></li>`;

  function render() {
    const words = q.toLowerCase().split(/\s+/).filter(Boolean);
    const hit = (g, d) => words.every(w => (g.title + ' ' + d[0]).toLowerCase().includes(w));
    // With a search, look through every section; otherwise show the chosen one.
    const shown = (words.length ? SECTIONS : SECTIONS.filter(s => s.id === sec)).map(s => ({
      ...s,
      groups: s.groups.filter(g => ch === 'all' || String(g.ch) === ch)
        .map(g => ({ ...g, docs: g.docs.filter(d => !words.length || hit(g, d)) }))
        .filter(g => g.docs.length),
    })).filter(s => s.groups.length);

    root.querySelector('#res-body').innerHTML = shown.length ? shown.map(s => `
      <section class="panel res-sec">
        <h2>${esc(s.title)}</h2>
        ${words.length ? '' : `<p class="hint">${esc(s.blurb)}</p>`}
        <div class="res-grid">
          ${s.groups.map(g => `
            <div class="res-group">
              <h3>${esc(g.title)} <span class="res-ch">Ch. ${g.ch === 2 ? 'Two' : 'One'}</span></h3>
              ${g.note ? `<p class="hint">${esc(g.note)}</p>` : ''}
              <ul class="res-list">${g.docs.map(link).join('')}</ul>
            </div>`).join('')}
        </div>
      </section>`).join('') : '<p class="hint">Nothing matches that search.</p>';

    for (const b of root.querySelectorAll('[data-sec]')) b.setAttribute('aria-pressed', String(!words.length && b.dataset.sec === sec));
    for (const b of root.querySelectorAll('[data-ch]')) b.setAttribute('aria-pressed', String(b.dataset.ch === ch));
  }

  root.innerHTML = `
    <div id="res-reader" hidden></div>
    <div id="res-list">
    <section class="panel res-top">
      <h2>Resources</h2>
      <p class="hint">Official rulebooks, campaign guides, investigator rules and taboo lists from Fantasy Flight Games. PDFs open right here in the app; web pages open in a new tab. Everything FFG has posted is also on their <a href="${SUPPORT}" target="_blank" rel="noopener">support page</a>.</p>
      <div class="chips res-tabs" role="group" aria-label="Section">
        ${SECTIONS.map(s => `<button class="chip-btn" data-sec="${s.id}">${esc(s.title)}</button>`).join('')}
      </div>
      <div class="res-filters">
        <div class="chips" role="group" aria-label="Chapter">
          <button class="chip-btn" data-ch="all">Both chapters</button>
          <button class="chip-btn" data-ch="2">Chapter Two</button>
          <button class="chip-btn" data-ch="1">Chapter One</button>
        </div>
        <label class="res-search"><span class="sr">Search resources</span>
          <input type="search" id="res-q" placeholder="Search, e.g. Carcosa or taboo">
        </label>
      </div>
    </section>
    <div id="res-body"></div>
    </div>`;

  root.addEventListener('click', e => {
    const s = e.target.closest('[data-sec]'), c = e.target.closest('[data-ch]');
    if (s) { sec = s.dataset.sec; store.set('res-sec', sec); q = ''; root.querySelector('#res-q').value = ''; render(); }
    if (c) { ch = c.dataset.ch; store.set('res-ch', ch); render(); }
  });
  root.querySelector('#res-q').addEventListener('input', e => { q = e.target.value; render(); });
  render();

  // Reader: #resources/<id> opens a PDF; going back (or the Back button) returns to the list.
  const reader = root.querySelector('#res-reader'), list = root.querySelector('#res-list');
  let close = null, listY = 0, fromList = false;
  function route() {
    const [view, id] = location.hash.slice(1).split('/');
    const doc = view === 'resources' && id ? PDFS.get(decodeURIComponent(id)) : null;
    if (close) { close(); close = null; }
    if (doc) {
      if (!list.hidden) listY = scrollY;
      list.hidden = true; reader.hidden = false;
      window.scrollTo({ top: 0 });
      close = openPdf(reader, doc, { esc, store, onClose: () => {
        if (fromList) history.back(); else location.hash = '#resources';
      } });
    } else {
      const wasOpen = list.hidden;
      reader.hidden = true; list.hidden = false;
      if (wasOpen && view === 'resources') requestAnimationFrame(() => window.scrollTo({ top: listY }));
    }
  }
  root.addEventListener('click', e => { if (e.target.closest('a[href^="#resources/"]')) fromList = true; });
  addEventListener('hashchange', () => { route(); if (!location.hash.startsWith('#resources/')) fromList = false; });
  route();
}

// For the link checker (scripts/check-resources.mjs).
export const ALL_LINKS = SECTIONS.flatMap(s => s.groups.flatMap(g => g.docs.map(d => d[1])));
