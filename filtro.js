(function(){
  var lista=document.getElementById('lista'); if(!lista) return;
  var rows=[].slice.call(lista.querySelectorAll('.row'));
  var meses=[].slice.call(lista.querySelectorAll('.mes'));
  var q=document.getElementById('f-q'), uf=document.getElementById('f-uf');
  var cont=document.getElementById('contagem'), vazio=document.getElementById('vazio'), limpar=document.getElementById('limpar');
  var st={q:'',quando:'',mod:'',uf:''};
  function norm(s){return (s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();}
  function iso(d){return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2);}
  function mais(d,n){var x=new Date(d);x.setDate(x.getDate()+n);return x;}
  var hoje=new Date(); hoje.setHours(12,0,0,0);
  var dow=hoje.getDay();
  // Fim de semana: o sábado e o domingo que vêm (ou este, se já é sábado/domingo).
  var fdsIni=dow===0?hoje:mais(hoje,6-dow), fdsFim=dow===0?hoje:mais(fdsIni,1);
  var janelas={fds:[iso(fdsIni),iso(fdsFim)],'30':[iso(hoje),iso(mais(hoje,30))]};
  function passa(li,ign){
    var d=li.dataset;
    if(ign!=='q'&&st.q){var t=norm(st.q).split(' ');for(var i=0;i<t.length;i++){if(d.b.indexOf(t[i])<0)return false;}}
    if(ign!=='quando'&&st.quando){var j=janelas[st.quando];if(!(d.d<=j[1]&&d.f>=j[0]))return false;}
    if(ign!=='mod'&&st.mod&&('|'+d.m+'|').indexOf('|'+st.mod+'|')<0)return false;
    if(ign!=='uf'&&st.uf&&d.uf!==st.uf)return false;
    return true;
  }
  function contar(campo,valor){var s=st[campo];st[campo]=valor;var n=0;rows.forEach(function(li){if(passa(li))n++;});st[campo]=s;return n;}
  function marcar(){
    document.querySelectorAll('.chip[data-quando]').forEach(function(b){b.classList.toggle('on',b.dataset.quando===st.quando);if(b.dataset.quando){var n=contar('quando',b.dataset.quando);var s=b.querySelector('small')||b.appendChild(document.createElement('small'));s.textContent=n;}});
    document.querySelectorAll('.chip[data-mod]').forEach(function(b){b.classList.toggle('on',b.dataset.mod===st.mod);if(b.dataset.mod){var n=contar('mod',b.dataset.mod);var s=b.querySelector('small')||b.appendChild(document.createElement('small'));s.textContent=n;}});
    document.querySelectorAll('[data-atalho]').forEach(function(a){var n=0;var s=st.quando;st.quando=a.dataset.atalho;var keep={q:st.q,mod:st.mod,uf:st.uf};st.q='';st.mod='';st.uf='';rows.forEach(function(li){if(passa(li))n++;});st.q=keep.q;st.mod=keep.mod;st.uf=keep.uf;st.quando=s;var e=a.querySelector('small')||a.appendChild(document.createElement('small'));e.textContent=n;});
  }
  function aplicar(salvar){
    var n=0;
    rows.forEach(function(li){var ok=passa(li);li.hidden=!ok;if(ok)n++;});
    meses.forEach(function(m){var vis=m.querySelectorAll('.row:not([hidden])').length;m.hidden=!vis;var s=m.querySelector('.mes-t small');if(s)s.textContent=vis;});
    cont.textContent=n+(n===1?' prova':' provas');
    vazio.hidden=n>0;
    var ativo=!!(st.q||st.quando||st.mod||st.uf);
    limpar.hidden=!ativo;
    marcar();
    if(salvar){var p=new URLSearchParams();['q','quando','mod','uf'].forEach(function(k){if(st[k])p.set(k,st[k]);});var u=location.pathname+(p.toString()?'?'+p:'')+location.hash;history.replaceState(null,'',u);}
  }
  var url=new URLSearchParams(location.search);
  ['q','quando','mod','uf'].forEach(function(k){st[k]=url.get(k)||'';});
  if(q)q.value=st.q; if(uf)uf.value=st.uf;
  if(q){q.addEventListener('input',function(){st.q=q.value;aplicar(true);});
    q.form.addEventListener('submit',function(ev){ev.preventDefault();st.q=q.value;aplicar(true);document.getElementById('provas').scrollIntoView();});}
  if(uf)uf.addEventListener('change',function(){st.uf=uf.value;aplicar(true);});
  document.addEventListener('click',function(ev){
    var b=ev.target.closest('.chip');
    if(b){if('quando' in b.dataset)st.quando=b.dataset.quando;if('mod' in b.dataset)st.mod=b.dataset.mod;aplicar(true);return;}
    var a=ev.target.closest('.atalhos a');
    if(a){ev.preventDefault();var p=new URLSearchParams(a.getAttribute('href').split('#')[0].slice(1));st.quando=p.get('quando')||'';st.mod=p.get('mod')||'';st.q='';st.uf='';if(q)q.value='';if(uf)uf.value='';aplicar(true);document.getElementById('provas').scrollIntoView();return;}
    if(ev.target.id==='limpar'||ev.target.id==='limpar2'){st={q:'',quando:'',mod:'',uf:''};if(q)q.value='';if(uf)uf.value='';aplicar(true);}
  });
  aplicar(false);
  if(st.q||st.quando||st.mod||st.uf){document.getElementById('provas').scrollIntoView();}
  // Barra do app no celular: aparece depois da abertura, some perto do bloco do app.
  var barra=document.getElementById('barra-app'), app=document.getElementById('app');
  if(barra&&app){var f=function(){var y=window.scrollY,a=app.getBoundingClientRect().top;barra.classList.toggle('on',y>520&&a>window.innerHeight);};window.addEventListener('scroll',f,{passive:true});f();}
})();
