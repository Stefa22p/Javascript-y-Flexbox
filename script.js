const cajas = document.querySelectorAll(
  ".uno, .dos, .tres, .cuatro, .cinco, .seis, .siete, .ocho, .nueve, .diez"
);

function colorAleatorio() {
  const r = Math.floor(Math.random() * 256);
  const g = Math.floor(Math.random() * 256);
  const b = Math.floor(Math.random() * 256);
  return `rgb(${r}, ${g}, ${b})`;
}

cajas.forEach(caja => {
  caja.addEventListener("click", () => {
    caja.style.background = colorAleatorio();
    caja.classList.remove("rebote");
    void caja.offsetWidth;
    caja.classList.add("rebote");
  });
});
