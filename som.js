(function(){var A,on=true;try{on=localStorage.getItem("suzana-som")!=="0"}catch(e){}
function nota(f,t){var o=A.createOscillator(),g=A.createGain(),n=A.currentTime+t;o.type="sine";o.frequency.value=f;g.gain.setValueAtTime(0,n);g.gain.linearRampToValueAtTime(.045,n+.015);g.gain.exponentialRampToValueAtTime(.0001,n+.45);o.connect(g);g.connect(A.destination);o.start(n);o.stop(n+.5)}
function toca(){if(!on)return;try{A=A||new(window.AudioContext||window.webkitAudioContext)();A.resume();nota(880,0);nota(1318.5,.07)}catch(e){}}
var b=document.createElement("button");b.id="som";b.type="button";
function pinta(){b.textContent="\u266A";b.style.opacity=on?1:.45;b.style.textDecoration=on?"none":"line-through";b.setAttribute("aria-label",on?"Desligar sons":"Ligar sons");b.setAttribute("aria-pressed",on)}
b.onclick=function(){on=!on;try{localStorage.setItem("suzana-som",on?"1":"0")}catch(e){}pinta();toca()};pinta();document.body.appendChild(b);
document.addEventListener("click",function(e){var x=e.target.closest("a,button,summary");if(!x||x===b||x.closest("#vb"))return;toca();
if(on&&x.tagName==="A"&&!x.target&&/\.html/.test(x.getAttribute("href")||"")&&!e.metaKey&&!e.ctrlKey){e.preventDefault();setTimeout(function(){location.href=x.href},180)}})})();
