(function(){
  var q=document.getElementById('f-q'); if(!q) return;
  var sel={esporte:document.getElementById('f-esporte'),uf:document.getElementById('f-uf'),mes:document.getElementById('f-mes'),mod:document.getElementById('f-mod')};
  var itens=[].slice.call(document.querySelectorAll('#lista-provas .prova'));
  var grupos=[].slice.call(document.querySelectorAll('#lista-provas .mes'));
  var cont=document.getElementById('contagem'), vazio=document.getElementById('vazio');
  function norm(s){return (s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();}
  var url=new URLSearchParams(location.search); if(url.get('q')){q.value=url.get('q');}
  if(url.get('mod')&&sel.mod){sel.mod.value=url.get('mod');}
  function aplicar(){
    var termos=norm(q.value).split(' ').filter(Boolean), n=0;
    itens.forEach(function(li){
      var ok=termos.every(function(t){return li.dataset.busca.indexOf(t)>=0;});
      if(ok&&sel.esporte&&sel.esporte.value) ok=li.dataset.esporte===sel.esporte.value;
      if(ok&&sel.uf&&sel.uf.value) ok=li.dataset.uf===sel.uf.value;
      if(ok&&sel.mes&&sel.mes.value) ok=li.dataset.mes===sel.mes.value;
      if(ok&&sel.mod&&sel.mod.value) ok=li.dataset.busca.indexOf(sel.mod.value)>=0;
      li.hidden=!ok; if(ok) n++;
    });
    grupos.forEach(function(g){g.hidden=!g.querySelector('.prova:not([hidden])');});
    cont.textContent=n+(n===1?' prova':' provas'); vazio.hidden=n>0;
  }
  [q,sel.esporte,sel.uf,sel.mes,sel.mod].forEach(function(el){if(el){el.addEventListener('input',aplicar);el.addEventListener('change',aplicar);}});
  if(url.get('q')||url.get('mod')){aplicar(); document.getElementById('provas').scrollIntoView();}
})();
