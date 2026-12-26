/* Receitas por voz. Fonte: Livro de receitas do Wikilivros (pt.wikibooks.org), texto livre CC BY-SA. */
(function () {
'use strict';
var A = window.Assistente, $ = A.$, texto = A.texto, mostra = A.mostra;
var API = 'https://pt.wikibooks.org/w/api.php?format=json&origin=*&', BASE = 'Livro de receitas/';
var Escuta = window.SpeechRecognition || window.webkitSpeechRecognition;
function cria(tag, id, classe, conteudo) { var e = document.createElement(tag); if (id) { e.id = id; } if (classe) { e.className = classe; } if (conteudo) { e.textContent = conteudo; } return e; }
var estilo = cria('style', '', '', '#rCorpo h3 { font-size: 20px; margin: 22px 8px 8px; font-weight: 700; }#rCorpo p, #rCorpo li { font-size: 20px; line-height: 1.45; }#rCorpo p { margin: 0 8px 12px; }#rCorpo ul, #rCorpo ol { margin: 0 8px 12px; padding-left: 28px; }#rCorpo li { margin-bottom: 8px; }.fichas { margin: 0 8px 6px; }.fichas button { min-height: 44px; padding: 8px 16px; margin: 0 8px 8px 0; border-radius: 22px; font-size: 16px; font-weight: 600; background: #e0e0e6; color: #0060df; text-align: left; }.fichas .sim { background: #0060df; color: #fff; }.noite .fichas button { background: #2c2c2e; color: #409cff; }.noite .fichas .sim { background: #0a6ae0; color: #fff; }#rTitulo { font-size: 28px; line-height: 1.2; font-weight: 700; margin: 0 8px 14px; }#rCampo .campo.todo { width: 78%; }#rBuscar { position: absolute; right: 0; top: 0; height: 54px; padding: 0 16px; font-weight: 600; color: #0060df; }.noite #rBuscar { color: #409cff; }#rFonte a { color: inherit; }');
document.head.appendChild(estilo);
var botao = cria('button', 'abrirReceita', 'topoIcone');
botao.setAttribute('aria-label', 'Buscar receita');
botao.innerHTML = '<svg viewBox="0 0 24 24"><path d="M7 14.5a4 4 0 0 1-.6-7.9 5.8 5.8 0 0 1 11.2 0A4 4 0 0 1 17 14.5V20H7zM7 17h10"/></svg>';
$('relogio').appendChild(botao);
var janela = cria('div', 'jReceita', 'janela some');
janela.innerHTML = '<div class="miolo"><div class="topo"><button id="rLer" class="esq some">Ler em voz alta</button><h2>Receitas</h2><button id="rFechar" class="dirt">OK</button></div><form id="rCampo" class="grupo" action="#"><div class="linha"><input id="rTermo" class="campo todo" type="text" maxlength="80" autocomplete="off" autocorrect="off" placeholder="Fale ou digite a receita" aria-label="Nome da receita"><button id="rBuscar" type="submit">Buscar</button></div></form><p id="rAviso" class="nota"></p><div id="rOpcoes" class="fichas"></div><h3 id="rTitulo"></h3><div id="rPartes" class="fichas"></div><div id="rCorpo"></div><p id="rFonte" class="nota" style="margin-top:0"></p></div>';
document.body.appendChild(janela);
var vez = 0, espera = null, lendo = false, ouvido = null;

/* iPad antigo pode não aceitar a conexão do Wikilivros: aí o script do Google busca por ele. */
var peloScript = false;
function pede(url, fim) {
if (peloScript) {
if (!A.google()) { fim(null); return; }
A.chamaGoogle(A.google(), { acao: 'receita', caminho: url }, function (erro, itens, v) { fim(erro ? null : v); });
return;
}
var x = new XMLHttpRequest();
x.open('GET', API + url, true); x.timeout = 8000;
x.onload = function () { var v = null; try { v = JSON.parse(x.responseText); } catch (e) { v = null; } fim(v); };
x.onerror = x.ontimeout = function () { peloScript = true; pede(url, fim); };
x.send();
}
function simples(s) {
s = s.toLowerCase();
if (s.normalize) { s = s.normalize('NFD').replace(/[\u0300-\u036f]/g, ''); }
return s.replace(/[^a-z0-9à-ú]+/g, ' ').replace(/^ | $/g, '');
}
/* Tira "receita de", "como fazer" e acerta nomes que o livro escreve de outro jeito. */
function limpa(t) {
return t.replace(/["“”:?!.]/g, ' ').replace(/^\s*(alexa\s+)?(me\s+)?(buscar?|procurar?|quero|achar?|abrir?|mostrar?)\s+/i, '').replace(/^\s*(uma?\s+|a\s+)?receitas?\s+/i, '').replace(/^\s*como\s+(se\s+)?(fazer|faz|faço)\s+/i, '')
.replace(/^\s*(de|do|da|para|pra)\s+/i, '').replace(/\b(e?strogonof[ef]?|estrogonofe)\b/gi, 'strogonoff').replace(/\s+/g, ' ').replace(/^ | $/g, '');
}
function paraLer() { if (lendo) { window.speechSynthesis.cancel(); lendo = false; } texto('rLer', 'Ler em voz alta'); }
function limpaTela() {
paraLer(); mostra('rLer', false);
['rOpcoes', 'rTitulo', 'rPartes', 'rCorpo', 'rFonte'].forEach(function (i) { $(i).innerHTML = ''; });
}
function busca(falado) {
var esta = ++vez, termo = limpa(falado);
clearTimeout(espera); limpaTela();
if (!termo) { texto('rAviso', 'Diga o nome de um prato, como "bolo de cenoura".'); return; }
texto('rAviso', 'Procurando ' + termo + '…');
var palavras = termo.split(' ').filter(function (p) { return p.length > 2; });
var tentativas = ['intitle:"' + termo + '"', palavras.map(function (p) { return 'intitle:' + p; }).join(' '), termo];
(function tenta(n, semIA) {
if (n === 2 && !semIA) { criaIA(termo, function () { esta = ++vez; tenta(2, true); }); return; }
if (!tentativas[n]) { tentativas[n] = termo; }
pede('action=query&list=search&srlimit=8&srsearch=' + encodeURIComponent(tentativas[n] + ' prefix:' + BASE), function (v) {
if (esta !== vez) { return; }
if (!v) { texto('rAviso', 'Não consegui buscar receitas. Confira o Wi-Fi.'); return; }
var l = (v.query && v.query.search || []).map(function (r) { return r.title; }).filter(function (t) { return !/\/(Índice|Imprimir)/i.test(t); });
if (!l.length) {
if (n < 2) { tenta(n + 1); } else { texto('rAviso', 'Não achei "' + termo + '". Tente um nome mais simples, como "strogonoff" ou "pudim".'); }
return;
}
/* primeiro o nome igual; depois, o mais curto parecido fica com a busca */
var alvo = simples(termo), igual = l.filter(function (t) { return simples(t.slice(BASE.length)) === alvo; })[0];
if (igual) { l.splice(l.indexOf(igual), 1); l.unshift(igual); }
opcoes(l, n < 2 ? 0 : -1, termo);
});
})(0);
}
/* Prato que o livro não tem: o Gemini escreve, pelo script do Google. Vai só o nome do prato. */
function criaIA(termo, seNao) {
var esta = ++vez;
limpaTela(); texto('rAviso', 'Criando a receita de ' + termo + '… Leva alguns segundos.');
if (!A.google()) { seNao(); return; }
A.chamaGoogle(A.google(), { acao: 'receitaIA', termo: termo }, function (erro, itens, r) {
if (esta !== vez) { return; }
if (erro || !r || !r.ingredientes) { seNao(); return; }
texto('rAviso', ''); texto('rTitulo', r.titulo);
texto('rFonte', 'Receita criada por IA (Gemini), não testada. Confira tempos, quantidades e alergias antes de fazer.');
var b = [];
if (r.resumo) { b.push({ tipo: 'p', texto: r.resumo }); }
b.push({ tipo: 'h3', texto: 'Ingredientes' }, { tipo: 'ul', itens: r.ingredientes }, { tipo: 'h3', texto: 'Preparo' }, { tipo: 'ol', itens: r.preparo });
parte([{ blocos: b }], 0);
});
}
function opcoes(l, qual, termo) {
var c = $('rOpcoes');
c.innerHTML = '';
texto('rAviso', qual < 0 ? 'Não achei esse prato. Veja se alguma destas serve:' : l.length > 1 ? 'Achei ' + l.length + '. Toque para trocar:' : '');
if (l.length > 1 || qual < 0) {
l.forEach(function (t, i) {
var b = cria('button', '', i === qual ? 'sim' : '', t.slice(BASE.length).replace(/^\s+/, ''));
b.onclick = function () { opcoes(l, i, termo); };
c.appendChild(b);
});
}
if (qual >= 0 && A.google()) {
var ia = cria('button', '', '', 'Criar outra com IA');
ia.onclick = function () { criaIA(termo, function () { opcoes(l, qual, termo); texto('rAviso', 'A IA não respondeu agora. Tente de novo daqui a pouco.'); }); };
c.appendChild(ia);
}
if (qual >= 0) { abre(l[qual]); }
}
/* Aproveita só títulos, parágrafos e listas, como texto puro. */
function partes(html) {
var doc = new DOMParser().parseFromString(html.replace(/<li/g, ' <li'), 'text/html'), l = [], atual = { nome: '', blocos: [] }, i;
var lixo = doc.querySelectorAll('.b-nav, table, style, script, .toc, .noprint, sup.reference, .mw-editsection, .navbox, .catlinks');
for (i = 0; i < lixo.length; i++) { if (lixo[i].parentNode) { lixo[i].parentNode.removeChild(lixo[i]); } }
var nos = doc.querySelectorAll('h2, h3, h4, p, ul, ol, dl');
function t(n) { return n.textContent.replace(/\s+/g, ' ').replace(/^ | $/g, ''); }
for (i = 0; i < nos.length; i++) {
var n = nos[i], tag = n.tagName, s = t(n), pai = n.parentNode;
while (pai && !/^(LI|UL|OL|DL)$/.test(pai.tagName || '')) { pai = pai.parentNode; }
if (!s || pai) { continue; }
if (/^H\d$/.test(tag) && /^(ver também|ligações|referências|conteúdos|notas|veja)/i.test(s)) { break; }
if (tag === 'H2' && !/ingrediente|prepar|modo|dica|cobertura|recheio|massa|molho|rendimento|tempo|calda|servi/i.test(s)) {
if (atual.blocos.length) { l.push(atual); }
atual = { nome: s, blocos: [] };
} else if (tag === 'UL' || tag === 'OL') {
atual.blocos.push({ tipo: tag.toLowerCase(), itens: [].filter.call(n.children, function (x) { return x.tagName === 'LI'; }).map(t).filter(Boolean) });
} else { atual.blocos.push({ tipo: tag.charAt(0) === 'H' ? 'h3' : 'p', texto: s }); }
}
if (atual.blocos.length) { l.push(atual); }
var com = l.filter(function (p) { return p.blocos.some(function (b) { return b.itens && b.itens.length; }); });
return com.length ? com : l;
}
function abre(titulo) {
var esta = ++vez;
paraLer(); mostra('rLer', false);
$('rCorpo').innerHTML = $('rPartes').innerHTML = $('rFonte').innerHTML = '';
texto('rTitulo', titulo.slice(BASE.length).replace(/^\s+/, ''));
var p = $('rCorpo').appendChild(cria('p', '', '', 'Abrindo a receita…'));
pede('action=parse&prop=text&disableeditsection=1&disabletoc=1&redirects=1&page=' + encodeURIComponent(titulo), function (v) {
if (esta !== vez) { return; }
var l = v && v.parse ? partes(v.parse.text['*']) : [];
if (!l.length) { p.textContent = v ? 'Esta receita está vazia. Escolha outra acima.' : 'Não consegui abrir. Confira o Wi-Fi e toque nela de novo.'; return; }
var f = $('rFonte'), a = cria('a', '', '', 'Wikilivros');
a.href = 'https://pt.wikibooks.org/wiki/' + encodeURIComponent(titulo.replace(/ /g, '_')).replace(/%2F/g, '/'); a.target = '_blank'; a.rel = 'noopener';
f.appendChild(document.createTextNode('Fonte: ')); f.appendChild(a); f.appendChild(document.createTextNode(', receita enviada por colaboradores, licença CC BY-SA.'));
parte(l, 0);
});
}
function parte(l, qual) {
var c = $('rPartes'), d = $('rCorpo');
paraLer(); c.innerHTML = d.innerHTML = '';
if (l.length > 1) {
l.forEach(function (p, i) {
var b = cria('button', '', i === qual ? 'sim' : '', 'Versão ' + (i + 1));
b.onclick = function () { parte(l, i); };
c.appendChild(b);
});
}
l[qual].blocos.forEach(function (b) {
if (!b.itens) { d.appendChild(cria(b.tipo, '', '', b.texto)); return; }
var u = d.appendChild(cria(b.tipo));
b.itens.forEach(function (i) { u.appendChild(cria('li', '', '', i)); });
});
mostra('rLer', !!window.speechSynthesis);
if (A.video) {
var vv = cria('button', '', '', 'Ver em vídeo');
vv.onclick = function () { paraLer(); A.video('receita ' + $('rTitulo').textContent); };
c.appendChild(vv);
}
$('rLer').onclick = function () {
if (lendo) { paraLer(); return; }
A.diz($('rTitulo').textContent + '. ' + l[qual].blocos.map(function (b) { return b.itens ? b.itens.join('. ') : b.texto; }).join('. '));
lendo = true; texto('rLer', 'Parar');
};
}
function abreJanela(termo) {
mostra('jReceita', true); janela.scrollTop = 0;
$('rTermo').value = termo || '';
if (termo) { busca(termo); return; }
vez++; limpaTela();
if (!Escuta) { texto('rAviso', 'Toque no microfone do teclado e fale o nome da receita. A busca começa sozinha.'); $('rTermo').focus(); return; }
/* Safari mais novo: escuta direto. Se não deixar, usa o microfone do teclado. */
texto('rAviso', 'Pode falar o nome da receita…');
try {
ouvido = new Escuta(); ouvido.lang = 'pt-BR'; ouvido.interimResults = false;
ouvido.onresult = function (e) { var t = e.results[0][0].transcript; $('rTermo').value = t; busca(t); };
ouvido.onerror = function () { texto('rAviso', 'Não ouvi. Toque no campo e use o microfone do teclado.'); };
ouvido.start();
} catch (e) { texto('rAviso', 'Toque no campo e use o microfone do teclado.'); $('rTermo').focus(); }
}
botao.onclick = function () { abreJanela(''); };
$('rFechar').onclick = function () {
vez++; clearTimeout(espera); paraLer(); $('rTermo').blur();
if (ouvido) { try { ouvido.abort(); } catch (e) { ouvido = null; } }
mostra('jReceita', false);
};
$('rCampo').onsubmit = function () { $('rTermo').blur(); busca($('rTermo').value); return false; };
/* Ditado do teclado: quando o texto para de mudar, busca sozinho. */
$('rTermo').oninput = function () {
clearTimeout(espera);
if (limpa(this.value).length < 3) { return; }
espera = setTimeout(function () { $('rTermo').blur(); busca($('rTermo').value); }, 2500);
};
/* Pela Alexa: um evento "receita de ..." abre a receita assim que chega. Cada evento abre uma vez só. */
function vistas() { try { return JSON.parse(localStorage.getItem('receitasVistas')) || {}; } catch (e) { return {}; } }
setInterval(function () {
if (lendo && !window.speechSynthesis.speaking) { paraLer(); }
var d = new Date(), hoje = d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2), v = null, nova = '';
A.itens().forEach(function (e) {
if (e.data < hoje || !A.ehReceita(e)) { return; }
v = v || vistas();
if (!v[e.id]) { v[e.id] = e.data; nova = e.texto; }
});
if (!nova) { return; }
Object.keys(v).forEach(function (k) { if (v[k] < hoje) { delete v[k]; } });
try { localStorage.setItem('receitasVistas', JSON.stringify(v)); } catch (e) { return; }
abreJanela(limpa(nova));
}, 3000);
})();
