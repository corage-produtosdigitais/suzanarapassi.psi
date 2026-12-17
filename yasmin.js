/* IAsmin: assistente virtual com respostas prontas. Não usa IA externa, não guarda nem envia o que é digitado. */
(function(){
var WA="https://wa.me/5511915638575?text="+encodeURIComponent("Olá, Suzana! Conversei com a IAsmin no seu app.");
function n(t){return t.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/[^a-z0-9 ]+/g," ").replace(/\s+/g," ").trim()}
var CRISE=/suicid|me matar|me mato|quero morrer|queria morrer|vontade de morrer|prefiro morrer|morrer logo|(quero|queria|vou) sumir|vontade de sumir|nao (quero|queria) (mais )?(viver|existir|estar viv)|nao (aguento|suporto) mais|tirar (a )?minha (propria )?vida|acabar com (a )?(minha vida|tudo)|me (machuc|cort|fer)(ar|o|ando|ei|ado|ada)\b|automutil|overdose|vida nao (tem|vale)/;
var RISCO=/(me |nos )(bate|bateu|agride|agrediu|ameaca|ameacou)|violencia|abuso|abusad|agressao|estupr/;
var R=[
["agendar",/agend|marcar|horario|consulta|vaga|whats|contato|telefone|falar com/,"Que bom que você quer dar esse passo. Chama a Suzana no WhatsApp e vocês combinam o dia e o horário, tá?",1],
["valor",/valor|preco|quanto|custa|pagamento|pix|cartao|convenio|plano de saude|reembolso/,"Entendo, é importante se organizar. Valor, pagamento e convênio você vê direto com a Suzana, combinado?",1],
["onde",/online|presencial|onde|endereco|cidade|santo andre|local/,"Dos dois jeitos: online ou presencial, em Santo André. Você escolhe o que cabe melhor na sua rotina."],
["neuro",/neuro|avaliacao|laudo|teste/,"É um jeito de entender como a sua mente funciona: o que flui bem e onde pode haver dificuldade. Conversa com a Suzana para ver se é o seu caso.",1],
["terapia",/psicoterapia|terapia|como funciona|sessao/,"É um espaço seu, para reorganizar emoções, relações e escolhas. Com calma, mas olhando de verdade para o que importa.",1],
["crp",/crp|registro|quem e|suzana|formacao/,"A Suzana é psicóloga, CRP 06/97725, e faz avaliação neuropsicológica. Em \"Conheça a Suzana\" eu te mostro mais dela."],
["sigilo",/sigilo|segredo|privacidade|dados|grava/,"Pode ficar tranquila(o): o que você escreve aqui não é salvo nem enviado. E no atendimento, o sigilo é um dever do Código de Ética do Psicólogo."],
["temas",/ansied|ansios|tdah|atencao|luto|perda|relacion|casamento|namoro|depend|limite|autoestima|autoconhec|emoc|triste|raiva|medo|cansa|culpa|solid|estress|sobrecarga/,"Imagino que não esteja leve, e que bom que você falou. A Suzana acolhe temas como ansiedade, TDAH, luto, relacionamentos e autoestima. Aqui eu não avalio nem diagnostico, e não vou arriscar palpite: isso merece uma consulta.",1],
["eu",/voce e|robo|humana|psicologa\b|yasmin/,"Sou a IAsmin, assistente virtual. Converso com carinho, mas não sou uma pessoa nem psicóloga. Para te acompanhar de verdade, é com a Suzana."],
["oi",/^(oi+|ola|bom dia|boa tarde|boa noite)\b/,"Oi! Que bom te ver por aqui. Me conta: o que você quer saber?"],
["tchau",/obrigad|valeu|tchau/,"Eu que agradeço. Se cuida de verdade, tá?"]];
function responder(t){var s=n(t);
 if(CRISE.test(s))return{crise:1,t:"Sinto muito que você esteja passando por isso. Você não precisa ficar sozinha(o) agora. Ligue 188 (CVV, 24 horas, gratuito). Se houver risco imediato, ligue 192 (SAMU) ou vá ao pronto-socorro. Se puder, chame alguém de confiança para ficar com você."};
 if(RISCO.test(s))return{crise:1,t:"Sinto muito. Sua segurança vem primeiro. Em perigo agora, ligue 190. Para orientação sobre violência contra a mulher, ligue 180. Para apoio emocional, ligue 188 (CVV)."};
 for(var i=0;i<R.length;i++)if(R[i][1].test(s))return{t:R[i][2],wa:R[i][3]};
 return{t:"Essa eu não sei te responder, e prefiro não inventar. Chama a Suzana que ela te explica.",wa:1}}
if(typeof module!=="undefined"){module.exports=responder;return}
var css=document.createElement("style");
var ROBO='<svg viewBox="0 0 48 48" width="34" height="34" aria-hidden="true"><defs><linearGradient id="ouroR" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F3DFA6"/><stop offset=".55" stop-color="#C9A45C"/><stop offset="1" stop-color="#9C7B37"/></linearGradient></defs><path d="M24 13V7" stroke="url(#ouroR)" stroke-width="2.5"/><circle cx="24" cy="6" r="3.2" fill="url(#ouroR)"/><rect x="4" y="21" width="6" height="12" rx="3" fill="url(#ouroR)"/><rect x="38" y="21" width="6" height="12" rx="3" fill="url(#ouroR)"/><rect x="8" y="12" width="32" height="29" rx="11" fill="url(#ouroR)"/><rect x="13" y="18" width="22" height="15" rx="7.5" fill="#14284B"/><circle cx="19" cy="24.5" r="2.6" fill="#F3DFA6"/><circle cx="29" cy="24.5" r="2.6" fill="#F3DFA6"/><path d="M20 29q4 2.6 8 0" stroke="#F3DFA6" stroke-width="1.8" fill="none" stroke-linecap="round"/></svg>';
css.textContent="@keyframes yas-brilho{0%,100%{box-shadow:0 0 0 1px #C9A45C,0 0 8px 1px rgba(243,223,166,.45)}50%{box-shadow:0 0 0 2px #F3DFA6,0 0 22px 7px rgba(232,196,110,.85)}}@keyframes yas-reflexo{0%,55%{left:-60%}100%{left:130%}}#yb .yo{overflow:hidden;position:relative;animation:yas-brilho 2.2s ease-in-out infinite}#yb .yo::after{content:\"\";position:absolute;top:0;bottom:0;left:-60%;width:40%;background:linear-gradient(105deg,transparent,rgba(243,223,166,.55),transparent);animation:yas-reflexo 3s ease-in-out infinite;pointer-events:none}@media (prefers-reduced-motion:reduce){#yb .yo{animation:none;box-shadow:0 0 0 1px #C9A45C,0 0 14px 3px rgba(232,196,110,.6)}#yb .yo::after{display:none}}#yb{position:fixed;right:8px;top:100px;z-index:60;display:flex;flex-direction:column;align-items:center;gap:6px;border:0;background:none;padding:0;cursor:pointer;font-family:Poppins,system-ui,sans-serif}#yb .yo{width:52px;height:52px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:#14284B;border:1px solid #B8975A}#yb .yl{background:rgba(12,26,51,.85);color:#fff;border-radius:10px;padding:3px 7px;font-size:10.5px;line-height:1.25;text-align:center}"+
"#yp{position:fixed;right:10px;left:10px;top:10px;z-index:70;max-width:400px;margin-left:auto;height:min(560px,82vh);display:flex;flex-direction:column;background:#F8F5EF;border:1px solid #B8975A;border-radius:22px;overflow:hidden;box-shadow:0 18px 50px rgba(12,26,51,.35)}#yp[hidden]{display:none}#yb[hidden]{display:none}#yp header .quem{display:flex;gap:10px;align-items:center}"+
"#yp header{background:#14284B;color:#fff;padding:12px 16px;display:flex;justify-content:space-between;align-items:center}#yp header small{display:block;font-size:12px;opacity:.8}#yp header button{background:none;border:0;color:#fff;font-size:26px;min-width:44px;min-height:44px;cursor:pointer}"+
"#ym{flex:1;overflow-y:auto;padding:14px;display:flex;flex-direction:column;gap:8px}#ym p{margin:0;padding:10px 14px;border-radius:16px;font-size:15px;max-width:88%;background:#fff;border:1px solid #E3DCCD}#ym p.eu{align-self:flex-end;background:#14284B;color:#fff}#ym p.sos{border:2px solid #14284B}"+
"#ym a{align-self:flex-start;border:1px solid #B8975A;border-radius:99px;padding:8px 14px;font-size:14px;color:#14284B;text-decoration:none}"+
"#yc{display:flex;flex-wrap:wrap;gap:6px;padding:0 12px 8px}#yc button{border:1px solid #E3DCCD;background:#fff;border-radius:99px;padding:7px 12px;font:400 13.5px Poppins,system-ui,sans-serif;color:#14284B;cursor:pointer}"+
"#yf{display:flex;gap:8px;padding:0 12px 12px}#yf input{flex:1;min-width:0;font:inherit;font-size:16px;padding:10px 14px;border:1px solid #E3DCCD;border-radius:99px}#yf button{border:0;background:#14284B;color:#fff;border-radius:99px;padding:0 16px;font:500 14px Poppins,system-ui,sans-serif;cursor:pointer}";
document.head.appendChild(css);
var b=document.createElement("button");b.id="yb";b.type="button";b.innerHTML='<span class="yo">'+ROBO+'</span><span class="yl">IAsmin<br>assistente virtual</span>';b.setAttribute("aria-label","Fale com a IAsmin, assistente virtual");
var p=document.createElement("div");p.id="yp";p.hidden=true;p.setAttribute("role","dialog");p.setAttribute("aria-label","IAsmin, assistente virtual");
p.innerHTML='<header><div class="quem">'+ROBO.replace(/ouroR/g,"ouroP")+'<div><b>IAsmin</b><small>Assistente virtual · não é psicóloga</small></div></div><button type="button" aria-label="Fechar">×</button></header><div id="ym" aria-live="polite"></div><div id="yc"></div><form id="yf"><input aria-label="Sua dúvida" placeholder="Escreva sua dúvida" maxlength="300" autocomplete="off"><button>Enviar</button></form>';
document.body.appendChild(b);document.body.appendChild(p);
var topo=document.querySelector(".topo");if(topo)b.style.top=(topo.offsetHeight+10)+"px";
var m=p.querySelector("#ym"),inp=p.querySelector("input");
function msg(t,c){var e=document.createElement("p");e.textContent=t;if(c)e.className=c;m.appendChild(e);m.scrollTop=m.scrollHeight;return e}
function link(h,t){var a=document.createElement("a");a.href=h;a.textContent=t;a.target="_blank";a.rel="noopener";m.appendChild(a);m.scrollTop=m.scrollHeight}
function perguntar(t){p.querySelector("#yc").style.display="none";msg(t,"eu");var r=responder(t);if(r.crise)return mostrar(r);var d=msg("digitando…");setTimeout(function(){d.remove();mostrar(r)},900)}
function mostrar(r){var e=msg(r.t,r.crise?"sos":"");if(r.crise){link("tel:188","Ligar 188");link("tel:192","Ligar 192");link(WA,"Depois, agendar com a Suzana")}else if(r.wa)link(WA,"Agendar pelo WhatsApp");m.scrollTop=e.offsetTop-m.offsetTop-60}
["Como agendar?","Atende online?","Qual o valor?","Avaliação neuropsicológica"].forEach(function(t){var x=document.createElement("button");x.type="button";x.textContent=t;x.onclick=function(){perguntar(t)};p.querySelector("#yc").appendChild(x)});
msg("Oi, eu sou a IAsmin, assistente virtual da Suzana. Pode perguntar sobre o atendimento, sem cerimônia. Só um combinado: não faço terapia nem diagnóstico.");
b.onclick=function(){p.hidden=false;b.hidden=true};
p.querySelector("header button").onclick=function(){p.hidden=true;b.hidden=false;b.focus()};
p.addEventListener("keydown",function(e){if(e.key==="Escape")p.querySelector("header button").click()});
p.querySelector("form").onsubmit=function(e){e.preventDefault();var t=inp.value.trim();if(t){inp.value="";perguntar(t)}};
})();
