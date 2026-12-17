/* Criar Reels: foto + frase entre aspas + efeito. Tudo feito no próprio celular. */
(function(){
var F=[["Você não precisa dar conta de tudo sozinha.","Sobrecarga emocional","sobrecargaemocional"],
["Cuidar de si também é um compromisso.","Autocuidado","autocuidado"],
["Cada história tem o seu tempo.","Processo na psicoterapia","psicoterapia"],
["Dizer não também é uma forma de se cuidar.","Limites","limites"],
["Dar nome ao que se sente já é um começo.","Regulação emocional","regulacaoemocional"],
["Ansiedade não é frescura. Ela merece atenção.","Ansiedade","ansiedade"]];
var $=function(i){return document.getElementById(i)},cv=$("rcv"),c=cv.getContext("2d"),W=720,H=1280,DUR=8,img=new Image(),P="Poppins,system-ui,sans-serif",raf=0,gravando=false,arq=null,url=null;
F.forEach(function(f,i){$("rfr").add(new Option(f[0],i))});$("rfr").add(new Option("Escrever a minha frase","x"));
function frase(){return $("rfr").value==="x"?($("rtx").value.trim()||"Escreva a sua frase"):F[$("rfr").value][0]}
function linhas(t,max){var p=t.split(/\s+/),l=[],a="";p.forEach(function(w){var n=a?a+" "+w:w;if(c.measureText(n).width>max&&a){l.push(a);a=w}else a=n});if(a)l.push(a);return l}
var EX={telas:"Você anda no automático?\nDorme, acorda e só resolve coisas\nParar um pouco também é cuidado\nVamos conversar? Link na bio",lista:"Sinais de sobrecarga\nCansaço que não passa\nIrritação com pouco\nDificuldade de descansar",mito:"Terapia é só para quem está muito mal\nTerapia também é prevenção e autoconhecimento",perg:"Como saber se é hora de buscar terapia?\nQuando o que você sente começa a pesar no seu dia"};
function fmt(){return $("rfm").value}
function textos(){var l=($("rls").value||"").split("\n").map(function(a){return a.trim()}).filter(Boolean).slice(0,fmt()==="mito"||fmt()==="perg"?2:6);return l.length?l:["Escreva os seus textos"]}
function duracao(){return fmt()==="frase"?8:Math.max(6,textos().length*3)}
function assina(){c.globalAlpha=1;c.fillStyle="#c9a96a";c.font="500 27px "+P;c.fillText("@psi.suzanarapassi",W/2,H-110);c.fillStyle="#E9E2D2";c.font="300 21px "+P;c.fillText("Psicóloga · CRP 06/97725",W/2,H-70)}
function bloco(t,tam,max,maxl){var l;tam+=2;do{tam-=2;c.font="500 "+tam+"px "+P;l=linhas(t,max)}while(l.length>maxl&&tam>24);return{l:l,tam:tam,lh:tam*1.35}}
function varias(t){var f=fmt(),L=textos(),n=L.length;c.save();c.textAlign="center";
if(f==="lista"){var passo=DUR/n,T=bloco(L[0],46,560,3),y=700;c.fillStyle="#F8F5EF";T.l.forEach(function(x){c.fillText(x,W/2,y);y+=T.lh});c.fillStyle="#B8975A";c.fillRect(W/2-45,y-20,90,2);y+=40;
for(var i=1;i<n;i++){var B=bloco(L[i],34,540,2);c.globalAlpha=Math.max(0,Math.min(1,(t-i*passo*.9)/.6));c.fillStyle="#F8F5EF";B.l.forEach(function(x){c.fillText(x,W/2,y);y+=B.lh});y+=22}}
else{var i2=Math.min(n-1,Math.floor(t/(DUR/n))),r=t-i2*(DUR/n),K=f==="mito"?["MITO","VERDADE"]:f==="perg"?["PERGUNTA","RESPOSTA"]:null,B2=bloco(L[i2],50,560,6),y2=920-B2.l.length*B2.lh/2;c.globalAlpha=Math.max(0,Math.min(1,r/.6));
c.fillStyle="#c9a96a";c.font="500 28px "+P;c.fillText(K?K[i2]||"":(i2+1)+" de "+n,W/2,y2-30);c.font="500 "+B2.tam+"px "+P;c.fillStyle="#F8F5EF";B2.l.forEach(function(x,j){c.fillText(x,W/2,y2+45+j*B2.lh)})}
assina();c.restore()}
function quadro(t){var k=Math.min(1,t/DUR),ef=$("ref").value,z=1.02,dx=0;
if(ef==="zoom")z=1+.14*k;if(ef==="afasta")z=1.16-.14*k;if(ef==="desliza"){z=1.16;dx=(k-.5)*-70}
c.fillStyle="#14284B";c.fillRect(0,0,W,H);
if(img.complete&&img.naturalWidth){var s=Math.max(W/img.naturalWidth,H/img.naturalHeight)*z,w=img.naturalWidth*s,h=img.naturalHeight*s;c.drawImage(img,(W-w)/2+dx,(H-h)/2,w,h)}
var g=c.createLinearGradient(0,H*.38,0,H);g.addColorStop(0,"rgba(20,40,75,0)");g.addColorStop(.45,"rgba(20,40,75,.82)");g.addColorStop(1,"rgba(12,26,51,.96)");c.fillStyle=g;c.fillRect(0,0,W,H);
c.strokeStyle="#B8975A";c.lineWidth=2;c.strokeRect(28,28,W-56,H-56);
if(fmt()!=="frase"){varias(t);return}
var a=Math.max(0,Math.min(1,(t-.6)/1.2)),y=(1-a)*24;c.save();c.globalAlpha=a;c.textAlign="center";
var tam=52,l;do{c.font="500 "+tam+"px "+P;l=linhas(frase(),560);tam-=2}while(l.length>5&&tam>28);
var lh=(tam+2)*1.35,topo=940-(l.length*lh)/2+y;
c.fillStyle="#c9a96a";c.font="italic 130px Georgia,serif";c.fillText("\u201C",W/2,topo-20);
c.fillStyle="#F8F5EF";c.font="500 "+(tam+2)+"px "+P;l.forEach(function(x,i){c.fillText(x,W/2,topo+55+i*lh)});
var fim=topo+55+(l.length-1)*lh;c.fillStyle="#B8975A";c.fillRect(W/2-45,fim+40,90,2);
c.fillStyle="#c9a96a";c.font="500 27px "+P;c.fillText("@psi.suzanarapassi",W/2,H-110);c.fillStyle="#E9E2D2";c.font="300 21px "+P;c.fillText("Psicóloga · CRP 06/97725",W/2,H-70);c.restore()}
function legenda(){var f=fmt()!=="frase"?[textos()[0],"Para pensar","saudemental"]:$("rfr").value==="x"?[frase(),"Saúde emocional","saudemental"]:F[$("rfr").value];
$("rlg").textContent=f[1]+": \u201C"+f[0]+"\u201D\n\nSe essa frase falou com você, talvez seja o momento de olhar para isso com cuidado. Sou Suzana Rapassi, psicóloga, e atendo em Santo André e online.\n\n📅 Para marcar uma consulta, toque no link da bio ou me chame no direct.\n\nCRP 06/97725\n\n#"+f[2]+" #psicologa #avaliacaoneuropsicologica #psicologasantoandre #terapiaonline #saudemental"}
function previa(){if(!gravando){DUR=duracao();quadro(fmt()==="frase"?DUR*.7:fmt()==="lista"?DUR-.1:1)}}
function muda(){var fr=fmt()==="frase";$("rfl").style.display=$("rfr").style.display=fr?"":"none";$("rml").style.display=fr?"none":"block";$("rtx").style.display=fr&&$("rfr").value==="x"?"block":"none";arq=null;$("rsv").style.display="none";legenda();previa()}
["rfr","ref"].forEach(function(i){$(i).onchange=muda});$("rtx").oninput=$("rls").oninput=muda;$("rfm").onchange=function(){$("rls").value=EX[fmt()]||"";muda()};
if(location.hash==="#a10")setTimeout(function(){var a=$("a10");a.querySelector("button").click();a.scrollIntoView()},300);
img.onload=previa;img.src="foto.jpg";
$("rft").onchange=function(){var f=this.files[0];if(!f)return;if(url)URL.revokeObjectURL(url);url=URL.createObjectURL(f);img.src=url;arq=null;$("rsv").style.display="none"};
$("rgv").onclick=function(){var b=this;if(gravando)return;
if(!window.MediaRecorder||!cv.captureStream){$("rav").textContent="Este navegador não cria vídeo. Abra no Chrome ou no Safari atualizado.";return}
var tipo=["video/mp4;codecs=avc1","video/mp4","video/webm;codecs=vp9","video/webm"].filter(function(m){return MediaRecorder.isTypeSupported(m)})[0],partes=[],r;
try{r=new MediaRecorder(cv.captureStream(30),{mimeType:tipo,videoBitsPerSecond:5000000})}catch(e){$("rav").textContent="Não consegui criar o vídeo neste aparelho.";return}
gravando=true;DUR=duracao();b.textContent="Criando… aguarde "+DUR+" segundos";$("rav").textContent="Deixe esta tela aberta.";$("rsv").style.display="none";
r.ondataavailable=function(e){if(e.data.size)partes.push(e.data)};
r.onstop=function(){gravando=false;var mp4=tipo.indexOf("mp4")>-1,bl=new Blob(partes,{type:mp4?"video/mp4":"video/webm"});arq=new File([bl],"reels-suzana."+(mp4?"mp4":"webm"),{type:bl.type});b.textContent="Criar o vídeo de novo";$("rsv").style.display="block";
$("rav").textContent=mp4?"Vídeo pronto. Salve e, no Instagram, escolha a música.":"Vídeo pronto em formato webm. Se o Instagram não aceitar, crie pelo celular no Chrome ou Safari atualizado.";previa()};
var t0=null;quadro(0);r.start();
(function passo(n){if(t0===null)t0=n;var t=(n-t0)/1000;quadro(t);if(t<DUR)raf=requestAnimationFrame(passo);else r.stop()})(performance.now())};
function baixa(){var a=document.createElement("a");a.href=URL.createObjectURL(arq);a.download=arq.name;document.body.appendChild(a);a.click();a.remove()}
$("rsv").onclick=function(){if(!arq)return;if(navigator.canShare&&navigator.canShare({files:[arq]})){navigator.share({files:[arq]}).catch(function(e){if(e.name!=="AbortError")baixa()})}else baixa()};
$("rcp").onclick=function(){var b=this,t=$("rlg").textContent;(navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(function(){b.textContent="Legenda copiada ✓"}).catch(function(){b.textContent="Segure no texto para copiar"})};
legenda();if(document.fonts&&document.fonts.ready)document.fonts.ready.then(previa);
})();
