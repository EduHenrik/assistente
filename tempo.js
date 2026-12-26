/* Temperatura na tela inicial. Previsão da Open-Meteo, buscada pelo script do Google, que o iPad antigo consegue acessar. */
(function () {
'use strict';
var A = window.Assistente, $ = A.$;
function cria(tag, id, classe, conteudo) { var e = document.createElement(tag); if (id) { e.id = id; } if (classe) { e.className = classe; } if (conteudo) { e.textContent = conteudo; } return e; }
document.head.appendChild(cria('style', '', '', '#tempo { position: absolute; left: 0; right: 0; bottom: 211px; height: 28px; line-height: 28px; font-size: 18px; font-weight: 600; text-align: center; white-space: nowrap; overflow: hidden; }#tempo svg { width: 26px; height: 26px; stroke-width: 2; margin: -4px 7px 0 0; }#tempo b { font-size: 24px; font-weight: 700; margin-right: 8px; }#tempo.lado { right: 46%; text-align: left; padding-left: 8px; }#tempo.lado .resto { display: none; }#proxAlarme.lado { left: 46%; text-align: right; padding-right: 8px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }@media (max-width: 700px) { #tempo { display: none; } }'));
var linha = cria('div', 'tempo'); $('relogio').appendChild(linha);
var SOL = '<circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.4M12 19.1v2.4M2.5 12h2.4M19.1 12h2.4M5.3 5.3L7 7M17 17l1.7 1.7M18.7 5.3L17 7M7 17l-1.7 1.7"/>',
LUA = '<path d="M19.5 14.5A8 8 0 0 1 9.5 4.5a8 8 0 1 0 10 10z"/>',
NUVEM = '<path d="M7 18.5a4.2 4.2 0 0 1-.3-8.4 5.6 5.6 0 0 1 10.8 1 3.8 3.8 0 0 1-.5 7.4z"/>',
CHUVA = '<path d="M7 14.5a4 4 0 0 1-.3-8 5.6 5.6 0 0 1 10.8 1 3.6 3.6 0 0 1-.5 7zM8.5 17.5l-1 3M12.5 17.5l-1 3M16.5 17.5l-1 3"/>',
RAIO = '<path d="M7 14.5a4 4 0 0 1-.3-8 5.6 5.6 0 0 1 10.8 1 3.6 3.6 0 0 1-.5 7M12.8 12l-2.6 4.4h3.4L11 21"/>';
function nome(c, dia) {
if (c === 0) { return [dia ? SOL : LUA, dia ? 'Ensolarado' : 'Céu limpo']; }
if (c <= 2) { return [dia ? SOL : LUA, c === 1 ? 'Poucas nuvens' : 'Parcialmente nublado']; }
if (c === 3) { return [NUVEM, 'Nublado']; }
if (c === 45 || c === 48) { return [NUVEM, 'Neblina']; }
if (c >= 95) { return [RAIO, 'Trovoada']; }
if (c >= 71 && c <= 77 || c === 85 || c === 86) { return [CHUVA, 'Neve']; }
if (c >= 51 && c <= 57) { return [CHUVA, 'Garoa']; }
return [CHUVA, c === 65 || c === 82 ? 'Chuva forte' : 'Chuva'];
}
function le(k) { try { return localStorage.getItem(k) || ''; } catch (e) { return ''; } }
function grava(k, v) { try { localStorage.setItem(k, v); } catch (e) { return; } }
var dado = null, buscando = false, proxima = 0;
try { dado = JSON.parse(le('tempo')); } catch (e) { dado = null; }
function desenha() {
var velho = !dado || new Date().getTime() - dado.quando > 2 * 3600000, n;
linha.innerHTML = '';
if (velho) { return; }
n = nome(dado.codigo, dado.dia);
linha.innerHTML = '<svg viewBox="0 0 24 24">' + n[0] + '</svg>';
linha.appendChild(cria('b', '', '', Math.round(dado.agora) + '°'));
linha.appendChild(cria('span', '', '', n[1]));
linha.appendChild(cria('span', '', 'resto', ', ' + Math.round(dado.min) + '° a ' + Math.round(dado.max) + '°' + (dado.chuva >= 20 ? ', chuva ' + Math.round(dado.chuva) + '%' : '')));
}
function busca() {
var g = A.google(), cidade = le('cidade');
if (!g || buscando) { return; }
buscando = true; proxima = new Date().getTime() + 15 * 60000;
A.chamaGoogle(g, { acao: 'tempo', cidade: cidade }, function (erro, itens, v) {
buscando = false;
if (cidade !== le('cidade')) { busca(); return; }
if (erro || !v) { proxima = new Date().getTime() + 3 * 60000; diz('Não consegui buscar a temperatura. Tento de novo em alguns minutos.'); return; }
if (v.erro) { diz('Não achei essa cidade. Escreva só o nome, como "Fortaleza".'); return; }
dado = v; dado.quando = new Date().getTime(); grava('tempo', JSON.stringify(dado));
diz('Mostrando: ' + dado.lugar + '. Previsão: Open-Meteo.'); desenha();
});
}
/* Campo da cidade em Ajustes */
var cab = cria('div', '', 'cab', 'Temperatura'), grupo = cria('div', '', 'grupo'), nota = cria('p', 'cidadeMsg', 'nota');
grupo.innerHTML = '<div class="linha"><input id="aCidade" class="campo todo" type="text" maxlength="60" autocomplete="off" autocorrect="off" placeholder="Cidade" aria-label="Cidade da temperatura"></div>';
var antes = $('aNoite').parentNode.parentNode.previousElementSibling, pai = antes.parentNode;
pai.insertBefore(cab, antes); pai.insertBefore(grupo, antes); pai.insertBefore(nota, antes);
function diz(t) { nota.textContent = t; }
$('aCidade').value = le('cidade');
diz(dado && dado.lugar ? 'Mostrando: ' + dado.lugar + '. Previsão: Open-Meteo.' : 'Previsão: Open-Meteo.');
$('aCidade').onchange = function () { grava('cidade', this.value.replace(/^\s+|\s+$/g, '')); diz('Buscando…'); busca(); };
setInterval(function () {
var alarme = $('proxAlarme'), lado = alarme.textContent && linha.firstChild ? 'lado' : '';
if (alarme.className !== lado) { alarme.className = linha.className = lado; }
if (new Date().getTime() > proxima) { desenha(); busca(); }
}, 2000);
desenha();
})();
