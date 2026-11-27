(function () {
  var raiz = document.getElementById('mandamentos');
  var totalEl = document.getElementById('total');
  var btnLimpar = document.getElementById('limpar');
  var marcados = Exame.lerMarcados();

  function el(tag, classe, texto) {
    var e = document.createElement(tag);
    if (classe) e.className = classe;
    if (texto) e.textContent = texto;
    return e;
  }

  SECOES.forEach(function (secao, i) {
    var det = el('details', 'mandamento');
    det.dataset.indice = i;

    var sum = el('summary');
    sum.appendChild(el('span', 'num', secao.num));
    sum.appendChild(el('span', 'titulo', secao.titulo));
    var badge = el('span', 'contagem');
    badge.hidden = true;
    sum.appendChild(badge);
    det.appendChild(sum);

    var temMarcado = false;
    secao.itens.forEach(function (item) {
      var rotulo = el('label', 'pergunta');
      var cx = document.createElement('input');
      cx.type = 'checkbox';
      cx.value = item[0];
      if (marcados.has(item[0])) { cx.checked = true; temMarcado = true; }
      rotulo.appendChild(cx);
      rotulo.appendChild(el('span', '', item[1]));
      det.appendChild(rotulo);
    });

    det.open = true;
    raiz.appendChild(det);
  });

  function atualizar() {
    var total = 0;
    raiz.querySelectorAll('details').forEach(function (det) {
      var n = det.querySelectorAll('input:checked').length;
      var badge = det.querySelector('.contagem');
      badge.hidden = n === 0;
      badge.textContent = n === 1 ? '1 marcado' : n + ' marcados';
      total += n;
    });
    totalEl.textContent = total === 0 ? 'Nada marcado ainda' :
      total === 1 ? '1 item marcado' : total + ' itens marcados';
    btnLimpar.disabled = total === 0;
  }

  raiz.addEventListener('change', function (ev) {
    var cx = ev.target;
    if (!cx.matches('input[type="checkbox"]')) return;
    var id = Number(cx.value);
    if (cx.checked) marcados.add(id); else marcados.delete(id);
    Exame.salvarMarcados(marcados);
    atualizar();
  });

  btnLimpar.addEventListener('click', function () {
    if (!confirm('Desmarcar todos os itens do exame?')) return;
    marcados.clear();
    Exame.salvarMarcados(marcados);
    raiz.querySelectorAll('input:checked').forEach(function (cx) { cx.checked = false; });
    atualizar();
  });



  atualizar();
})();
