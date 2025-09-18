const globos  = document.querySelectorAll(".globo")[0];
const globo1  = document.querySelectorAll(".globo")[1];
const globo2  = document.querySelectorAll(".globo")[2];
const globo3  = document.querySelectorAll(".globo")[3];
const globo4  = document.querySelectorAll(".globo")[4];
const globo5  = document.querySelectorAll(".globo")[5];
const globo6  = document.querySelectorAll(".globo")[6];
const globo7  = document.querySelectorAll(".globo")[7];
const globo8  = document.querySelectorAll(".globo")[8];
const globo9  = document.querySelectorAll(".globo")[9];
const globo10 = document.querySelectorAll(".globo")[10];
const globo11 = document.querySelectorAll(".globo")[11];
const globo12 = document.querySelectorAll(".globo")[12];
const globo13 = document.querySelectorAll(".globo")[13];
const globo14 = document.querySelectorAll(".globo")[14];
const globo15 = document.querySelectorAll(".globo")[15];
const globo16 = document.querySelectorAll(".globo")[16];
const globo17 = document.querySelectorAll(".globo")[17];
const globo18 = document.querySelectorAll(".globo")[18];
const globo19 = document.querySelectorAll(".globo")[19];
const globo20 = document.querySelectorAll(".globo")[20];
const globo21 = document.querySelectorAll(".globo")[21];
const globo22 = document.querySelectorAll(".globo")[22];

const puntosTxT = document.querySelectorAll("h2")[0];
const tiempoTxT = document.querySelectorAll("h2")[1];
const vidasTxT  = document.querySelectorAll("h2")[2];
const winDiv = document.querySelector(".win");
const loseDiv = document.querySelector(".lose");

const anchoMax = 650;
const altoMax = 550;

let puntos = 0;
let tiempo = 30;
let vidas = 3;
let juegoActivo = true;


let moverInterval = setInterval(mover, 2000);

function mover() {
  if (!juegoActivo) return;

  
  if (!globos.classList.contains("quieto")) {
    globos.style.left  = Math.round(Math.random() * anchoMax) + "px";
    globos.style.top   = Math.round(Math.random() * altoMax) + "px";
  }
  if (!globo1.classList.contains("quieto")) {
    globo1.style.left  = Math.round(Math.random() * anchoMax) + "px";
    globo1.style.top   = Math.round(Math.random() * altoMax) + "px";
  }
  if (!globo2.classList.contains("quieto")) {
    globo2.style.left  = Math.round(Math.random() * anchoMax) + "px";
    globo2.style.top   = Math.round(Math.random() * altoMax) + "px";
  }
  if (!globo3.classList.contains("quieto")) {
    globo3.style.left  = Math.round(Math.random() * anchoMax) + "px";
    globo3.style.top   = Math.round(Math.random() * altoMax) + "px";
  }
  if (!globo4.classList.contains("quieto")) {
    globo4.style.left  = Math.round(Math.random() * anchoMax) + "px";
    globo4.style.top   = Math.round(Math.random() * altoMax) + "px";
  }
  if (!globo5.classList.contains("quieto")) {
    globo5.style.left  = Math.round(Math.random() * anchoMax) + "px";
    globo5.style.top   = Math.round(Math.random() * altoMax) + "px";
  }
  if (!globo6.classList.contains("quieto")) {
    globo6.style.left  = Math.round(Math.random() * anchoMax) + "px";
    globo6.style.top   = Math.round(Math.random() * altoMax) + "px";
  }
  if (!globo7.classList.contains("quieto")) {
    globo7.style.left  = Math.round(Math.random() * anchoMax) + "px";
    globo7.style.top   = Math.round(Math.random() * altoMax) + "px";
  }
  if (!globo8.classList.contains("quieto")) {
    globo8.style.left  = Math.round(Math.random() * anchoMax) + "px";
    globo8.style.top   = Math.round(Math.random() * altoMax) + "px";
  }
  if (!globo9.classList.contains("quieto")) {
    globo9.style.left  = Math.round(Math.random() * anchoMax) + "px";
    globo9.style.top   = Math.round(Math.random() * altoMax) + "px";
  }
  if (!globo10.classList.contains("quieto")) {
    globo10.style.left = Math.round(Math.random() * anchoMax) + "px";
    globo10.style.top  = Math.round(Math.random() * altoMax) + "px";
  }
  if (!globo11.classList.contains("quieto")) {
    globo11.style.left = Math.round(Math.random() * anchoMax) + "px";
    globo11.style.top  = Math.round(Math.random() * altoMax) + "px";
  }
  if (!globo12.classList.contains("quieto")) {
    globo12.style.left = Math.round(Math.random() * anchoMax) + "px";
    globo12.style.top  = Math.round(Math.random() * altoMax) + "px";
  }
  if (!globo13.classList.contains("quieto")) {
    globo13.style.left = Math.round(Math.random() * anchoMax) + "px";
    globo13.style.top  = Math.round(Math.random() * altoMax) + "px";
  }
  if (!globo14.classList.contains("quieto")) {
    globo14.style.left = Math.round(Math.random() * anchoMax) + "px";
    globo14.style.top  = Math.round(Math.random() * altoMax) + "px";
  }
  if (!globo15.classList.contains("quieto")) {
    globo15.style.left = Math.round(Math.random() * anchoMax) + "px";
    globo15.style.top  = Math.round(Math.random() * altoMax) + "px";
  }
  if (!globo16.classList.contains("quieto")) {
    globo16.style.left = Math.round(Math.random() * anchoMax) + "px";
    globo16.style.top  = Math.round(Math.random() * altoMax) + "px";
  }
  if (!globo17.classList.contains("quieto")) {
    globo17.style.left = Math.round(Math.random() * anchoMax) + "px";
    globo17.style.top  = Math.round(Math.random() * altoMax) + "px";
  }
  if (!globo18.classList.contains("quieto")) {
    globo18.style.left = Math.round(Math.random() * anchoMax) + "px";
    globo18.style.top  = Math.round(Math.random() * altoMax) + "px";
  }
  if (!globo19.classList.contains("quieto")) {
    globo19.style.left = Math.round(Math.random() * anchoMax) + "px";
    globo19.style.top  = Math.round(Math.random() * altoMax) + "px";
  }
  if (!globo20.classList.contains("quieto")) {
    globo20.style.left = Math.round(Math.random() * anchoMax) + "px";
    globo20.style.top  = Math.round(Math.random() * altoMax) + "px";
  }
  if (!globo21.classList.contains("quieto")) {
    globo21.style.left = Math.round(Math.random() * anchoMax) + "px";
    globo21.style.top  = Math.round(Math.random() * altoMax) + "px";
  }
  if (!globo22.classList.contains("quieto")) {
    globo22.style.left = Math.round(Math.random() * anchoMax) + "px";
    globo22.style.top  = Math.round(Math.random() * altoMax) + "px";
  }
}


globos.addEventListener("click", estallar0);
globo1.addEventListener("click", estallar1);
globo2.addEventListener("click", estallar2);
globo3.addEventListener("click", estallar3);
globo4.addEventListener("click", estallar4);
globo5.addEventListener("click", estallar5);
globo6.addEventListener("click", estallar6);
globo7.addEventListener("click", estallar7);
globo8.addEventListener("click", estallar8);
globo9.addEventListener("click", estallar9);
globo10.addEventListener("click", estallar10);
globo11.addEventListener("click", estallar11);
globo12.addEventListener("click", estallar12);
globo13.addEventListener("click", estallar13);
globo14.addEventListener("click", estallar14);
globo15.addEventListener("click", estallar15);
globo16.addEventListener("click", estallar16);
globo17.addEventListener("click", estallar17);
globo18.addEventListener("click", estallar18);
globo19.addEventListener("click", estallar19);
globo20.addEventListener("click", estallar20);
globo21.addEventListener("click", estallar21);
globo22.addEventListener("click", estallar22);

function estallar0(){ cambiarGlobo(globos,"morado"); }
function estallar2(){ cambiarGlobo(globo2,"morado"); }
function estallar4(){ cambiarGlobo(globo4,"morado"); }
function estallar6(){ cambiarGlobo(globo6,"morado"); }
function estallar8(){ cambiarGlobo(globo8,"morado"); }
function estallar10(){ cambiarGlobo(globo10,"morado"); }
function estallar12(){ cambiarGlobo(globo12,"morado"); }
function estallar14(){ cambiarGlobo(globo14,"morado"); }
function estallar16(){ cambiarGlobo(globo16,"morado"); }
function estallar18(){ cambiarGlobo(globo18,"morado"); }
function estallar20(){ cambiarGlobo(globo20,"morado"); }
function estallar22(){ cambiarGlobo(globo22,"morado"); }

function estallar1(){ cambiarGlobo(globo1,"rosado"); }
function estallar3(){ cambiarGlobo(globo3,"rosado"); }
function estallar5(){ cambiarGlobo(globo5,"rosado"); }
function estallar7(){ cambiarGlobo(globo7,"rosado"); }
function estallar9(){ cambiarGlobo(globo9,"rosado"); }
function estallar11(){ cambiarGlobo(globo11,"rosado"); }
function estallar13(){ cambiarGlobo(globo13,"rosado"); }
function estallar15(){ cambiarGlobo(globo15,"rosado"); }
function estallar17(){ cambiarGlobo(globo17,"rosado"); }
function estallar19(){ cambiarGlobo(globo19,"rosado"); }
function estallar21(){ cambiarGlobo(globo21,"rosado"); }

function cambiarGlobo(globo, tipo) {
  if (!juegoActivo) return;

  
  globo.classList.add("quieto");
  globo.onclick = null;

  if (tipo === "morado") {
    globo.setAttribute("src", "multimedia/globo_morado_estallado.png");
    puntos++;
    puntosTxT.innerHTML = "Puntos: " + puntos;
  } else if (tipo === "rosado") {
    globo.setAttribute("src", "multimedia/globo_rosado_estallado.png");
    vidas--;
    vidasTxT.innerHTML = "Vidas: " + vidas;
  }
  verificarFinal();
}

let intervalo = setInterval(() => {
  if (!juegoActivo) return;
  tiempo--;
  tiempoTxT.innerHTML = "Tiempo: " + tiempo;

  if (tiempo <= 0) {
    juegoActivo = false;
    clearInterval(intervalo);
    verificarFinal();
  }
}, 1000);

function verificarFinal() {
  if (vidas <= 0) {
    loseDiv.style.display = "block";
    juegoActivo = false;
    clearInterval(moverInterval); 
    return;
  }

  if (puntos >= 12 && tiempo > 0 && vidas > 0) {
    winDiv.style.display = "block";
    juegoActivo = false;
    clearInterval(moverInterval); 
    return;
  }

  if (tiempo <= 0 && puntos < 12) {
    loseDiv.style.display = "block";
    juegoActivo = false;
    clearInterval(moverInterval); 
    return;
  }
}
