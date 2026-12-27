/* Câmera de casa: vídeo da ponte (go2rtc) no Wi-Fi local. O endereço fica só neste iPad. */
(function () {
'use strict';
var A = window.Assistente, $ = A.$, texto = A.texto, mostra = A.mostra;
function cria(tag, id, classe, conteudo) { var e = document.createElement(tag); if (id) { e.id = id; } if (classe) { e.className = classe; } if (conteudo) { e.textContent = conteudo; } return e; }
document.head.appendChild(cria('style', '', '', '#abrirCamera { width: 54px; height: 54px; border-radius: 27px; right: 62px; }body #data { padding: 13px 122px 0; font-size: 20px; }#jCamera { z-index: 6; }#jCamera .miolo { width: 860px; }#kTela { position: relative; height: 0; padding-bottom: 56.25%; margin-bottom: 14px; border-radius: 16px; overflow: hidden; background: #000; }#kTela p { position: absolute; left: 0; right: 0; top: 45%; text-align: center; font-size: 18px; color: #fff; }#kTela video { position: absolute; left: 0; top: 0; width: 100%; height: 100%; }#kMini { display: none; }#jCamera.mini { left: auto; top: auto; right: 40px; bottom: 36%; width: 356px; height: 248px; z-index: 4; overflow: hidden; background: none; border-radius: 22px; }#jCamera.mini .miolo { width: 100%; max-width: none; height: 248px; margin: 0; padding: 0; border-radius: 22px; background-color: #14244e; }#jCamera.mini .topo, #jCamera.mini .extra { display: none; }#jCamera.mini #kTela { height: 200px; padding: 0; margin: 0; border-radius: 0; }#jCamera.mini #kMini { display: block; height: 48px; }#kMini button { float: left; width: 50%; height: 48px; font-size: 17px; font-weight: 600; color: #cfe6ff; }#kCampo .campo.todo { width: 78%; }#kSalvar { position: absolute; right: 0; top: 0; height: 54px; padding: 0 16px; font-weight: 600; color: #cfe6ff; }@media (orientation: portrait) { body #data { font-size: 23px; padding-top: 11px; }#jCamera.mini { right: auto; left: 20px; bottom: 54%; margin-bottom: -32px; } }@media (max-width: 700px) { #abrirCamera { width: 44px; height: 44px; right: 50px; }body #data { padding: 9px 98px 0; font-size: 13px; }#jCamera.mini { left: 50%; margin-left: -178px; bottom: 20px; margin-bottom: 0; } }'));
var botao = cria('button', 'abrirCamera', 'topoIcone');
botao.setAttribute('aria-label', 'Câmera');
botao.innerHTML = '<svg viewBox="0 0 24 24"><circle cx="12" cy="9.5" r="6.5"/><circle cx="12" cy="9.5" r="2.3"/><path d="M8.5 15.2L7 20.5h10l-1.5-5.3"/></svg>';
$('relogio').appendChild(botao);
var janela = cria('div', 'jCamera', 'janela some');
janela.innerHTML = '<div class="miolo"><div class="topo"><button id="kMinimizar" class="esq some">Minimizar</button><h2>Câmera</h2><button id="kFechar" class="dirt">OK</button></div><div id="kTela" class="some"><p>Conectando à câmera…</p></div><div id="kMini"><button id="kAmpliar">Ampliar</button><button id="kSai">Fechar</button></div><p id="kAviso" class="nota extra"></p><div class="grupo extra"><a id="kSafari" class="linha azul some" target="_blank" rel="noopener">Abrir no Safari</a><button id="kTrocar" class="linha azul some">Trocar endereço</button></div><form id="kCampo" class="grupo extra some" action="#"><div class="linha"><input id="kEndereco" class="campo todo" type="text" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" placeholder="192.168.3.20" aria-label="Endereço da ponte da câmera"><button id="kSalvar" type="submit">Salvar</button></div></form></div>';
document.body.appendChild(janela);
var video = null, vigia = null, ultimo = 0, parado = 0, tocou = false;
function endereco() { try { return localStorage.getItem('camera') || ''; } catch (e) { return ''; } }
/* Aceita só o IP, IP:porta ou o endereço inteiro que o Mac mostrou. */
function limpa(t) {
var m = /^\s*(?:https?:\/\/)?([a-z0-9][a-z0-9.-]*)(?::(\d{1,5}))?(?:\/\S*)?\s*$/i.exec(t);
return m ? 'http://' + m[1] + ':' + (m[2] || '1984') + '/api/stream.m3u8?src=camera' : '';
}
function mini(sim) {
janela.className = janela.className.replace(/ ?mini/g, '') + (sim ? ' mini' : '');
$('lista').className = sim ? 'comVideo' : ''; janela.scrollTop = 0;
}
function para() {
clearInterval(vigia);
if (video) { video.pause(); video.removeAttribute('src'); video.load(); video.parentNode.removeChild(video); video = null; }
mostra('kTela', false); mostra('kMinimizar', false); mini(false);
}
function carrega() { ultimo = 0; parado = 0; video.src = endereco() + '&t=' + new Date().getTime(); video.load(); var p = video.play(); if (p && p['catch']) { p['catch'](function () { return; }); } }
function liga() {
para(); tocou = false;
mostra('kCampo', false); mostra('kTrocar', true); mostra('kSafari', true); mostra('kTela', true); mostra('kMinimizar', true);
$('kSafari').href = endereco(); texto('kAviso', '');
video = cria('video');
['playsinline', 'webkit-playsinline', 'muted', 'controls'].forEach(function (a) { video.setAttribute(a, ''); });
video.muted = true;
$('kTela').appendChild(video); carrega();
/* Se a imagem congelar, reconecta sozinho. */
vigia = setInterval(function () {
if (!video) { return; }
if (video.currentTime > ultimo) { ultimo = video.currentTime; parado = 0; if (!tocou) { tocou = true; } texto('kAviso', ''); return; }
if (video.paused && tocou) { return; }
parado += 2;
if (parado === 16) { texto('kAviso', tocou ? 'A imagem parou. Reconectando…' : 'A câmera não abriu. Veja se a ponte está ligada no Mac, se ele não dormiu e se o iPad está no Wi-Fi de casa. Se estiver tudo certo, toque em "Abrir no Safari".'); mini(false); carrega(); }
}, 2000);
}
function pede() { para(); mostra('kSafari', false); mostra('kTrocar', false); mostra('kCampo', true); $('kEndereco').value = endereco().replace(/^http:\/\/|\/api.*$/g, ''); texto('kAviso', 'Digite o endereço que o Mac mostrou em "PONTE LIGADA". Bastam os números, como 192.168.3.20.'); }
botao.onclick = function () {
if (/mini/.test(janela.className)) { mini(false); return; }
mostra('jCamera', true); janela.scrollTop = 0;
if (endereco()) { liga(); } else { pede(); }
};
$('kCampo').onsubmit = function () {
var u = limpa($('kEndereco').value); $('kEndereco').blur();
if (!u) { texto('kAviso', 'Esse endereço não parece certo. Digite como 192.168.3.20.'); return false; }
try { localStorage.setItem('camera', u); } catch (e) { texto('kAviso', 'O iPad não deixou salvar.'); return false; }
liga(); return false;
};
$('kTrocar').onclick = pede;
$('kMinimizar').onclick = function () { mini(true); };
$('kAmpliar').onclick = function () { mini(false); };
$('kSafari').onclick = function () { if (video) { video.pause(); } };
$('kSai').onclick = $('kFechar').onclick = function () { para(); mostra('jCamera', false); };
})();
