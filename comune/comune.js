// Pezzi comuni di Scuola Lab: lo caricano tutte le app, dopo il loro script.
// Aggiunge in alto la barra per tornare alla vetrina e scrive il nome del sito
// dove l'app ha un elemento con data-sito. Il nome si cambia solo in app.json.
{
  let dir = location.pathname; if (!dir.endsWith('/')) dir = dir.slice(0, dir.lastIndexOf('/') + 1);
  const cartella = dir.split('/').filter(Boolean).pop() || '';
  const logo = '<svg viewBox="0 0 32 32" aria-hidden="true"><rect x="1" y="1" width="30" height="30" rx="9" fill="#ffb400"/><path d="M13 7h6M14 7v7l-6 10a2 2 0 0 0 2 3h12a2 2 0 0 0 2-3l-6-10V7" fill="none" stroke="#15181b" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><path d="M10.6 21h10.8l1.6 3H9z" fill="#15181b"/></svg>';
  const bar = document.createElement('nav');
  bar.className = 'ast-bar';
  bar.setAttribute('aria-label', 'Scuola Lab');
  bar.innerHTML = '<a href="../">' + logo + '<span>← <span data-sito>Scuola Lab</span>: tutte le app</span></a><span class="ast-r"><span class="ast-n"></span></span>';
  document.body.prepend(bar);
  fetch('../app.json', {cache: 'no-cache'}).then(r => r.ok ? r.json() : null).then(d => {
    if (!d) return;
    const nome = d.sito && d.sito.nome;
    if (nome) document.querySelectorAll('[data-sito]').forEach(e => { e.textContent = nome; });
    const a = (d.app || []).find(x => x.cartella === cartella);
    if (a) bar.querySelector('.ast-n').textContent = 'App ' + a.numero;
    const s = d.sito || {};
    const nlHref = /^https:\/\//.test(s.newsletter_form || '') ? '../#newsletter' : (/^https:\/\//.test(s.newsletter || '') ? s.newsletter : '');
    if (nlHref) {
      const nl = document.createElement('a');
      nl.className = 'ast-nl'; nl.href = nlHref; nl.textContent = 'Ricevi ' + (s.newsletter_nome || 'le nuove app');
      bar.querySelector('.ast-n').before(nl);
    }
  }).catch(() => {});
}
