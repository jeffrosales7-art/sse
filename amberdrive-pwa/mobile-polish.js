/* Amber Drive mobile polish. Loaded by each page's Wix "Embed HTML" block.
   Mobile only (<=640px wide); desktop is untouched. Safe to load more than once. */
(function () {
  if (document.getElementById('ad-polish-css')) return;

  var css = [
    '@media (max-width:640px){',
    /* 1. Swipe rows: keep the first card on the page gutter instead of snapping flush to the screen edge. */
    ' .am-row{scroll-padding-inline:24px!important;scroll-snap-type:x mandatory}',
    /* 2. Stat strips as a compact 2x2 grid. */
    ' .ad-stats{display:grid!important;grid-template-columns:1fr 1fr!important;column-gap:20px!important}',
    ' .ad-stats>*{padding:18px 0!important;border-top:1px solid rgba(0,0,0,.12)}',
    ' .ad-stats>*:nth-child(-n+2){border-top:0}',
    ' .ad-stats>* > :first-child{font-size:30px!important;line-height:1.1}',
    /* 3. Primary buttons: full width, centered, comfortable tap height. */
    ' .ad-cta{width:100%!important;align-self:stretch!important;display:flex!important;flex-direction:column!important;align-items:stretch!important;gap:10px!important}',
    ' .ad-cta>a{width:100%!important;justify-content:center!important;text-align:center;box-sizing:border-box}',
    ' .ad-btn{width:100%!important;justify-content:center!important;text-align:center;box-sizing:border-box;white-space:nowrap}',
    /* 4. Wide banner photos read as thin strips on a phone: give them more height. */
    ' [style*="aspect-ratio: 21 / 9"]{aspect-ratio:4 / 3!important}',
    /* 5. Smooth touch feel. */
    ' a,button,summary{-webkit-tap-highlight-color:transparent}',
    ' a,button{transition:opacity .15s ease, transform .15s ease}',
    ' a:active,button:active{opacity:.8;transform:scale(.98)}',
    '}',
    '@media (max-width:640px) and (prefers-reduced-motion:reduce){a,button{transition:none}a:active,button:active{transform:none}}'
  ].join('\n');

  var style = document.createElement('style');
  style.id = 'ad-polish-css';
  style.textContent = css;
  (document.head || document.documentElement).appendChild(style);

  function tag() {
    if (window.innerWidth > 640) return;
    // Stat strips: a grid of 2-4 short items, each led by a big number or word.
    document.querySelectorAll('div').forEach(function (c) {
      var k = c.children;
      if (k.length < 3 || k.length > 4 || c.classList.contains('am-row')) return;
      if (getComputedStyle(c).display !== 'grid') return;
      for (var i = 0; i < k.length; i++) {
        var first = k[i].firstElementChild;
        if (!first || k[i].textContent.length > 80 || k[i].querySelector('img,a,h3,p')) return;
        if (parseFloat(getComputedStyle(first).fontSize) < 26) return;
      }
      if (k.length === 4) c.classList.add('ad-stats');
    });
    // Groups of 2+ solid/outline buttons (tall links with padding) become a full-width stack.
    document.querySelectorAll('div').forEach(function (c) {
      var k = [].slice.call(c.children);
      if (k.length < 2 || c.closest('.am-row')) return;
      var ok = k.every(function (a) {
        if (a.tagName !== 'A') return false;
        var s = getComputedStyle(a);
        var boxed = s.backgroundColor !== 'rgba(0, 0, 0, 0)' || parseFloat(s.borderLeftWidth) > 0;
        return boxed && parseFloat(s.minHeight) >= 44;
      });
      if (ok) c.classList.add('ad-cta');
    });
    // Single solid buttons (e.g. "Read alumni stories") that wrap onto two lines.
    document.querySelectorAll('a').forEach(function (a) {
      var cs = getComputedStyle(a);
      if (a.parentElement.classList.contains('ad-cta')) return;
      if (parseFloat(cs.minHeight) >= 44 && cs.backgroundColor !== 'rgba(0, 0, 0, 0)' && a.getBoundingClientRect().height > 60) a.classList.add('ad-btn');
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', tag);
  else tag();
})();
