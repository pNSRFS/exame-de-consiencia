(function () {
  var area = document.getElementById('lista');
  var acoes = document.getElementById('acoes');
  var notas = document.getElementById('notas');
  var aviso = document.getElementById('aviso-copia');
  var marcados = Exame.lerMarcados();

  function el(tag, classe, texto) {
    var e = document.createElement(tag);
    if (classe) e.className = classe;
    if (texto) e.textContent = texto;
    return e;
  }

  function semInterrogacao(t) {
    return t.replace(/\s*\?+\s*$/, '');
  }

  function itensMarcados() {
    var todos = [];
    SECOES.forEach(function (secao) {
      secao.itens.forEach(function (it) {
        if (marcados.has(it[0])) todos.push(it);
      });
    });
    return todos;
  }

  function desenhar() {
    area.textContent = '';
    var lista = itensMarcados();

    if (lista.length) {
      var ul = el('ul', 'itens');
      lista.forEach(function (it) {
        var li = el('li');
        li.appendChild(el('span', '', semInterrogacao(it[1])));
        var b = el('button', 'remover', '\u00d7');
        b.type = 'button';
        b.setAttribute('aria-label', 'Tirar da lista: ' + semInterrogacao(it[1]));
        b.addEventListener('click', function () {
          marcados.delete(it[0]);
          Exame.salvarMarcados(marcados);
          desenhar();
        });
        li.appendChild(b);
        ul.appendChild(li);
      });
      area.appendChild(ul);
    } else {
      var v = el('div', 'vazio');
      v.appendChild(el('p', '', 'Sua lista está vazia. Volte ao exame e marque o que se aplica a você.'));
      var a = el('a', 'btn', 'Ir para o exame');
      a.href = 'index.html';
      v.appendChild(a);
      area.appendChild(v);
    }
    acoes.hidden = lista.length === 0 && !notas.value.trim();
  }

  function textoParaCopiar() {
    var linhas = ['Meus pecados', ''];
    itensMarcados().forEach(function (it) { linhas.push('- ' + semInterrogacao(it[1])); });
    if (notas.value.trim()) {
      linhas.push('');
      linhas.push('Outros');
      linhas.push(notas.value.trim());
    }
    return linhas.join('\n').trim();
  }

  function copiar() {
    var texto = textoParaCopiar();
    function ok() {
      aviso.textContent = 'Lista copiada.';
      setTimeout(function () { aviso.textContent = ''; }, 2500);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(texto).then(ok, function () {
        aviso.textContent = 'Não consegui copiar. Use Imprimir ou selecione o texto na tela.';
      });
    } else {
      var t = document.createElement('textarea');
      t.value = texto; document.body.appendChild(t); t.select();
      try { document.execCommand('copy'); ok(); } catch (e) { aviso.textContent = 'Não consegui copiar.'; }
      document.body.removeChild(t);
    }
  }

  notas.value = Exame.lerNotas();
  notas.addEventListener('input', function () { Exame.salvarNotas(notas.value); });
  document.getElementById('copiar').addEventListener('click', copiar);
  document.getElementById('imprimir').addEventListener('click', function () { window.print(); });

  var contricoes = document.querySelectorAll('details[data-contricao]');
  contricoes.forEach(function (d) {
    d.addEventListener('toggle', function () {
      if (!d.open) return;
      contricoes.forEach(function (o) { if (o !== d) o.open = false; });
    });
  });

  desenhar();
})();