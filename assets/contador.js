/* Contador de cliques (GoatCounter). Painel: https://atacadaodosmoveis.goatcounter.com */
(function(){
  function slug(s){
    return String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '')
      .toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  }
  // Em que parte da página foi o clique
  function onde(el){
    if (el.closest('#fab')) return 'botao-flutuante';
    if (el.closest('.mbar')) return 'barra-celular';
    if (el.closest('#televendas')) return 'painel-televendas';
    if (el.closest('#ambientes')) return 'ambientes';
    var loja = el.closest('.store-card');
    if (loja) return 'loja-' + slug(loja.getAttribute('data-city'));
    var setor = el.closest('.dept[id]');
    if (setor) return setor.id;
    if (el.closest('#instagram')) return 'secao-instagram';
    if (el.closest('.topbar')) return 'menu';
    if (el.closest('footer')) return 'rodape';
    return 'pagina';
  }
  function tipo(el){
    if (el.classList.contains('copy-btn')) return 'copiar-email';
    var h = el.getAttribute('href') || '';
    if (/wa\.me|whatsapp\.com/.test(h)) return 'whatsapp';
    if (/^tel:/.test(h)) return 'ligar';
    if (/^mailto:/.test(h)) return 'email';
    if (/google\.[^\/]+\/maps|maps\.app|maps\.google/.test(h)) return 'como-chegar';
    var ig = h.match(/instagram\.com\/([^\/?#]+)/);
    if (ig) return 'instagram-' + ig[1];
    if (/10-mandamentos\.pdf/.test(h)) return 'baixar-pdf-mandamentos';
    if (/mandamentos\.html/.test(h)) return 'abrir-mandamentos';
    return null;
  }
  document.addEventListener('click', function(e){
    var el = e.target.closest && e.target.closest('a, .copy-btn');
    if (!el) return;
    var t = tipo(el);
    if (!t) return;
    var gc = window.goatcounter;
    if (!gc || !gc.count) return;
    try {
      gc.count({ path: 'clique-' + t + '/' + onde(el), title: (el.textContent || '').trim().slice(0, 80), event: true });
    } catch (err) {}
  }, true);
})();
