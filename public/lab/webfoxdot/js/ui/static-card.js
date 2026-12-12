// Welcome card for the static web build (scripts/build-pages.sh, <meta name="wfd-host"
// content="static">): who makes crashDot and how to support it. Shown when the page opens,
// closed with "play" / Escape / a click outside; "don't show again" is remembered.
// French when the browser is French, English otherwise.

const KEY = 'wfd-static-card-hidden';

const TEXT = {
    fr: {
        title: 'crashDot, version web',
        by: 'Développé par <a href="https://crashserver.fr" target="_blank" rel="noopener">Crash Server</a> et <a href="https://svdk.fr" target="_blank" rel="noopener">Svdk</a>.',
        open: 'Logiciel libre (<a href="./LICENSE.txt" target="_blank" rel="noopener">GPL-3.0 ou ultérieure</a>), basé sur SuperCollider et SuperSonic (<a href="./THIRD-PARTY-NOTICES.txt" target="_blank" rel="noopener">détails</a>).',
        support: 'Nous passons beaucoup de temps à le développer : si crashDot vous plaît, soutenez-nous.',
        solo: 'Cette version tourne seule dans votre navigateur ; les jams à plusieurs demandent la version complète.',
        supportBtn: '♥ Soutenir sur svdk.fr',
        play: 'Jouer',
        hide: 'Ne plus afficher',
    },
    en: {
        title: 'crashDot, web version',
        by: 'Developed by <a href="https://crashserver.fr" target="_blank" rel="noopener">Crash Server</a> and <a href="https://svdk.fr" target="_blank" rel="noopener">Svdk</a>.',
        open: 'Free software (<a href="./LICENSE.txt" target="_blank" rel="noopener">GPL-3.0 or later</a>), built on SuperCollider and SuperSonic (<a href="./THIRD-PARTY-NOTICES.txt" target="_blank" rel="noopener">details</a>).',
        support: 'We spend a lot of time developing it: if you like crashDot, please support us.',
        solo: 'This version runs on its own in your browser; multiplayer jams need the full version.',
        supportBtn: '♥ Support on svdk.fr',
        play: 'Play',
        hide: "Don't show again",
    },
};

export function showStaticCard({ force = false } = {}) {
    try { if (!force && localStorage.getItem(KEY) === '1') return; } catch (_) {}
    const t = TEXT[(navigator.language || '').toLowerCase().startsWith('fr') ? 'fr' : 'en'];

    const style = document.createElement('style');
    style.textContent = `
      #static-card-back { position: fixed; inset: 0; z-index: 10000; background: rgba(0,0,0,0.6);
        display: grid; place-items: center; padding: 16px; }
      #static-card { max-width: 440px; width: 100%; background: var(--bg-2); color: var(--text-1);
        border: 1px solid var(--green); box-shadow: 0 0 24px var(--glow); border-radius: 8px;
        padding: 20px 22px; font-family: inherit; font-size: 13px; line-height: 1.55; }
      #static-card h2 { margin: 0 0 10px; font-size: 17px; color: var(--green); }
      #static-card p { margin: 0 0 9px; font-size: 13px; color: var(--text-1); }
      #static-card a { color: var(--blue); }
      #static-card p.sc-solo { color: var(--text-2); font-size: 12px; }
      #static-card .sc-actions { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; margin-top: 14px; }
      #static-card .sc-support { text-decoration: none; color: var(--bg-1); background: var(--yellow);
        padding: 6px 12px; border-radius: 5px; font-weight: bold; }
      #static-card button { padding: 6px 14px; }
      #static-card label { margin-left: auto; color: var(--text-2); font-size: 12px; display: flex; gap: 5px; align-items: center; }
    `;
    const back = document.createElement('div');
    back.id = 'static-card-back';
    back.innerHTML = `
      <div id="static-card" role="dialog" aria-modal="true" aria-labelledby="static-card-title">
        <h2 id="static-card-title">${t.title}</h2>
        <p>${t.by}</p>
        <p>${t.open} ${t.support}</p>
        <p class="sc-solo">${t.solo}</p>
        <div class="sc-actions">
          <a class="sc-support" href="https://svdk.fr/about/#support" target="_blank" rel="noopener">${t.supportBtn}</a>
          <button type="button" class="sc-play">${t.play}</button>
          <label><input type="checkbox" class="sc-hide"> ${t.hide}</label>
        </div>
      </div>`;
    document.head.appendChild(style);
    document.body.appendChild(back);

    const close = () => {
        try { if (back.querySelector('.sc-hide').checked) localStorage.setItem(KEY, '1'); } catch (_) {}
        back.remove(); style.remove();
        document.removeEventListener('keydown', onKey, true);
    };
    // Escape closes the card without reaching the editor's own shortcuts.
    const onKey = (e) => { if (e.key === 'Escape') { e.stopPropagation(); close(); } };
    document.addEventListener('keydown', onKey, true);
    back.addEventListener('click', (e) => { if (e.target === back) close(); });
    back.querySelector('.sc-play').addEventListener('click', close);
    back.querySelector('.sc-play').focus();
}
