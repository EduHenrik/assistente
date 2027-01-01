/* Vídeos do YouTube: busca pelo script do Google, player oficial do YouTube. */
(function () {
'use strict';
var A = window.Assistente, $ = A.$, texto = A.texto, mostra = A.mostra;
function cria(tag, id, classe, conteudo) { var e = document.createElement(tag); if (id) { e.id = id; } if (classe) { e.className = classe; } if (conteudo) { e.textContent = conteudo; } return e; }
document.head.appendChild(cria('style', '', '', '#abrirMusica, #abrirVideo, #abrirReceita { width: 54px; height: 54px; border-radius: 27px; }#abrirVideo { left: 62px; }#data { padding: 11px 60px 0 122px; font-size: 23px; white-space: nowrap; }#jVideo { z-index: 6; }#jVideo .miolo { width: 860px; }#vTela { position: relative; height: 0; padding-bottom: 56.25%; margin-bottom: 14px; border-radius: 16px; overflow: hidden; background: #000; }#vTela iframe { position: absolute; left: 0; top: 0; width: 100%; height: 100%; border: 0; }#vTitulo { font-size: 22px; line-height: 1.25; font-weight: 700; margin: 0 8px 12px; }#vSafari { display: block; }#vCampo .campo.todo { width: 78%; }#vBuscar { position: absolute; right: 0; top: 0; height: 54px; padding: 0 16px; font-weight: 600; color: #cfe6ff; }.linha.filme { color: #fff; min-height: 94px; padding: 12px 16px 12px 140px; line-height: 22px; }.filme i { position: absolute; left: 0; top: 12px; width: 124px; height: 70px; border-radius: 10px; background: #000 center center no-repeat; background-size: cover; }.filme .fa { display: block; font-weight: 600; max-height: 44px; overflow: hidden; }.filme .fb { display: block; font-size: 15px; color: rgba(255,255,255,0.94); }.filme.aqui .fa { color: #cfe6ff; }#vTela:before { content: "Carregando o vídeo…"; position: absolute; left: 0; right: 0; top: 45%; text-align: center; font-size: 18px; color: #fff; }#vMini { display: none; }#jVideo.mini { left: auto; top: auto; right: 40px; bottom: 36%; margin-bottom: 0; width: 356px; height: 248px; z-index: 4; overflow: hidden; background: none; border-radius: 22px; }#jVideo.mini .miolo { width: 100%; max-width: none; height: 248px; margin: 0; padding: 0; border-radius: 22px; background-color: #14244e; }#jVideo.mini .topo, #jVideo.mini .extra, #jVideo.mini #vCampo, #jVideo.mini #vAviso, #jVideo.mini #vLista, #jVideo.mini #vTitulo, #jVideo.mini #vErro, #jVideo.mini #vPlayer .grupo { display: none; }#jVideo.mini #vTela { height: 200px; padding: 0; margin: 0; border-radius: 0; }#jVideo.mini #vMini { display: block; height: 48px; }#vMini button { float: left; width: 50%; height: 48px; font-size: 17px; font-weight: 600; color: #cfe6ff; }#lista.comVideo { padding-bottom: 270px; }@media (orientation: portrait) { #jVideo.mini { right: auto; left: 20px; bottom: 54%; margin-bottom: -32px; }#lista.comVideo { padding-bottom: 14px; } }@media (max-width: 700px) { #jVideo.mini { left: 50%; margin-left: -178px; bottom: 20px; margin-bottom: 0; }#abrirMusica, #abrirVideo, #abrirReceita { width: 44px; height: 44px; }#abrirVideo { left: 50px; }#data { padding: 9px 46px 0 98px; font-size: 16px; } }'));
var botao = cria('button', 'abrirVideo', 'topoIcone');
botao.setAttribute('aria-label', 'Vídeos do YouTube');
botao.innerHTML = '<svg viewBox="0 0 24 24"><rect x="3" y="5.5" width="18" height="13" rx="3.5"/><path d="M10.3 9.3v5.4l4.6-2.7z" fill="currentColor" stroke-width="1"/></svg>';
$('relogio').appendChild(botao);
var janela = cria('div', 'jVideo', 'janela some');
janela.innerHTML = '<div class="miolo"><div class="topo"><button id="vMinimizar" class="esq some">Minimizar</button><h2>Vídeos</h2><button id="vFechar" class="dirt">OK</button></div><div id="vPlayer" class="some"><div id="vTela"></div><div id="vMini"><button id="vAmpliar">Ampliar</button><button id="vSai">Fechar</button></div><h3 id="vTitulo"></h3><p id="vErro" class="erro"></p><div class="grupo"><a id="vSafari" class="linha azul" target="_blank" rel="noopener">Abrir no Safari</a></div></div><form id="vCampo" class="grupo" action="#"><div class="linha"><input id="vTermo" class="campo todo" type="text" maxlength="100" autocomplete="off" autocorrect="off" placeholder="Fale ou digite o vídeo" aria-label="Nome do vídeo"><button id="vBuscar" type="submit">Buscar</button></div></form><div id="vSug" class="grupo extra some"></div><p id="vAviso" class="nota"></p><div id="vLista" class="grupo some"></div><div class="grupo extra"><label class="linha">Abrir vídeos no Safari<input id="vNoSafari" class="chave" type="checkbox"></label><button id="vEcho" class="linha azul">Ouvir na Echo Dot</button></div><p id="vEchoTxt" class="nota extra some">1. Diga: “Alexa, parear novo dispositivo”.<br>2. No iPad, abra Ajustes, Bluetooth, e toque no nome da Echo.<br>Todo o som do iPad passa a sair nela, inclusive os alarmes. Nas próximas vezes, diga “Alexa, conectar Bluetooth”. Para voltar ao iPad, diga “Alexa, desconectar Bluetooth”.</p></div>';
document.body.appendChild(janela);
['https://www.youtube.com', 'https://i.ytimg.com'].forEach(function (h) { var p = cria('link'); p.rel = 'preconnect'; p.href = h; document.head.appendChild(p); });
var vez = 0, espera = null, limite = null, player = null;

/* O YouTube manda títulos com códigos como &quot;. Vira texto puro. */
function limpo(s) { return new DOMParser().parseFromString(String(s).replace(/</g, '&lt;'), 'text/html').documentElement.textContent; }
/* Só muda o tamanho: se o vídeo trocasse de lugar na página, ele recomeçaria. */
function mini(sim) {
janela.className = janela.className.replace(/ ?mini/g, '') + (sim ? ' mini' : '');
$('lista').className = sim ? 'comVideo' : '';
janela.scrollTop = 0; fundo();
}
/* O vídeo entra direto na página do YouTube, sem a biblioteca de controle deles: é o caminho mais leve e o que o iPad antigo aceita.
   Criar o player escondido e reaproveitar era mais rápido no computador, mas no iPad o vídeo não tocava. */
var aberto = '';
/* Com o vídeo grande, a tela de trás fica apagada: sobra processador para o vídeo. */
function fundo() {
var cheio = !/some|mini/.test(janela.className), gira = $('dGira');
['relogio', 'agenda', 'noticias'].forEach(function (i) { $(i).style.visibility = cheio ? 'hidden' : ''; });
if (gira) { gira.style.webkitAnimationPlayState = gira.style.animationPlayState = aberto ? 'paused' : ''; }
}
function pausa() { if (player && player.contentWindow) { player.contentWindow.postMessage('{"event":"command","func":"pauseVideo","args":""}', 'https://www.youtube.com'); } }
function fecha() {
clearTimeout(limite); aberto = ''; player = null;
$('vTela').innerHTML = ''; mostra('vPlayer', false); mostra('vMinimizar', false); mini(false);
}
function abre(v) {
fecha(); aberto = v.id;
mostra('vPlayer', true); mostra('vMinimizar', true); texto('vTitulo', limpo(v.titulo)); texto('vErro', '');
$('vSafari').href = 'https://www.youtube.com/watch?v=' + encodeURIComponent(v.id);
$('vSafari').onclick = pausa;
janela.scrollTop = 0; fundo();
var f = document.createElement('iframe');
f.setAttribute('allowfullscreen', ''); f.setAttribute('webkitallowfullscreen', ''); f.setAttribute('allow', 'autoplay; encrypted-media; fullscreen; picture-in-picture');
f.src = 'https://www.youtube.com/embed/' + v.id + '?playsinline=1&rel=0&hl=pt&enablejsapi=1&origin=' + encodeURIComponent(location.protocol + '//' + location.host);
f.onload = function () { if (f === player) { clearTimeout(limite); texto('vErro', ''); } };
player = f;
limite = setTimeout(function () { mini(false); texto('vErro', 'O vídeo está demorando para abrir. Se não aparecer, toque em "Abrir no Safari".'); }, 20000);
$('vTela').appendChild(f);
}
/* Sugestões do próprio YouTube enquanto digita. Vêm como script, que o Safari antigo aceita. */
var pedeSug = null, vezSug = 0, tamanho = 0;
function limpaSug() { clearTimeout(pedeSug); vezSug++; mostra('vSug', false); $('vSug').innerHTML = ''; }
function sugere(t) {
var esta = ++vezSug, nome = 'sugestao' + esta, s = cria('script');
function fim() { if (s.parentNode) { s.parentNode.removeChild(s); } }
window[nome] = function (v) {
var c = $('vSug'), l = v && v[1] || [];
fim(); window[nome] = null;
if (esta !== vezSug) { return; }
c.innerHTML = '';
l.slice(0, 6).forEach(function (x) {
var b = cria('button', '', 'linha', String(x));
b.onclick = function () { $('vTermo').value = x; $('vTermo').blur(); busca(String(x)); };
c.appendChild(b);
});
mostra('vSug', l.length > 0);
};
s.onerror = fim;
s.src = 'https://suggestqueries.google.com/complete/search?client=firefox&ds=yt&hl=pt-BR&gl=br&oe=utf-8&q=' + encodeURIComponent(t) + '&callback=' + nome;
document.body.appendChild(s);
}
function busca(termo) {
var esta = ++vez, c = $('vLista');
clearTimeout(espera); limpaSug(); tamanho = $('vTermo').value.length;
termo = termo.replace(/\s+/g, ' ').replace(/^ | $/g, '');
if (!termo) { texto('vAviso', 'Diga o que você quer ver, como "como fazer pão caseiro".'); return; }
fecha(); mostra('vLista', false); c.innerHTML = '';
if (!A.google()) { texto('vAviso', 'Ligue o Google em Ajustes para buscar vídeos.'); return; }
texto('vAviso', 'Procurando ' + termo + '…');
A.chamaGoogle(A.google(), { acao: 'video', termo: termo }, function (erro, itens, l) {
if (esta !== vez) { return; }
if (erro || !l) { texto('vAviso', 'Não consegui buscar vídeos agora. ' + (erro || 'Tente de novo daqui a pouco.')); return; }
if (!l.length) { texto('vAviso', 'Não achei vídeos de "' + termo + '".'); return; }
lista(l);
});
}
/* iPad com iOS 10 ou anterior tem pouca memória para o player junto com o assistente: lá o vídeo abre em tv.html, uma página só com ele. */
function leve(v) {
try {
localStorage.setItem('tv', JSON.stringify({ id: v.id, titulo: limpo(v.titulo), toque: A.proximoToque(new Date()) }));
localStorage.setItem('tvLista', JSON.stringify({ termo: $('vTermo').value, lista: ultima }));
} catch (e) { abre(v); return; }
location.href = 'tv.html';
}
var sistema = /(iPad|iPhone|iPod).* OS (\d+)_/.exec(navigator.userAgent), ultima = [];
function noSafari() { var v = ''; try { v = localStorage.getItem('videoSafari'); } catch (e) { v = ''; } return v === 'sim'; }
var antigo = !!sistema && Number(sistema[2]) < 11;
$('vNoSafari').checked = noSafari();
$('vNoSafari').onchange = function () { try { localStorage.setItem('videoSafari', this.checked ? 'sim' : 'nao'); } catch (e) { return; } fecha(); if (ultima.length) { lista(ultima); } };
function lista(l) {
var c = $('vLista'), fora = noSafari();
ultima = l; c.innerHTML = '';
texto('vAviso', fora ? 'Toque em um vídeo para abrir no Safari.' : 'Toque em um vídeo para abrir.');
l.forEach(function (v) {
if (!/^[\w-]{11}$/.test(v.id)) { return; }
var b = cria(fora ? 'a' : 'button', '', 'linha filme'), i = cria('i');
if (fora) { b.href = 'https://m.youtube.com/watch?v=' + v.id; b.target = '_blank'; b.rel = 'noopener'; }
i.style.backgroundImage = 'url("https://i.ytimg.com/vi/' + v.id + '/mqdefault.jpg")';
b.appendChild(i); b.appendChild(cria('span', '', 'fa', limpo(v.titulo))); b.appendChild(cria('span', '', 'fb', limpo(v.canal)));
b.onclick = function () {
[].forEach.call(c.children, function (x) { x.className = 'linha filme' + (x === b ? ' aqui' : ''); });
if (!fora) { if (antigo) { leve(v); } else { abre(v); } }
};
c.appendChild(b);
});
mostra('vLista', true);
}
function abreJanela(termo) {
mostra('jVideo', true); janela.scrollTop = 0; fundo();
$('vTermo').value = termo || '';
if (termo) { busca(termo); return; }
vez++; fecha(); limpaSug(); tamanho = 0; mostra('vLista', false);
texto('vAviso', 'Toque no microfone do teclado e fale. A busca começa sozinha.'); $('vTermo').focus();
}
A.video = abreJanela;
/* Na volta do player leve, a lista reaparece sem gastar outra busca. */
if (location.hash === '#videos') {
try { history.replaceState(null, '', location.pathname + location.search); var volta = JSON.parse(localStorage.getItem('tvLista')); } catch (e) { volta = null; }
if (volta && volta.lista && volta.lista.length) { mostra('jVideo', true); fundo(); $('vTermo').value = volta.termo || ''; lista(volta.lista); }
}
botao.onclick = function () { if (/mini/.test(janela.className)) { mini(false); return; } abreJanela(''); };
$('vEcho').onclick = function () { mostra('vEchoTxt', /some/.test($('vEchoTxt').className)); };
$('vMinimizar').onclick = function () { clearTimeout(espera); $('vTermo').blur(); mini(true); };
$('vAmpliar').onclick = function () { mini(false); };
$('vSai').onclick = $('vFechar').onclick = function () { vez++; clearTimeout(espera); $('vTermo').blur(); fecha(); mostra('jVideo', false); fundo(); };
$('vCampo').onsubmit = function () { $('vTermo').blur(); busca($('vTermo').value); return false; };
$('vTermo').oninput = function () {
var t = this.value.replace(/^\s+/, ''), ditado = this.value.length - tamanho > 4;
tamanho = this.value.length;
clearTimeout(espera); clearTimeout(pedeSug);
if (t.length < 2) { limpaSug(); return; }
pedeSug = setTimeout(function () { sugere(t); }, 250);
/* Ditado chega em bloco e busca sozinho. Digitando, quem decide é a pessoa. */
if (!ditado) { return; }
espera = setTimeout(function () { $('vTermo').blur(); busca($('vTermo').value); }, 2500);
};
/* Pela Alexa: evento "vídeo ..." ou "youtube ..." abre a busca uma vez. Um aviso ou alarme pausa o vídeo. */
function vistos() { try { return JSON.parse(localStorage.getItem('videosVistos')) || {}; } catch (e) { return {}; } }
setInterval(function () {
if (player && !/some/.test($('alerta').className)) { pausa(); }
var d = new Date(), hoje = d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2), v = null, novo = '';
A.itens().forEach(function (e) {
if (e.data < hoje || !A.ehVideo(e)) { return; }
v = v || vistos();
if (!v[e.id]) { v[e.id] = e.data; novo = e.texto; }
});
if (!novo) { return; }
Object.keys(v).forEach(function (k) { if (v[k] < hoje) { delete v[k]; } });
try { localStorage.setItem('videosVistos', JSON.stringify(v)); } catch (e) { return; }
abreJanela(novo.replace(/^\s*(v[ií]deos?|youtube)\s+(d[eoa]s?\s+|sobre\s+)?/i, ''));
}, 1000);
})();
