/* 19/12/2026 (Claude): o quadro da Copa ocupa exatamente o espaço livre da tela, no celular e no PC
   (abaixo do topo do site quando ele fica preso na tela, acima do mini player da rádio), e a página rola até
   ele quando a pessoa entra na Copa. Mede DEPOIS de rolar: em algumas larguras o topo rola junto, em outras fica. */
(function () {
  'use strict';
  var HASHES = ['#copa', '#copa-pagina', '#copa-inscricao'];
  function cobreEmCima() {
    var t = document.querySelector('.topo');
    return t ? Math.max(0, Math.min(t.getBoundingClientRect().bottom, window.innerHeight / 3)) : 0;
  }
  function cobreEmBaixo() {
    var e = document.querySelector('.mini-radio');
    if (!e || getComputedStyle(e).position !== 'fixed') return 0;
    var r = e.getBoundingClientRect();
    return r.height > 0 && r.width > 0 && r.top < window.innerHeight ? window.innerHeight - r.top : 0;
  }
  function ajustar(rolar) {
    var quadro = document.querySelector('.copa-quadro'), sec = document.getElementById('copa-pagina');
    if (!quadro || !sec || sec.hidden) return;
    if (rolar) {
      window.scrollTo({ top: Math.max(0, Math.round(quadro.getBoundingClientRect().top + window.scrollY - 8)), behavior: 'auto' });
      var cobre = cobreEmCima();
      if (cobre) window.scrollBy({ top: -Math.round(cobre), behavior: 'auto' });
    }
    var livre = window.innerHeight - cobreEmCima() - cobreEmBaixo() - 16;
    quadro.style.height = Math.max(480, Math.round(livre)) + 'px';
  }
  function naCopa() { return HASHES.indexOf(location.hash) !== -1; }
  window.addEventListener('hashchange', function () {
    if (naCopa()) requestAnimationFrame(function () { requestAnimationFrame(function () { ajustar(true); }); });
  });
  window.addEventListener('resize', function () { ajustar(false); });
  function inicio() { ajustar(naCopa()); }
  if (document.readyState === 'complete') inicio(); else window.addEventListener('load', inicio);
})();
