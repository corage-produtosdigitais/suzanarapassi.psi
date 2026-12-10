/* Yasmin: assistente virtual com respostas prontas. Não usa IA externa, não guarda nem envia o que é digitado. */
(function(){
var WA="https://wa.me/5511915638575?text="+encodeURIComponent("Olá, Suzana! Conversei com a Yasmin no seu app.");
function n(t){return t.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/[^a-z0-9 ]+/g," ").replace(/\s+/g," ").trim()}
var CRISE=/suicid|me matar|me mato|quero morrer|queria morrer|vontade de morrer|prefiro morrer|morrer logo|(quero|queria|vou) sumir|vontade de sumir|nao (quero|queria) (mais )?(viver|existir|estar viv)|nao (aguento|suporto) mais|tirar (a )?minha (propria )?vida|acabar com (a )?(minha vida|tudo)|me (machuc|cort|fer)(ar|o|ando|ei|ado|ada)\b|automutil|overdose|vida nao (tem|vale)/;
var RISCO=/(me |nos )(bate|bateu|agride|agrediu|ameaca|ameacou)|violencia|abuso|abusad|agressao|estupr/;
var R=[
["agendar",/agend|marcar|horario|consulta|vaga|whats|contato|telefone|falar com/,"Que bom! Você combina dia e horário direto com a Suzana pelo WhatsApp.",1],
["valor",/valor|preco|quanto|custa|pagamento|pix|cartao|convenio|plano de saude|reembolso/,"Valores, formas de pagamento e convênio são combinados direto com a Suzana.",1],
["onde",/online|presencial|onde|endereco|cidade|santo andre|local/,"A Suzana atende online e presencialmente em Santo André."],
["neuro",/neuro|avaliacao|laudo|teste/,"A avaliação neuropsicológica ajuda a compreender como sua mente funciona, identificando habilidades e possíveis dificuldades. A indicação é conversada com a Suzana.",1],
["terapia",/psicoterapia|terapia|como funciona|sessao/,"A psicoterapia é um espaço para reorganizar emoções, relações e escolhas.",1],
["crp",/crp|registro|quem e|suzana|formacao/,"Suzana Rapassi é psicóloga e neuropsicóloga, CRP 06/97725. Em \"Conheça a Suzana\" você sabe mais."],
["sigilo",/sigilo|segredo|privacidade|dados|grava/,"O que você escreve aqui não é salvo nem enviado. No atendimento, o sigilo é um dever previsto no Código de Ética do Psicólogo."],
["temas",/ansied|ansios|tdah|atencao|luto|perda|relacion|casamento|namoro|depend|limite|autoestima|autoconhec|emoc|triste|raiva|medo|cansa|culpa|solid|estress|sobrecarga/,"Sinto que isso é importante para você. A Suzana acolhe temas como ansiedade, TDAH, luto, relacionamentos, autoestima e regulação emocional. Eu não avalio nem faço diagnóstico; numa consulta vocês olham isso com cuidado.",1],
["eu",/voce e|robo|humana|psicologa\b|yasmin/,"Sou a Yasmin, assistente virtual. Não sou psicóloga e não faço atendimento psicológico."],
["oi",/^(oi+|ola|bom dia|boa tarde|boa noite)\b/,"Oi! Que bom ter você aqui. Posso tirar dúvidas sobre atendimento, avaliação e agendamento."],
["tchau",/obrigad|valeu|tchau/,"Eu que agradeço. Cuide-se bem!"]];
function responder(t){var s=n(t);
 if(CRISE.test(s))return{crise:1,t:"Sinto muito que você esteja passando por isso. Você não precisa ficar sozinha(o) agora. Ligue 188 (CVV, 24 horas, gratuito). Se houver risco imediato, ligue 192 (SAMU) ou vá ao pronto-socorro. Se puder, chame alguém de confiança para ficar com você."};
 if(RISCO.test(s))return{crise:1,t:"Sinto muito. Sua segurança vem primeiro. Em perigo agora, ligue 190. Para orientação sobre violência contra a mulher, ligue 180. Para apoio emocional, ligue 188 (CVV)."};
 for(var i=0;i<R.length;i++)if(R[i][1].test(s))return{t:R[i][2],wa:R[i][3]};
 return{t:"Essa eu não sei responder. A Suzana pode te ajudar direto.",wa:1}}
if(typeof module!=="undefined"){module.exports=responder;return}
var css=document.createElement("style");
css.textContent="#yb{position:fixed;right:14px;bottom:14px;z-index:60;border:1px solid #B8975A;background:#14284B;color:#fff;border-radius:99px;padding:13px 18px;font:500 15px Poppins,system-ui,sans-serif;cursor:pointer;box-shadow:0 8px 24px rgba(12,26,51,.3)}"+
"#yp{position:fixed;right:10px;left:10px;bottom:10px;z-index:70;max-width:400px;margin-left:auto;height:min(560px,82vh);display:flex;flex-direction:column;background:#F8F5EF;border:1px solid #B8975A;border-radius:22px;overflow:hidden;box-shadow:0 18px 50px rgba(12,26,51,.35)}#yp[hidden]{display:none}"+
"#yp header{background:#14284B;color:#fff;padding:12px 16px;display:flex;justify-content:space-between;align-items:center}#yp header small{display:block;font-size:12px;opacity:.8}#yp header button{background:none;border:0;color:#fff;font-size:26px;min-width:44px;min-height:44px;cursor:pointer}"+
"#ym{flex:1;overflow-y:auto;padding:14px;display:flex;flex-direction:column;gap:8px}#ym p{margin:0;padding:10px 14px;border-radius:16px;font-size:15px;max-width:88%;background:#fff;border:1px solid #E3DCCD}#ym p.eu{align-self:flex-end;background:#14284B;color:#fff}#ym p.sos{border:2px solid #14284B}"+
"#ym a{align-self:flex-start;border:1px solid #B8975A;border-radius:99px;padding:8px 14px;font-size:14px;color:#14284B;text-decoration:none}"+
"#yc{display:flex;flex-wrap:wrap;gap:6px;padding:0 12px 8px}#yc button{border:1px solid #E3DCCD;background:#fff;border-radius:99px;padding:7px 12px;font:400 13.5px Poppins,system-ui,sans-serif;color:#14284B;cursor:pointer}"+
"#yf{display:flex;gap:8px;padding:0 12px 12px}#yf input{flex:1;min-width:0;font:inherit;font-size:16px;padding:10px 14px;border:1px solid #E3DCCD;border-radius:99px}#yf button{border:0;background:#14284B;color:#fff;border-radius:99px;padding:0 16px;font:500 14px Poppins,system-ui,sans-serif;cursor:pointer}";
document.head.appendChild(css);
var b=document.createElement("button");b.id="yb";b.type="button";b.textContent="Fale com a Yasmin";
var p=document.createElement("div");p.id="yp";p.hidden=true;p.setAttribute("role","dialog");p.setAttribute("aria-label","Yasmin, assistente virtual");
p.innerHTML='<header><div><b>Yasmin</b><small>Assistente virtual · não é psicóloga</small></div><button type="button" aria-label="Fechar">×</button></header><div id="ym" aria-live="polite"></div><div id="yc"></div><form id="yf"><input aria-label="Sua dúvida" placeholder="Escreva sua dúvida" maxlength="300" autocomplete="off"><button>Enviar</button></form>';
document.body.appendChild(b);document.body.appendChild(p);
var m=p.querySelector("#ym"),inp=p.querySelector("input");
function msg(t,c){var e=document.createElement("p");e.textContent=t;if(c)e.className=c;m.appendChild(e);m.scrollTop=m.scrollHeight;return e}
function link(h,t){var a=document.createElement("a");a.href=h;a.textContent=t;a.target="_blank";a.rel="noopener";m.appendChild(a);m.scrollTop=m.scrollHeight}
function perguntar(t){p.querySelector("#yc").style.display="none";msg(t,"eu");var r=responder(t),e=msg(r.t,r.crise?"sos":"");if(r.crise){link("tel:188","Ligar 188");link("tel:192","Ligar 192")}else if(r.wa)link(WA,"Agendar pelo WhatsApp");m.scrollTop=e.offsetTop-m.offsetTop-60}
["Como agendar?","Atende online?","Qual o valor?","Avaliação neuropsicológica"].forEach(function(t){var x=document.createElement("button");x.type="button";x.textContent=t;x.onclick=function(){perguntar(t)};p.querySelector("#yc").appendChild(x)});
msg("Oi! Sou a Yasmin, assistente virtual da Suzana. Tiro dúvidas sobre o atendimento. Não faço atendimento psicológico nem diagnóstico. Em sofrimento intenso, ligue 188 (CVV).");
b.onclick=function(){p.hidden=false;b.hidden=true};
p.querySelector("header button").onclick=function(){p.hidden=true;b.hidden=false;b.focus()};
p.addEventListener("keydown",function(e){if(e.key==="Escape")p.querySelector("header button").click()});
p.querySelector("form").onsubmit=function(e){e.preventDefault();var t=inp.value.trim();if(t){inp.value="";perguntar(t)}};
})();
