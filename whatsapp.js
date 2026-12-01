/* FenImprese Valle d'Aosta — pulsante WhatsApp flottante
   Apre una chat (vuota) verso il numero dell'associazione. */
(function () {
  var PHONE = '393270006316'; // 327 0006316 in formato internazionale, senza + e spazi

  var css = ''
    + '#wa-fab{position:fixed;right:20px;bottom:20px;z-index:9999;width:60px;height:60px;border-radius:50%;'
    + 'background:#25D366;display:flex;align-items:center;justify-content:center;text-decoration:none;'
    + 'box-shadow:0 10px 26px -6px rgba(0,0,0,.35);opacity:0;transform:translateY(16px) scale(.85);'
    + 'transition:opacity .4s ease,transform .4s ease,box-shadow .2s ease}'
    + '#wa-fab.wa-show{opacity:1;transform:none}'
    + '#wa-fab:hover{transform:translateY(-3px);box-shadow:0 16px 30px -8px rgba(0,0,0,.4)}'
    + '#wa-fab svg{width:34px;height:34px;fill:#fff;position:relative;z-index:1}'
    + '#wa-fab::after{content:"";position:absolute;inset:0;border-radius:50%;animation:wa-pulse 2.4s infinite}'
    + '#wa-fab .wa-tip{position:absolute;right:72px;background:#111a33;color:#fff;'
    + "font-family:'Poppins',system-ui,sans-serif;font-weight:500;font-size:.85rem;white-space:nowrap;"
    + 'padding:8px 13px;border-radius:10px;opacity:0;pointer-events:none;transition:opacity .2s ease;'
    + 'box-shadow:0 8px 20px -10px rgba(0,0,0,.5)}'
    + '#wa-fab:hover .wa-tip{opacity:1}'
    + '@keyframes wa-pulse{0%{box-shadow:0 0 0 0 rgba(37,211,102,.55)}'
    + '70%{box-shadow:0 0 0 16px rgba(37,211,102,0)}100%{box-shadow:0 0 0 0 rgba(37,211,102,0)}}'
    + '@media(max-width:600px){#wa-fab{right:16px;bottom:16px;width:56px;height:56px}#wa-fab .wa-tip{display:none}}'
    + '@media(prefers-reduced-motion:reduce){#wa-fab::after{animation:none}#wa-fab{transition:opacity .4s ease}}';

  var icon = '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 .396C7.164.396.001 7.56.001'
    + ' 16.396c0 2.892.756 5.656 2.191 8.112L0 32l7.68-2.155a15.9 15.9 0 0 0 8.32 2.318h.007c8.835 0'
    + ' 15.998-7.163 15.998-15.999C31.999 7.56 24.836.396 16 .396zm0 29.2h-.006a13.2 13.2 0 0'
    + ' 1-6.72-1.84l-.482-.287-4.558 1.28 1.216-4.444-.314-.513a13.18 13.18 0 0 1-2.02-7.04c.002-7.29'
    + ' 5.933-13.22 13.23-13.22 3.532 0 6.85 1.377 9.35 3.877a13.14 13.14 0 0 1 3.872 9.35c-.003'
    + ' 7.29-5.934 13.237-13.23 13.237zm7.253-9.9c-.397-.2-2.35-1.16-2.714-1.293-.364-.133-.629-.2-.894.2'
    + '-.265.397-1.026 1.293-1.258 1.558-.232.265-.464.298-.861.099-.397-.2-1.676-.618-3.193-1.97-1.18-1.052'
    + '-1.977-2.352-2.209-2.75-.232-.397-.025-.612.174-.81.179-.178.397-.464.596-.696.199-.232.265-.397.397'
    + '-.662.133-.265.066-.497-.033-.696-.099-.2-.894-2.156-1.225-2.952-.323-.775-.651-.67-.894-.683l-.762'
    + '-.013c-.265 0-.695.099-1.059.497-.364.397-1.39 1.359-1.39 3.315 0 1.956 1.423 3.846 1.622'
    + ' 4.111.199.265 2.8 4.276 6.783 5.996.948.409 1.688.653 2.265.836.952.302 1.818.26 2.503.158.763'
    + '-.114 2.35-.961 2.682-1.889.331-.928.331-1.723.232-1.889-.099-.165-.364-.265-.761-.464z"/></svg>';

  function mount() {
    var style = document.createElement('style');
    style.textContent = css;
    document.head.appendChild(style);

    var a = document.createElement('a');
    a.id = 'wa-fab';
    a.href = 'https://wa.me/' + PHONE;
    a.target = '_blank';
    a.rel = 'noopener';
    a.setAttribute('aria-label', 'Scrivici su WhatsApp');
    a.innerHTML = '<span class="wa-tip">Scrivici su WhatsApp</span>' + icon;
    document.body.appendChild(a);

    setTimeout(function () { a.classList.add('wa-show'); }, 700);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mount);
  } else {
    mount();
  }
})();
