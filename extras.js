// Cartões, exercícios, trilha de Libras, testes e backup. Usa a mesma chave 'planner'.
try{const o=localStorage.getItem('planner');if(o&&!localStorage.getItem('planner-antes-v4'))localStorage.setItem('planner-antes-v4',o)}catch(e){}
const LB=[
['Introdução à Libras','História|Comunidade surda|Cultura surda|Conceitos fundamentais'],
['Vocabulário básico','Alfabeto manual|Números|Cumprimentos e sinal pessoal|Apresentações|Calendário e horas|Expressões cotidianas'],
['Comunicação cotidiana','Família e rotina|Cores, lugares e alimentos|Sentimentos|Verbos do cotidiano|Compras e transporte|Sinais de viagem'],
['Estrutura linguística','Configuração de mãos|Ponto de articulação|Movimento|Orientação|Expressões faciais|Negação|Uso do espaço|Classificadores|Marcação de tempo|Verbos direcionais'],
['Compreensão e conversação','Frases e perguntas simples|Perguntas: quem, onde, quando|Contar uma história curta|Conversar com pessoas surdas|Atendimento a passageiros surdos|Narrar uma experiência'],
['Aprofundamento','Narrativas longas|Variações regionais|Cultura e identidade surda|Debater temas atuais|Registro formal|Noções de interpretação']
].map(([n,t])=>({n,t:t.split('|')}));
const esc=x=>String(x??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const oldFix=fix;fix=function(){oldFix();S.cards=S.cards||[];S.ov=S.ov||{};S.hist=S.hist||[];S.tests=S.tests||[];S.lb=S.lb??Math.min(S.lv[4]||0,5)};fix();
const oList=list,oDone=done,oBar=bar;
list=(i,v)=>i==4?LB[S.lb].t:oList(i,v);
done=(i,t)=>i!=4?oDone(i,t):S.ck['lb|'+t]??([0,1,2,3,4].some(v=>S.ck['4|'+v+'|'+t])||!!S.ck[O[4]+t]);
const frac=()=>{const a=LB[S.lb].t;return[a.filter(t=>done(4,t)).length,a.length]};
bar=i=>{if(i!=4)return oBar(i);const[n,m]=frac();return `<progress max="${m}" value="${n}"></progress><small>${n} de ${m} temas, etapa ${S.lb+1}: ${LB[S.lb].n}</small>`};
const stage=()=>sel('Etapa de Libras',S.lb,LB.map((e,i)=>[i,(i+1)+'. '+e.n]),'data-z="st"');
const lbBox=()=>`<div class="box"><h3>${G[4]} Libras</h3>${stage()}${bar(4)}<p>Trilha própria, sem estimativa de horas por nível.</p></div>`;
const fontes=`<p>Veja os sinais com sinalizantes: <a href="https://www.gov.br/ines/pt-br/" target="_blank" rel="noopener">INES (Dicionário de Libras)</a> e <a href="https://www.youtube.com/channel/UC5_pj3siD4_H9dSBcwI96vQ" target="_blank" rel="noopener">TV INES</a>. Para rever um vídeo aqui, crie um cartão com o link do YouTube.</p>`;
const conteudo=V[2];V[2]=()=>lang!=4?conteudo():`<h2>Trilha de Libras</h2>${chips()}<div class="box">${stage()} ${bar(4)}${fontes}${LB[S.lb].t.map(t=>box('lb|'+t,t,done(4,t))).join('')}</div>`;

// Exercícios
let qi=0,ans='',res=null,qk='';
V[3]=()=>{const v=lang==4?S.lb:S.lv[lang],qs=BANCO.filter(x=>x.l==lang&&x.v==v),k=lang+'|'+v;if(k!=qk){qk=k;qi=0;ans='';res=null}
const q=qs[qi%qs.length],last={};S.hist.forEach(h=>last[h.id]=h.ok);const ok=qs.filter(x=>last[x.id]).length;
const old=(lang==4?XL:X)[v];
return `<h2>Exercícios</h2>${chips()}<div class="box">${lang==4?stage():level(lang)}<p><small>${ok} de ${qs.length} acertadas. ${ok==qs.length?'Etapa dominada: avance quando quiser.':''}</small></p>
<p class="tag">${q.t}</p><h3>${esc(q.q)}</h3>${q.o?[...q.o].sort().map(o=>`<p><button data-z="op" data-v="${esc(o)}" class="${ans==o?'on':''}">${esc(o)}</button></p>`).join(''):`<input data-i="ans" value="${esc(ans)}" placeholder="Sua resposta" autocapitalize="off">`}
<p><button data-z="resp">Responder</button> <button data-z="next">Próxima</button></p>${res===null?'':`<p role="status"><b>${res===''?'Escolha ou escreva uma resposta.':res?'✅ Correto.':'❌ Resposta certa: '+esc(q.a.split('/')[0])+'.'}</b> ${res===''?'':esc(q.e)}</p>`}</div>
${lang==4?`<div class="box"><h3>Reconhecimento de sinais</h3>${fontes}<small>Nos cartões com vídeo, assista, diga o significado e só então revele.</small></div>`:''}
<div class="box"><h3>Treinos práticos</h3>${old.map((t,j)=>box('x'+lang+'|'+v+'|'+j,t)).join('')}<textarea data-tx="${lang}" placeholder="Meu caderno de bordo">${esc(S.tx[lang])}</textarea></div>${cartoes()}`};
const norm=x=>x.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'');

// Cartões
let ed=null,cat='',vis={},form={};
const fixos=()=>Q.flatMap((a,l)=>a.map(([q,r],j)=>({id:'b'+l+'-'+j,lang:l,cat:l==4?'Conceitos':'Viagem',q,a:r})));
const all=()=>[...fixos().filter(c=>!S.ov[c.id]?.del).map(c=>({...c,...S.ov[c.id]})),...S.cards];
const yt=u=>(String(u||'').match(/(?:youtu\.be\/|[?&]v=|shorts\/|embed\/)([\w-]{11})/)||[])[1];
function cartoes(){const mine=all().filter(c=>c.lang==lang),cats=[...new Set(mine.map(c=>c.cat))];if(!cats.includes(cat))cat='';
const f=(k,p)=>`<p><input data-i="${k}" value="${esc(form[k])}" placeholder="${p}" aria-label="${p}"></p>`;
return `<div class="box"><h3>Cartões rápidos</h3><p><button data-z="new" class="on">+ Adicionar cartão</button></p>
${ed===null?'':`<div class="box"><h3>${ed?'Editar cartão':'Novo cartão'}</h3><p>${sel('Idioma',form.lang,L.map((l,i)=>[i,l]),'data-z="flang"')}</p>${f('cat','Categoria ou tema')}${f('q','Frente: pergunta, palavra ou expressão')}${f('a','Verso: resposta ou tradução')}${f('v','Link de vídeo do YouTube (opcional)')}<button data-z="ok">Salvar cartão</button> <button data-z="no">Cancelar</button> <small id="cm"></small></div>`}
${sel('Categoria',esc(cat),[['','Todas as categorias'],...cats.map(c=>[esc(c),esc(c)])],'data-z="cat"')}
<div class="g">${mine.filter(c=>!cat||c.cat==cat).map(c=>`<div class="box"><small>${esc(c.cat)}</small>${yt(c.v)?`<iframe src="https://www.youtube-nocookie.com/embed/${yt(c.v)}" title="Vídeo do sinal" style="width:100%;aspect-ratio:16/9;border:0" allowfullscreen></iframe>`:''}<p><button data-z="flip" data-v="${c.id}" style="width:100%">${esc(vis[c.id]?c.a:c.q||'▶ Qual é o sinal? Revelar')}</button></p><button data-z="edit" data-v="${c.id}">Editar</button> <button data-z="del" data-v="${c.id}">Excluir</button></div>`).join('')||'<p>Nenhum cartão aqui ainda. Toque em Adicionar cartão.</p>'}</div>
${Object.values(S.ov).some(o=>o.del)?'<p><button data-z="undel">Recuperar cartões originais excluídos</button></p>':''}</div>`}

// Testes e materiais
const mat=V[4];V[4]=()=>{let h=mat();if(lang==4)h=h.replace(/Seu momento \(nível [^)]*\)/,'Seu momento');
return h+`<div class="box"><h3>Meus testes de nível</h3><p><input data-i="tn" value="${esc(form.tn)}" placeholder="Nome do teste"> <input data-i="tr" value="${esc(form.tr)}" placeholder="Resultado"> <button data-z="tadd">Registrar</button></p>${S.tests.map((t,i)=>t.l!=lang?'':`<p>${esc(t.d)}: ${esc(t.n)}, ${esc(t.r)} <button data-z="tdel" data-v="${i}">Excluir</button></p>`).join('')}</div>`};

// Backup
let pend=null,msg='',paste='';
const resumo=n=>`${(n.cards||[]).length} cartões criados, ${Object.values(n.ck||{}).filter(Boolean).length} itens concluídos, ${(n.P||[]).flat().length} blocos na agenda, ${(n.hist||[]).length} respostas, ${(n.tests||[]).length} testes`;
const when=d=>d?new Date(d).toLocaleString('pt-BR'):'nenhum registrado';
V[5]=()=>`<h2>Backup e segurança dos dados</h2><div class="box"><p>Seus dados ficam só neste navegador. Salvar automaticamente não protege: limpar o navegador, trocar de aparelho ou reinstalar pode apagá-los. Faça backup toda semana e antes de atualizações. Não há cópia automática na nuvem.</p><p><b>Último backup:</b> ${when(S.bkAt)}</p><p><button data-z="exp" class="on">Criar backup</button> <small>Baixa um arquivo com seus dados.</small></p><p><label>Restaurar backup: <input type="file" data-z="file" accept=".json,.txt,application/json"></label><small>Escolha o arquivo; nada muda antes de você confirmar.</small></p><p role="status"><b>${msg}</b></p>
${pend?`<div class="box"><p><b>Atenção: restaurar substitui os dados atuais.</b></p><p>Arquivo criado em: ${when(pend.bkAt)}<br>No arquivo: ${resumo(pend)}<br>Neste aparelho: ${resumo(S)}</p><button data-z="exp">Salvar os atuais antes</button> <button data-z="rest">Confirmar restauração</button> <button data-z="cancel">Cancelar</button></div>`:''}
<p><small>O arquivo costuma ir para a pasta Downloads (no iPhone, app Arquivos). Guarde uma cópia em local seguro, como um serviço de armazenamento ou seu e-mail.</small></p></div>
<div class="box"><h3>Como criar</h3><ol><li>Toque em ⚙️ no topo.</li><li>Entre em "Backup e segurança dos dados".</li><li>Toque em "Criar backup".</li><li>Aguarde o arquivo.</li><li>Salve no aparelho ou onde preferir.</li><li>Guarde para recuperar seus dados.</li></ol><h3>Como restaurar</h3><ol><li>Toque em ⚙️ no topo.</li><li>Entre em "Backup e segurança dos dados".</li><li>Em "Restaurar backup", toque no seletor.</li><li>Escolha o arquivo salvo.</li><li>Confira as informações.</li><li>Confirme a restauração.</li><li>Verifique cartões, progresso e agenda.</li></ol></div>
<details class="box"><summary>Tenho um backup antigo em texto</summary><textarea data-i="paste">${esc(paste)}</textarea><button data-z="text">Conferir texto</button></details>`;
function load(t){try{const n=JSON.parse(t);if(!n||typeof n.ck!='object'||(n.P&&n.P.length!=7)||(n.cards&&!Array.isArray(n.cards)))throw 0;pend=n;msg=''}catch(e){pend=null;msg='Este não é um backup válido do planner. Nada foi alterado.'}draw()}

document.querySelector('header').insertAdjacentHTML('beforeend','<p><button data-t="5">⚙️ Backup e segurança dos dados</button></p>');
document.addEventListener('click',e=>{const b=e.target.closest('[data-z]');if(!b||b.tagName!='BUTTON')return;const z=b.dataset.z,v=b.dataset.v,find=()=>all().find(c=>c.id==v);
const cur=()=>{const a=BANCO.filter(x=>x.l==lang&&x.v==(lang==4?S.lb:S.lv[lang]));return a[qi%a.length]};
if(z=='op'){ans=v;res=null}
else if(z=='next'){qi++;ans='';res=null}
else if(z=='resp'){const q=cur();if(!ans.trim())res='';else{res=q.a.split('/').some(a=>norm(a)==norm(ans));S.hist.push({d:new Date().toISOString(),id:q.id,ok:res,r:ans});S.hist=S.hist.slice(-1000);save()}}
else if(z=='new'){ed='';form={lang,cat:'',q:'',a:'',v:''}}
else if(z=='edit'){ed=v;form={...find()}}
else if(z=='no')ed=null;
else if(z=='ok'){const c={lang:+form.lang,cat:(form.cat||'').trim()||'Geral',q:(form.q||'').trim(),a:(form.a||'').trim(),v:(form.v||'').trim()};
if(!c.a||(!c.q&&!yt(c.v))){$('cm').textContent='Preencha a frente (ou um vídeo) e o verso.';return}
if(c.v&&!yt(c.v)){$('cm').textContent='Use um link de vídeo do YouTube.';return}
if(!ed)S.cards.push({...c,id:'c'+Date.now()});else if(ed[0]=='b')S.ov[ed]=c;else S.cards=S.cards.map(x=>x.id==ed?{...c,id:ed}:x);
lang=c.lang;cat='';ed=null;save()}
else if(z=='del'){if(!confirm('Excluir o cartão "'+(find().q||find().a)+'"?'))return;if(v[0]=='b')S.ov[v]={del:true};else S.cards=S.cards.filter(c=>c.id!=v);save()}
else if(z=='undel'){for(const k in S.ov)if(S.ov[k].del)delete S.ov[k];save()}
else if(z=='flip')vis[v]=!vis[v];
else if(z=='tadd'){if(!form.tn||!form.tr)return;S.tests.push({l:lang,n:form.tn,r:form.tr,d:new Date().toLocaleDateString('pt-BR')});form.tn=form.tr='';save()}
else if(z=='tdel'){if(!confirm('Excluir este registro?'))return;S.tests.splice(+v,1);save()}
else if(z=='exp'){try{const at=new Date().toISOString(),a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify({...S,bkAt:at})],{type:'application/json'}));a.download='planner-backup-'+at.slice(0,16).replace(':','h')+'.json';document.body.append(a);a.click();a.remove();S.bkAt=at;save();msg='Backup criado. Confira se o arquivo apareceu nos downloads.'}catch(x){msg='Não foi possível criar o backup. Tente em outro navegador.'}}
else if(z=='text'){load(paste);return}
else if(z=='cancel'){pend=null;msg='Restauração cancelada.'}
else if(z=='rest'){S=pend;fix();pend=null;msg='Dados restaurados. Confira cartões, progresso e agenda.';save()}
draw()});
document.addEventListener('input',e=>{const k=e.target.dataset.i;if(!k)return;if(k=='ans'){ans=e.target.value;res=null}else if(k=='paste')paste=e.target.value;else form[k]=e.target.value});
document.addEventListener('change',e=>{const t=e.target,z=t.dataset.z;if(z=='st'){S.lb=+t.value;save()}else if(z=='cat')cat=t.value;else if(z=='flang'){form.lang=+t.value;return}else if(z=='file'){const f=t.files[0];if(f)f.text().then(load,()=>{msg='Não consegui ler o arquivo.';draw()});return}else return;draw()});
draw();
