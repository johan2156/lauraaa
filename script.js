function abrirCarta() {
  document.getElementById("card").style.display = "none";
  document.getElementById("carta").classList.remove("hidden");
}

function volver() {
  document.getElementById("card").style.display = "block";
  document.getElementById("carta").classList.add("hidden");
}

function acepto() {
  document.getElementById("carta").style.display = "none";
  document.getElementById("final").classList.remove("hidden");
}

// botón NO que no se sale
function moverNo(btn) {
  const anchoPantalla = window.innerWidth;
  const altoPantalla = window.innerHeight;

  const anchoBoton = btn.offsetWidth;
  const altoBoton = btn.offsetHeight;

  const x = Math.random() * (anchoPantalla - anchoBoton - 20);
  const y = Math.random() * (altoPantalla - altoBoton - 20);

  btn.style.position = "absolute";
  btn.style.left = x + "px";
  btn.style.top = y + "px";
}

// flores
const fondo = document.getElementById("background");

for (let i = 0; i < 20; i++) {
  const flor = document.createElement("div");
  flor.className = "flower";
  flor.innerHTML = "🌼";

  flor.style.left = Math.random() * 100 + "vw";
  flor.style.animationDuration = (5 + Math.random() * 5) + "s";

  fondo.appendChild(flor);
}