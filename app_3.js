// Referencias del DOM
const boton = document.getElementById("boton");
const liPlatillo = document.getElementById("li-platillo");
const liTipo = document.getElementById("li-tipo");
const liPrecio = document.getElementById("li-precio");

let indice = 0; // Para recorrer los platillos uno por uno

// Evento del botón
boton.addEventListener("click", () => {
  fetch("menu.json")
    .then(response => response.json()) // 👈 forma normal como pediste
    .then(data => {
      // Si llegamos al final del JSON, volvemos al inicio
      if (indice >= data.length) {
        indice = 0;
      }

      // Obtenemos el platillo actual
      const plato = data[indice];

      // Mostramos los datos en los li existentes
      liPlatillo.textContent = `Platillo: ${plato.platillo}`;
      liTipo.textContent = `Tipo: ${plato.tipo}`;
      liPrecio.textContent = `Precio: $${plato.precio}`;

      // Avanzamos al siguiente platillo para el próximo clic
      indice++;
    })
    .catch(error => {
      console.log("Ocurrió un error:", error);
      liPlatillo.textContent = "Error al cargar el menú";
      liTipo.textContent = "";
      liPrecio.textContent = "";
    });
});

