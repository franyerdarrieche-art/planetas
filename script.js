const planetas = [
  {
    "titulo": "Tierra",
    "descripcion": "Es el tercer planeta desde el Sol y el único conocido que alberga vida. Cerca del 71% de su superficie está cubierta de agua.",
    "url": "https://commons.wikimedia.org/wiki/Special:FilePath/The_Earth_seen_from_Apollo_17.jpg?width=600"
  },
  {
    "titulo": "Saturno",
    "descripcion": "Es el sexto planeta y el segundo más grande. Es famoso por su espectacular sistema de anillos formado por hielo y roca.",
    "url": "https://commons.wikimedia.org/wiki/Special:FilePath/Saturn_during_Equinox.jpg?width=600"
  },
  {
    "titulo": "Marte",
    "descripcion": "Conocido como el planeta rojo por el óxido de hierro de su superficie. Es el principal objetivo de futuras misiones tripuladas.",
    "url": "https://commons.wikimedia.org/wiki/Special:FilePath/Mars_Hubble.jpg?width=600"
  }
];


function pintarTarjetas() {

  const contenedor = document.getElementById("contenedor-tarjetas");


  const tarjetas = planetas.map(function (planeta) {
    return `
      <div class="col-12 col-md-6 col-lg-4 mb-4">
        <div class="card h-100 shadow-sm">
          <img src="${planeta.url}" class="card-img-top" alt="${planeta.titulo}">
          <div class="card-body">
            <h5 class="card-title">${planeta.titulo}</h5>
            <p class="card-text">${planeta.descripcion}</p>
          </div>
        </div>
      </div>
    `;
  });


  contenedor.innerHTML = tarjetas.join("");
}


window.onload = pintarTarjetas;