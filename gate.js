/* Abre sempre em https (sem ele a senha não funciona) */
if(location.protocol==="http:"&&!/^(localhost|127\.)/.test(location.hostname)){location.replace("https:"+location.href.slice(5))}
/* Olhinho para ver a senha digitada */
(function(){var O='<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="#14284B" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/>';
function por(i){if(i.dataset.olho)return;i.dataset.olho=1;i.setAttribute("autocapitalize","none");i.setAttribute("autocorrect","off");i.spellcheck=false;
var w=document.createElement("div");w.style.cssText="position:relative;margin:"+(getComputedStyle(i).margin||"0");i.parentNode.insertBefore(w,i);w.appendChild(i);i.style.margin="0";i.style.width="100%";i.style.paddingRight="54px";
var b=document.createElement("button");b.type="button";b.style.cssText="position:absolute;right:4px;top:50%;transform:translateY(-50%);width:46px;height:46px;border:0;background:none;cursor:pointer;display:flex;align-items:center;justify-content:center";
function pinta(){var v=i.type==="text";b.innerHTML=O+(v?'<path d="M4 20L20 4"/>':'')+'</svg>';b.setAttribute("aria-label",v?"Esconder senha":"Mostrar senha")}
b.onclick=function(){i.type=i.type==="password"?"text":"password";pinta()};pinta();w.appendChild(b)}
function varre(){Array.prototype.forEach.call(document.querySelectorAll('input[type="password"]'),por)}
new MutationObserver(varre).observe(document.documentElement,{childList:true,subtree:true});varre()})();
(function(){var K="gate_suzana_ok",SALT="sr-suzana-2026",HASH="e7921377f3c934f90a8154849ca4589e586c3bcbffca5a7f8ae674e0a3e08fac",RESET="3",LK="suzana-gate";
try{if(sessionStorage.getItem(K)==="1")return}catch(e){}
var own=null;try{var o=JSON.parse(localStorage.getItem(LK));if(o&&o.v===RESET)own=o}catch(e){}
var st=document.createElement("style");st.textContent="main{display:none!important}";document.head.appendChild(st);
var d=document.createElement("div");d.style.cssText="position:fixed;left:0;top:0;right:0;bottom:0;background:#F8F5EF;z-index:9999;display:flex;align-items:center;justify-content:center;padding:24px;overflow:auto";document.body.appendChild(d);
var mode=own?"own":"prov",tmp="";
function hex(b){return Array.prototype.map.call(new Uint8Array(b),function(x){return("0"+x.toString(16)).slice(-2)}).join("")}
function dk(pw,salt){var e=new TextEncoder();return crypto.subtle.importKey("raw",e.encode(pw),"PBKDF2",false,["deriveBits"]).then(function(k){return crypto.subtle.deriveBits({name:"PBKDF2",salt:e.encode(salt),iterations:150000,hash:"SHA-256"},k,256)}).then(hex)}
function inp(id,ph){return '<input id="'+id+'" type="password" autocomplete="off" placeholder="'+ph+'" style="width:100%;font:inherit;font-size:19px;padding:14px;border:2px solid #E3DCCD;border-radius:14px;margin:0 0 10px">'}
function show(){var t,s,f;
if(mode==="own"){t="Área da Dra. Suzana";s="Digite a sua senha para entrar.";f=inp("g1","Sua senha")}
else if(mode==="prov"){t="Área da Dra. Suzana";s="Digite a senha provisória que você recebeu. Depois você cria a sua própria.";f=inp("g1","Senha provisória")}
else{t="Crie a sua senha";s="Escolha uma senha só sua (mínimo 6 caracteres). Depois disso, ninguém mais entra com a provisória neste aparelho.";f=inp("g1","Nova senha")+inp("g2","Repita a nova senha")}
d.innerHTML='<div style="max-width:360px;width:100%;text-align:center;font:18px/1.55 system-ui,-apple-system,sans-serif;color:#1D2433"><p style="font:italic 400 28px Poppins,system-ui,sans-serif;color:#14284B;margin:0 0 8px">'+t+'</p><p style="color:#5E6678;margin:0 0 14px">'+s+'</p>'+f+'<button id="gbt" type="button" style="width:100%;min-height:56px;border:0;border-radius:16px;background:#14284B;color:#fff;font:600 19px system-ui;cursor:pointer">'+(mode==="novo"?"Salvar e entrar":"Entrar")+'</button><p id="gerr" style="color:#9b3b3b;font-size:16px;margin:10px 0 0"></p>'+(mode==="own"?'<p style="font-size:15px;color:#5E6678;margin:14px 0 0">Esqueceu? Peça uma senha provisória nova para a Eve.</p>':'')+'</div>';
document.getElementById("gbt").onclick=go;document.getElementById("g1").onkeydown=function(e){if(e.key==="Enter")go()}}
function er(m){document.getElementById("gerr").textContent=m}
function ok(){try{sessionStorage.setItem(K,"1")}catch(e){}st.remove();d.remove()}
function go(){er("");if(!(window.crypto&&crypto.subtle)){er("Abra este endereço no Safari ou no Chrome.");return}var v=document.getElementById("g1").value;
if(mode==="own"){dk(v,own.s).then(function(h){if(h===own.h)ok();else er("Senha incorreta.")});return}
if(mode==="prov"){v=v.trim().toLowerCase();dk(v,SALT).then(function(h){if(h===HASH){tmp=v;mode="novo";show()}else er("Senha incorreta.")});return}
var v2=document.getElementById("g2").value;if(v.length<6){er("Use pelo menos 6 caracteres.");return}if(v!==v2){er("As senhas não são iguais.");return}if(v===tmp){er("Escolha uma senha diferente da provisória.");return}
var a=new Uint8Array(12);crypto.getRandomValues(a);var s=hex(a);dk(v,s).then(function(h){try{localStorage.setItem(LK,JSON.stringify({v:RESET,s:s,h:h}))}catch(e){}ok()})}
show()})();
