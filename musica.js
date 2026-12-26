/* Música (Spotify Premium). O script do Google guarda a ligação e empresta um acesso de até 1 hora; o iPad comanda o Spotify direto. */
(function () {
'use strict';
var A = window.Assistente, $ = A.$, texto = A.texto, mostra = A.mostra;
function cria(tag, id, classe, html) { var e = document.createElement(tag); if (id) { e.id = id; } if (classe) { e.className = classe; } e.innerHTML = html; return e; }
document.head.appendChild(cria('style', '', '', '#mini { float: left; margin-left: 14px; }#barra #miniNome { display: none; }#barra .tocando #miniNome { display: block; width: 150px; height: 44px; margin-right: 8px; text-align: left; font-size: 16px; line-height: 44px; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }#mCapa { width: 220px; height: 220px; margin: 0 auto 16px; border-radius: 18px; background: #d1d1d6 center center no-repeat; background-size: cover; }#mNome { font-size: 24px; line-height: 1.25; font-weight: 700; text-align: center; margin: 0 8px 4px; }#mArtista { font-size: 18px; color: #56565b; text-align: center; margin: 0 8px 14px; min-height: 22px; }#mBotoes { text-align: center; margin-bottom: 14px; }#mBotoes button { width: 60px; height: 60px; margin: 0 7px; border-radius: 30px; vertical-align: middle; }#mBotoes #mToca { width: 76px; height: 76px; border-radius: 38px; background: #0060df; color: #fff; }#mBotoes svg { width: 30px; height: 30px; }#mBotoes #mToca svg { width: 36px; height: 36px; }.linha.aqui { color: #0060df; font-weight: 600; }.noite #mCapa { background-color: #2c2c2e; }.noite #mArtista { color: #a1a1a8; }.noite .linha.aqui { color: #409cff; }#mVol { position: relative; width: 340px; max-width: 100%; height: 44px; margin: 0 auto 6px; }#mTrilho { position: absolute; left: 0; right: 62px; top: 0; height: 44px; cursor: pointer; }#mTrilho:before { content: ""; position: absolute; left: 0; right: 0; top: 18px; height: 8px; border-radius: 4px; background: #d1d1d6; }#mNivel { position: absolute; left: 0; top: 18px; height: 8px; border-radius: 4px; background: #0060df; }#mPorc { position: absolute; right: 0; top: 0; width: 54px; line-height: 44px; font-size: 18px; font-weight: 600; text-align: right; }.noite #mTrilho:before { background: #48484a; }.noite #mNivel { background: #409cff; }#dVol { float: left; line-height: 44px; font-size: 15px; font-weight: 600; margin-left: 2px; }#dVol svg { width: 18px; height: 18px; margin: -3px 2px 0 0; }#mBusca .campo.todo { width: 78%; }#mBuscar { position: absolute; right: 0; top: 0; height: 54px; padding: 0 16px; font-weight: 600; color: #0060df; }.noite #mBuscar { color: #409cff; }.linha.faixa { line-height: 22px; padding-top: 9px; padding-bottom: 9px; }.faixa .fa { display: block; font-weight: 600; overflow: hidden; text-overflow: ellipsis; }.faixa .fb { display: block; font-size: 15px; color: #56565b; overflow: hidden; text-overflow: ellipsis; }.noite .faixa .fb { color: #a1a1a8; }#mResultados { white-space: nowrap; }#mGrupoPl .linha, #mGrupoAp .linha { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }@media (orientation: portrait) {#barra .tocando #miniNome { display: none; }}#disco { right: 0; bottom: 0; width: 48.5%; height: 204px; color: #000; }.noite #disco { color: #fff; }#dGira { position: absolute; right: -34px; top: 16px; width: 148px; height: 148px; border-radius: 74px; background: #1c1c1e center center no-repeat; background-size: cover; border: 5px solid #1c1c1e; -webkit-animation: gira 9s linear infinite; animation: gira 9s linear infinite; }#dGira i { position: absolute; left: 50%; top: 50%; width: 26px; height: 26px; margin: -13px 0 0 -13px; border-radius: 13px; background: #f2f2f7; border: 6px solid #1c1c1e; }#dTexto { position: absolute; left: 18px; top: 14px; right: 122px; }#dBarras { height: 20px; }#dBarras i { float: left; width: 4px; height: 18px; margin-right: 3px; border-radius: 2px; background: #d70015; -webkit-transform-origin: 50% 100%; transform-origin: 50% 100%; -webkit-animation: pula 0.9s ease-in-out infinite alternate; animation: pula 0.9s ease-in-out infinite alternate; }.noite #dBarras i { background: #ff6961; }#dBarras i:nth-child(2) { -webkit-animation-duration: 0.6s; animation-duration: 0.6s; }#dBarras i:nth-child(3) { -webkit-animation-duration: 1.1s; animation-duration: 1.1s; }#dBarras i:nth-child(4) { -webkit-animation-duration: 0.75s; animation-duration: 0.75s; }#dNome { font-size: 19px; line-height: 23px; max-height: 69px; overflow: hidden; font-weight: 700; margin-top: 8px; word-wrap: break-word; }#dQuem { font-size: 15px; line-height: 20px; height: 20px; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; color: #56565b; margin-top: 3px; }.noite #dQuem { color: #a1a1a8; }#dBotoes { position: absolute; left: 12px; bottom: 10px; }#dBotoes button { float: left; margin-right: 6px; }.parado #dGira, .parado #dBarras i { -webkit-animation-play-state: paused; animation-play-state: paused; }@-webkit-keyframes gira { to { -webkit-transform: rotate(360deg); } }@keyframes gira { to { transform: rotate(360deg); } }@-webkit-keyframes pula { from { -webkit-transform: scaleY(0.2); } to { -webkit-transform: scaleY(1); } }@keyframes pula { from { transform: scaleY(0.2); } to { transform: scaleY(1); } }@media (max-width: 700px) { #disco { width: 100%; height: 130px; }#dGira { top: -9px; }#dNome { max-height: 23px; margin-top: 2px; }#dBotoes { bottom: 6px; } }'));
$('barra').insertBefore(cria('div', 'mini', '', '<button id="miniNome"></button><button id="miniToca" class="redondo some" aria-label="Tocar ou pausar"></button>'), $('ouvir'));
var nota = cria('button', 'abrirMusica', 'topoIcone', '<svg viewBox="0 0 24 24"><path d="M9 18V5.5l10-2V16"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="16.5" cy="16" r="2.5"/></svg>');
nota.setAttribute('aria-label', 'Música'); $('relogio').appendChild(nota);
document.body.appendChild(cria('div', 'jMusica', 'janela some', '<div class="miolo"><div class="topo"><h2>Música</h2><button id="mFechar" class="dirt">OK</button></div><div id="mCapa"></div><h3 id="mNome"></h3><p id="mArtista"></p><div id="mBotoes"><button id="mMenos" aria-label="Diminuir volume"><svg viewBox="0 0 24 24"><path d="M4 9.5v5h3.5L13 19V5L7.5 9.5zM17 12h4"/></svg></button><button id="mAntes" aria-label="Música anterior"><svg viewBox="0 0 24 24"><path d="M19 5v14l-11-7zM5 5v14" fill="currentColor"/></svg></button><button id="mToca" aria-label="Tocar ou pausar"></button><button id="mDepois" aria-label="Próxima música"><svg viewBox="0 0 24 24"><path d="M5 5v14l11-7zM19 5v14" fill="currentColor"/></svg></button><button id="mMais" aria-label="Aumentar volume"><svg viewBox="0 0 24 24"><path d="M4 9.5v5h3.5L13 19V5L7.5 9.5zM17 12h4M19 10v4"/></svg></button></div><div id="mVol"><div id="mTrilho"><div id="mNivel"></div></div><span id="mPorc"></span></div><p id="mMsg" class="nota" style="margin-top:0;text-align:center"></p><div class="cab">Escolher uma música</div><form id="mBusca" class="grupo" action="#"><div class="linha"><input id="mTermo" class="campo todo" type="text" maxlength="100" autocomplete="off" autocorrect="off" placeholder="Nome da música ou artista" aria-label="Nome da música ou artista"><button id="mBuscar" type="submit">Buscar</button></div></form><p id="mAviso" class="nota"></p><div id="mResultados" class="grupo"></div><div id="mGrupoAp"><div class="cab">Tocar em</div><div id="mAparelhos" class="grupo"></div></div><div id="mGrupoPl"><div class="cab">Playlists</div><div id="mPlaylists" class="grupo"></div></div></div>'));
$('relogio').appendChild(cria('div', 'disco', 'widget some', '<div id="dGira"><i></i></div><div id="dTexto"><div id="dBarras"><i></i><i></i><i></i><i></i></div><div id="dNome"></div><div id="dQuem"></div></div><div id="dBotoes"><button id="dToca" class="redondo" aria-label="Tocar ou pausar"></button><button id="dDepois" class="redondo" aria-label="Próxima música"><svg viewBox="0 0 24 24"><path d="M5 5v14l11-7zM19 5v14" fill="currentColor"/></svg></button><span id="dVol"></span></div>'));
var DESENHO_TOCA = '<svg viewBox="0 0 24 24"><path d="M7 4.5v15l12.5-7.5z" fill="currentColor"/></svg>';
var DESENHO_PAUSA = '<svg viewBox="0 0 24 24"><path d="M8 5v14M16 5v14" stroke-width="4"/></svg>';
var sp = { token: '', ate: 0, pedindo: null, estado: null, proxima: 0, lendo: false, aberto: false, msg: '' };
function spToken(fim) {
if (sp.token && new Date().getTime() < sp.ate) { fim('', sp.token); return; }
if (!A.google()) { fim('Ligue primeiro o Google Agenda nos Ajustes.'); return; }
if (sp.pedindo) { sp.pedindo.push(fim); return; }
sp.pedindo = [fim];
A.chamaGoogle(A.google(), { acao: 'spotify' }, function (erro, itens, v) {
if (!erro && !v) { erro = 'O Spotify ainda não está ligado.'; }
var l = sp.pedindo; sp.pedindo = null;
if (!erro) { sp.token = v.token; sp.ate = new Date().getTime() + (v.segundos - 60) * 1000; }
l.forEach(function (f) { f(erro, sp.token); });
});
}
/* fim(erro, dados, http) */
function spPede(metodo, caminho, corpo, fim, repetiu) {
spToken(function (erro, token) {
if (erro) { fim(erro, null, 0); return; }
var x = new XMLHttpRequest();
x.open(metodo, 'https://api.spotify.com/v1' + caminho, true);
x.setRequestHeader('Authorization', 'Bearer ' + token);
if (corpo) { x.setRequestHeader('Content-Type', 'application/json'); }
x.timeout = 20000;
x.onload = function () {
var v = null, espera;
try { v = JSON.parse(x.responseText); } catch (e) { v = null; }
if (x.status >= 200 && x.status < 300) { fim('', v, x.status); return; }
if (x.status === 401 && !repetiu) { sp.token = ''; spPede(metodo, caminho, corpo, fim, true); return; }
if (x.status === 429) {
espera = /QUOTA/.test(x.responseText) ? 3600 : +x.getResponseHeader('Retry-After') || 60;
sp.proxima = new Date().getTime() + espera * 1000;
fim('O Spotify pediu uma pausa. Tente daqui a pouco.', null, 429); return;
}
fim(x.status === 404 ? 'Nenhum aparelho ativo. Abra o Spotify em um aparelho ou escolha um abaixo.' :
x.status === 403 ? 'O Spotify não aceitou este comando neste aparelho.' : 'O Spotify deu erro. Tente de novo.', null, x.status);
};
x.onerror = x.ontimeout = function () { fim('Não consegui falar com o Spotify.', null, 0); };
x.send(corpo ? JSON.stringify(corpo) : metodo === 'GET' ? null : '');
});
}
function spAtualiza() {
if (sp.lendo) { return; }
sp.lendo = true;
sp.proxima = new Date().getTime() + 60000;
spPede('GET', '/me/player?additional_types=episode', null, function (erro, v, http) {
var agora = new Date().getTime();
sp.lendo = false;
if (http !== 429) {
/* tocando: 15 s; parado: 30 s; sem ligação ou com erro: 10 min (abrir a tela tenta na hora) */
sp.proxima = agora + (erro ? 600000 : v && v.is_playing || sp.aberto ? 15000 : 30000);
}
if (!erro) { sp.estado = v && v.item ? v : null; sp.msg = ''; if (!sp.estado) { sp.msg = 'Nada tocando. Busque uma música ou escolha uma playlist.'; } }
else { sp.msg = erro; if (http !== 429) { sp.estado = null; } }
desenhaMusica();
});
}
function spCapa(e) {
var l = e && (e.item.album ? e.item.album.images : e.item.images), u = l && l.length ? (l[1] || l[0]).url : '';
return /^https:\/\/[^"\\\s]+$/.test(u) ? u : '';
}
function desenhaMusica() {
var e = sp.estado, toca = !!e && e.is_playing, d = toca ? DESENHO_PAUSA : DESENHO_TOCA, capa = spCapa(e);
var quem = e ? (e.item.artists ? e.item.artists.map(function (a) { return a.name; }).join(', ') : e.item.show ? e.item.show.name : '') : '';
desenhaDisco(e, toca, d, capa, quem);
texto('miniNome', e ? e.item.name + (quem ? ', ' + quem : '') : '');
if ($('miniToca').innerHTML !== d) { $('miniToca').innerHTML = d; $('mToca').innerHTML = d; }
mostra('miniToca', $('mini').className === 'tocando');
$('mCapa').style.backgroundImage = capa ? 'url("' + capa + '")' : 'none'; $('mCapa').style.display = capa ? '' : 'none';
texto('mNome', e ? e.item.name : ''); texto('mArtista', quem);
texto('mMsg', sp.msg || (e && e.device ? 'Tocando em ' + e.device.name : ''));
desenhaVolume();
}
/* Cartão "Tocando agora" no lugar do "A seguir". Sai 2 min depois de pausar, ou se um compromisso começa em até 30 min. */
var tocouEm = 0;
function desenhaDisco(e, toca, d, capa, quem) {
var agora = new Date().getTime(), g = $('proximo').querySelector('.g'), m = g && /^Em (\d+) min$/.exec(g.textContent), ver;
if (toca) { tocouEm = agora; }
ver = !!e && agora - tocouEm < 120000 && !(m && +m[1] <= 30);
$('disco').className = 'widget' + (toca ? '' : ' parado') + (ver ? '' : ' some');
$('proximo').style.visibility = ver ? 'hidden' : '';
$('mini').className = e && !ver ? 'tocando' : '';
if (!e) { return; }
if ($('dNome').textContent !== e.item.name) { texto('dNome', e.item.name); }
texto('dQuem', quem);
if ($('dToca').innerHTML !== d) { $('dToca').innerHTML = d; }
capa = capa ? 'url("' + capa + '")' : 'none';
if (sp.capa !== capa) { sp.capa = capa; $('dGira').style.backgroundImage = capa; }
}
function spManda(metodo, caminho, corpo) {
spPede(metodo, caminho, corpo, spDepois);
}
function spDepois(erro) {
sp.msg = erro; desenhaMusica();
if (!erro) { setTimeout(function () { spAtualiza(); if (sp.aberto) { spAparelhos(); } }, 1000); }
}
function spToca() {
var e = sp.estado, toca = !!e && e.is_playing;
if (e) { e.is_playing = !toca; desenhaMusica(); }
spManda('PUT', toca ? '/me/player/pause' : '/me/player/play');
}
/* Volume do aparelho que está tocando, ou null se ele não informa. */
function volumeAtual() {
var d = sp.estado && sp.estado.device;
return d && d.supports_volume !== false && typeof d.volume_percent === 'number' ? d.volume_percent : null;
}
function desenhaVolume() {
var v = volumeAtual(), t = v === null ? '' : v + '%';
$('mVol').style.display = v === null ? 'none' : '';
$('mNivel').style.width = (v || 0) + '%';
if ($('mPorc').textContent === t) { return; }
texto('mPorc', t);
$('dVol').innerHTML = t && '<svg viewBox="0 0 24 24"><path d="M4 9.5v5h3.5L13 19V5L7.5 9.5zM17 9q2 3 0 6"/></svg>' + t;
}
var volEspera = null;
function spVolume(v) {
if (volumeAtual() === null) { sp.msg = 'Este aparelho não deixa mudar o volume por aqui.'; desenhaMusica(); return; }
v = Math.max(0, Math.min(100, Math.round(v))); sp.estado.device.volume_percent = v; sp.msg = ''; desenhaMusica();
/* vários toques seguidos viram um comando só */
clearTimeout(volEspera);
volEspera = setTimeout(function () { spManda('PUT', '/me/player/volume?volume_percent=' + v); }, 350);
}
/* Sem aparelho ativo mas só um disponível: toca nele. */
function spComeca(corpo, seFalhar) {
var l = sp.aparelhos || [], ativo = l.some(function (d) { return d.is_active; });
var caminho = '/me/player/play' + (!ativo && l.length === 1 ? '?device_id=' + encodeURIComponent(l[0].id) : '');
spPede('PUT', caminho, corpo, function (erro, v, http) {
if (erro && seFalhar && (http === 400 || http === 403)) { spComeca(seFalhar); return; }
spDepois(erro);
});
$('jMusica').scrollTop = 0;
}
function spBusca(termo) {
var vez = sp.busca = (sp.busca || 0) + 1, c = $('mResultados');
c.innerHTML = ''; c.style.display = 'none';
texto('mAviso', termo ? 'Buscando…' : 'Digite o nome da música ou do artista.');
if (!termo) { return; }
spPede('GET', '/search?type=track&limit=10&q=' + encodeURIComponent(termo), null, function (erro, v) {
if (vez !== sp.busca) { return; }
var l = !erro && v && v.tracks && v.tracks.items ? v.tracks.items.filter(function (t) { return t && t.uri; }) : [];
texto('mAviso', erro || (l.length ? 'Toque para ouvir. Depois dela, continua o álbum.' : 'Nada encontrado para "' + termo + '".'));
l.forEach(function (t) {
var b = document.createElement('button');
b.className = 'linha faixa'; b.appendChild(cria('span', '', 'fa', '')); b.appendChild(cria('span', '', 'fb', ''));
b.firstChild.textContent = t.name; b.lastChild.textContent = (t.artists || []).map(function (a) { return a.name; }).join(', ') + (t.album ? ', ' + t.album.name : '');
b.onclick = function () {
sp.msg = 'Abrindo ' + t.name + '…'; desenhaMusica();
var so = { uris: [t.uri] };
if (t.album && t.album.uri) { spComeca({ context_uri: t.album.uri, offset: { uri: t.uri } }, so); } else { spComeca(so); }
};
c.appendChild(b);
});
c.style.display = l.length ? '' : 'none';
});
}
function spLista(id, grupo, itens, nome, toque, aqui) {
var c = $(id); c.innerHTML = '';
itens.forEach(function (i) {
var b = document.createElement('button');
b.className = 'linha' + (aqui && aqui(i) ? ' aqui' : ''); b.textContent = nome(i); b.onclick = function () { toque(i); };
c.appendChild(b);
});
$(grupo).style.display = itens.length ? '' : 'none';
}
function spAparelhos() {
spPede('GET', '/me/player/devices', null, function (erro, v) {
var l = !erro && v && v.devices ? v.devices.filter(function (d) { return d.id && !d.is_restricted; }) : [];
sp.aparelhos = l;
spLista('mAparelhos', 'mGrupoAp', l, function (d) { return d.name + (d.is_active ? ' (tocando aqui)' : ''); }, function (d) {
spManda('PUT', '/me/player', { device_ids: [d.id], play: true });
}, function (d) { return d.is_active; });
});
}
function spPlaylists() {
spPede('GET', '/me/playlists?limit=30', null, function (erro, v) {
spLista('mPlaylists', 'mGrupoPl', !erro && v && v.items ? v.items.filter(function (p) { return p && p.uri; }) : [], function (p) { return p.name; }, function (p) {
spComeca({ context_uri: p.uri });
});
});
}
$('abrirMusica').onclick = $('miniNome').onclick = $('dGira').onclick = $('dTexto').onclick = function () {
sp.aberto = true; sp.msg = sp.estado ? '' : 'Carregando…';
desenhaMusica(); mostra('jMusica', true); $('jMusica').scrollTop = 0;
$('mGrupoAp').style.display = $('mGrupoPl').style.display = 'none';
spAtualiza(); spAparelhos(); spPlaylists();
};
$('mFechar').onclick = function () { sp.aberto = false; mostra('jMusica', false); };
$('miniToca').onclick = $('mToca').onclick = $('dToca').onclick = spToca;
$('mAntes').onclick = function () { spManda('POST', '/me/player/previous'); };
$('mDepois').onclick = $('dDepois').onclick = function () { spManda('POST', '/me/player/next'); };
$('mMenos').onclick = function () { spVolume(volumeAtual() - 10); };
$('mMais').onclick = function () { spVolume(volumeAtual() + 10); };
$('mTrilho').onclick = function (e) { var q = this.getBoundingClientRect(); spVolume((e.clientX - q.left) / q.width * 100); };
$('mBusca').onsubmit = function () { $('mTermo').blur(); spBusca($('mTermo').value.replace(/^\s+|\s+$/g, '')); return false; };
$('mResultados').style.display = 'none';
desenhaMusica();
setInterval(desenhaMusica, 5000);
setInterval(function () { if (A.google() && new Date().getTime() > sp.proxima) { spAtualiza(); } }, 1000);
})();
