/* Vídeos do YouTube: busca pelo script do Google, player oficial do YouTube. */
(function () {
'use strict';
var A = window.Assistente, $ = A.$, texto = A.texto, mostra = A.mostra;
function cria(tag, id, classe, conteudo) { var e = document.createElement(tag); if (id) { e.id = id; } if (classe) { e.className = classe; } if (conteudo) { e.textContent = conteudo; } return e; }
document.head.appendChild(cria('style', '', '', '#abrirMusica, #abrirVideo, #abrirReceita { width: 54px; height: 54px; border-radius: 27px; }#abrirVideo { left: 62px; }#data { padding: 11px 60px 0 122px; font-size: 23px; white-space: nowrap; }#jVideo { z-index: 6; }#jVideo .miolo { width: 860px; }#vTela { position: relative; height: 0; padding-bottom: 56.25%; margin-bottom: 14px; border-radius: 16px; overflow: hidden; background: #000; }#vTela iframe { position: absolute; left: 0; top: 0; width: 100%; height: 100%; border: 0; }#vTitulo { font-size: 22px; line-height: 1.25; font-weight: 700; margin: 0 8px 12px; }#vSafari { display: block; }#vCampo .campo.todo { width: 78%; }#vBuscar { position: absolute; right: 0; top: 0; height: 54px; padding: 0 16px; font-weight: 600; color: #cfe6ff; }.linha.filme { min-height: 94px; padding: 12px 16px 12px 140px; line-height: 22px; }.filme i { position: absolute; left: 0; top: 12px; width: 124px; height: 70px; border-radius: 10px; background: #000 center center no-repeat; background-size: cover; }.filme .fa { display: block; font-weight: 600; max-height: 44px; overflow: hidden; }.filme .fb { display: block; font-size: 15px; color: rgba(255,255,255,0.94); }.filme.aqui .fa { color: #cfe6ff; }#vPlayer.frio { position: absolute; left: -9999px; top: 0; width: 640px; }#vMini { display: none; }#jVideo.mini { left: auto; top: auto; right: 40px; bottom: 36%; margin-bottom: 0; width: 356px; height: 248px; z-index: 4; overflow: hidden; background: none; border-radius: 22px; }#jVideo.mini .miolo { width: 100%; max-width: none; height: 248px; margin: 0; padding: 0; border-radius: 22px; background-color: #14244e; }#jVideo.mini .topo, #jVideo.mini .extra, #jVideo.mini #vCampo, #jVideo.mini #vAviso, #jVideo.mini #vLista, #jVideo.mini #vTitulo, #jVideo.mini #vErro, #jVideo.mini #vPlayer .grupo { display: none; }#jVideo.mini #vTela { height: 200px; padding: 0; margin: 0; border-radius: 0; }#jVideo.mini #vMini { display: block; height: 48px; }#vMini button { float: left; width: 50%; height: 48px; font-size: 17px; font-weight: 600; color: #cfe6ff; }#lista.comVideo { padding-bottom: 270px; }@media (orientation: portrait) { #jVideo.mini { right: auto; left: 20px; bottom: 54%; margin-bottom: -32px; }#lista.comVideo { padding-bottom: 14px; } }@media (max-width: 700px) { #jVideo.mini { left: 50%; margin-left: -178px; bottom: 20px; margin-bottom: 0; }#abrirMusica, #abrirVideo, #abrirReceita { width: 44px; height: 44px; }#abrirVideo { left: 50px; }#data { padding: 9px 46px 0 98px; font-size: 16px; } }'));
var botao = cria('button', 'abrirVideo', 'topoIcone');
botao.setAttribute('aria-label', 'Vídeos do YouTube');
botao.innerHTML = '<svg viewBox="0 0 24 24"><rect x="3" y="5.5" width="18" height="13" rx="3.5"/><path d="M10.3 9.3v5.4l4.6-2.7z" fill="currentColor" stroke-width="1"/></svg>';
$('relogio').appendChild(botao);
var janela = cria('div', 'jVideo', 'janela some');
janela.innerHTML = '<div class="miolo"><div class="topo"><button id="vMinimizar" class="esq some">Minimizar</button><h2>Vídeos</h2><button id="vFechar" class="dirt">OK</button></div><div id="vPlayer" class="frio"><div id="vTela"></div><div id="vMini"><button id="vAmpliar">Ampliar</button><button id="vSai">Fechar</button></div><h3 id="vTitulo"></h3><p id="vErro" class="erro"></p><div class="grupo"><a id="vSafari" class="linha azul" target="_blank" rel="noopener">Abrir no Safari</a></div></div><form id="vCampo" class="grupo" action="#"><div class="linha"><input id="vTermo" class="campo todo" type="text" maxlength="100" autocomplete="off" autocorrect="off" placeholder="Fale ou digite o vídeo" aria-label="Nome do vídeo"><button id="vBuscar" type="submit">Buscar</button></div></form><div id="vSug" class="grupo extra some"></div><p id="vAviso" class="nota"></p><div id="vLista" class="grupo some"></div><div class="grupo extra"><button id="vEcho" class="linha azul">Ouvir na Echo Dot</button></div><p id="vEchoTxt" class="nota extra some">1. Diga: “Alexa, parear novo dispositivo”.<br>2. No iPad, abra Ajustes, Bluetooth, e toque no nome da Echo.<br>Todo o som do iPad passa a sair nela, inclusive os alarmes. Nas próximas vezes, diga “Alexa, conectar Bluetooth”. Para voltar ao iPad, diga “Alexa, desconectar Bluetooth”.</p></div>';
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
/* Velocidade: carregar o player do YouTube é a parte lenta. Ele é criado assim que a lista chega, fora da vista,
   e o mesmo player serve para os próximos vídeos. Três minutos depois de fechar, sai da memória. */
var pronto = false, criando = false, tocou = false, carregado = '', aberto = '', erros = {}, descarte = null, esperando = null;
/* Com o vídeo grande, a tela de trás fica apagada: sobra processador para o vídeo. */
function fundo() {
var cheio = !/some|mini/.test(janela.className), gira = $('dGira');
['relogio', 'agenda', 'noticias'].forEach(function (i) { $(i).style.visibility = cheio ? 'hidden' : ''; });
if (gira) { gira.style.webkitAnimationPlayState = gira.style.animationPlayState = aberto ? 'paused' : ''; }
}
function descarta() { player = null; pronto = criando = tocou = false; esperando = null; carregado = ''; erros = {}; $('vTela').innerHTML = ''; }
function fecha() {
clearTimeout(limite); clearTimeout(descarte);
if (player && pronto && aberto) { player.stopVideo(); }
aberto = '';
$('vPlayer').className = 'frio'; mostra('vMinimizar', false); mini(false);
descarte = setTimeout(descarta, 180000);
}
function falhou(t) { clearTimeout(limite); mini(false); texto('vErro', t + ' Toque em "Abrir no Safari".'); }
function avisaErro(n) { falhou(n === 101 || n === 150 ? 'O dono deste vídeo não deixa tocar fora do YouTube.' : 'Este vídeo não abriu aqui.'); }
function comPlayer(fim) {
if (window.YT && window.YT.Player) { if (fim) { fim(); } return; }
if (fim) { esperando = fim; }
if ($('ytApi')) { return; }
var s = cria('script', 'ytApi');
s.src = 'https://www.youtube.com/iframe_api';
s.onerror = function () { s.parentNode.removeChild(s); esperando = null; criando = false; if (aberto) { falhou('Este iPad não conseguiu carregar o player.'); } };
document.body.appendChild(s);
}
window.onYouTubeIframeAPIReady = function () { var f = esperando; esperando = null; if (f) { f(); } };
function prepara(id) {
if (player || criando) { return; }
criando = true;
comPlayer(function () {
criando = false; carregado = aberto || id;
$('vTela').innerHTML = ''; $('vTela').appendChild(cria('div', 'vAlvo'));
var este = player = new window.YT.Player('vAlvo', { videoId: carregado, playerVars: { playsinline: 1, rel: 0, hl: 'pt' }, events: {
onReady: function () {
if (este !== player) { return; }
pronto = true; este.unMute(); este.setVolume(100);
if (aberto) { clearTimeout(limite); texto('vErro', ''); if (aberto !== carregado) { troca(aberto); } }
},
onStateChange: function (e) { if (este === player && e.data === 1) { tocou = true; } },
onError: function (e) { if (este !== player) { return; } erros[carregado] = e.data; if (aberto === carregado) { avisaErro(e.data); } }
} });
});
}
/* Depois do primeiro toque, o iPad já deixa os próximos vídeos começarem sozinhos. */
function troca(id) { carregado = id; if (tocou) { player.loadVideoById(id); } else { player.cueVideoById(id); } }
function abre(v) {
fecha(); clearTimeout(descarte); aberto = v.id;
$('vPlayer').className = ''; mostra('vMinimizar', true); texto('vTitulo', limpo(v.titulo)); texto('vErro', '');
$('vSafari').href = 'https://www.youtube.com/watch?v=' + encodeURIComponent(v.id);
$('vSafari').onclick = function () { if (player && pronto) { player.pauseVideo(); } };
janela.scrollTop = 0; fundo();
if (player && pronto) {
if (erros[v.id]) { avisaErro(erros[v.id]); } else if (carregado !== v.id) { troca(v.id); } else if (tocou) { player.playVideo(); }
return;
}
limite = setTimeout(function () { descarta(); falhou('O vídeo não abriu aqui.'); }, 20000);
prepara(v.id);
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
texto('vAviso', 'Toque em um vídeo para abrir.');
l.forEach(function (v) {
if (!/^[\w-]{11}$/.test(v.id)) { return; }
var b = cria('button', '', 'linha filme'), i = cria('i');
i.style.backgroundImage = 'url("https://i.ytimg.com/vi/' + v.id + '/mqdefault.jpg")';
b.appendChild(i); b.appendChild(cria('span', '', 'fa', limpo(v.titulo))); b.appendChild(cria('span', '', 'fb', limpo(v.canal)));
b.onclick = function () {
[].forEach.call(c.children, function (x) { x.className = 'linha filme' + (x === b ? ' aqui' : ''); });
abre(v);
};
c.appendChild(b);
});
mostra('vLista', true);
prepara(l[0].id);
});
}
function abreJanela(termo) {
mostra('jVideo', true); janela.scrollTop = 0; comPlayer(); fundo();
$('vTermo').value = termo || '';
if (termo) { busca(termo); return; }
vez++; fecha(); limpaSug(); tamanho = 0; mostra('vLista', false);
texto('vAviso', 'Toque no microfone do teclado e fale. A busca começa sozinha.'); $('vTermo').focus();
}
A.video = abreJanela;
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
if (player && pronto && aberto && !/some/.test($('alerta').className)) { player.pauseVideo(); }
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
