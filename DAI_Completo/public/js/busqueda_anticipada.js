// /public/js/busqueda_anticipada.js
const input = document.querySelector("#busqueda-header");
const resultadosDiv = document.getElementById("resultados");
const tarjetasDiv = document.getElementById("tarjetas");
const template = document.getElementById("plantilla");
let timer;

function muestraProducto(p) {
  const clonado = template.content.cloneNode(true);

  clonado.querySelector("img").src = p.url_img;
  clonado.querySelector("img").alt = p.texto_1;
  clonado.querySelector(".nombre").textContent = p.texto_1;
  clonado.querySelector(".precio").textContent = `${p.precio_euros} € /ud.`;

  clonado.querySelector(".add-cart").addEventListener("click", () => {
    fetch(`/al_carrito/${p._id}`, { method: "POST" })
      .then(res => alert("Producto añadido al carrito"))
      .catch(err => alert("Error al añadir"));
  });

  tarjetasDiv.appendChild(clonado);
}

input.addEventListener("input", () => {
  const texto = input.value.trim();
  tarjetasDiv.innerHTML = ""; 
  resultadosDiv.innerHTML = "";

  if (texto.length < 3) {
    return;
  }

  clearTimeout(timer);
  timer = setTimeout(() => {
    fetch(`/api/busqueda-anticipada/${encodeURIComponent(texto)}`)
      .then(res => res.json())
      .then(data => {
        resultadosDiv.innerHTML = `Encontrados: ${data.length}`;
        data.forEach(p => muestraProducto(p));
      })
      .catch(err => {
        resultadosDiv.innerHTML = "Error en la búsqueda";
      });
  }, 300);
});
