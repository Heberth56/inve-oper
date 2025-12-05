// 🎬 Catálogo inicial con 3 películas
let catalogo = [
  { titulo: "Destino Final", disponible: true },
  { titulo: "Titanic", disponible: true },
  { titulo: "Códigos de guerra", disponible: true },
];

// 📋 Función para mostrar el catálogo en una tabla
function mostrarCatalogo() {
  // Encabezado de la tabla
  let tablaHTML = `
        <table>
          <tr>
            <th>Película</th>
            <th>Estado</th>
          </tr>
      `;

  // Recorre el catálogo y agrega cada película a la tabla
  for (let p of catalogo) {
    // Determina si está disponible o alquilada
    let estado = p.disponible ? "Disponible ✅" : "Ocupada ❌";

    // Agrega fila a la tabla
    tablaHTML += `
          <tr>
            <td>${p.titulo}</td>
            <td>${estado}</td>
          </tr>
        `;
  }

  // Cierra la tabla
  tablaHTML += `</table>`;

  // Inserta la tabla en el HTML
  document.getElementById("tabla").innerHTML = tablaHTML;
}

// 📊 Función que muestra cuántas películas están disponibles y ocupadas
function mostrarResumen() {
  // Cuenta cuántas están disponibles
  let disponibles = catalogo.filter((p) => p.disponible).length;

  // Calcula cuántas están alquiladas
  let ocupadas = catalogo.length - disponibles;

  // Agrega resumen a la zona de resultados
  document.getElementById("resultados").innerHTML += `
        <span>📊 Resumen del catálogo</span>
        <span>✅ Disponibles: ${disponibles}</span>
        <span>❌ Ocupadas: ${ocupadas}</span>
      `;
}

// ➕ Función para agregar una nueva película al catálogo
function agregarPelicula() {
  // Obtiene el nombre escrito por el usuario
  let titulo = document.getElementById("nuevaPelicula").value.trim();

  // Si no está vacío, agrega la película
  if (titulo) {
    catalogo.push({ titulo: titulo, disponible: true });

    // Muestra mensaje de confirmación
    document.getElementById(
      "resultados"
    ).innerHTML = `<span>📌 Se agregó: ${titulo}</span>`;

    // Actualiza el catálogo y resumen
    mostrarCatalogo();
    mostrarResumen();
  } else {
    // Si está vacío, muestra advertencia
    document.getElementById(
      "resultados"
    ).innerHTML = `<span>⚠ Ingrese un nombre válido.</span>`;
  }
}

// 🎥 Función para alquilar una película
function alquilarPelicula() {
  // Obtiene el nombre ingresado
  let nombre = document.getElementById("alquilar").value.trim();

  // Busca la película en el catálogo (sin distinguir mayúsculas)
  let pelicula = catalogo.find(
    (p) => p.titulo.toLowerCase() === nombre.toLowerCase()
  );

  // Si la película existe
  if (pelicula) {
    // Si está disponible, se alquila
    if (pelicula.disponible) {
      pelicula.disponible = false;
      document.getElementById(
        "resultados"
      ).innerHTML = `<span>✔ Alquilaste correctamente: ${pelicula.titulo}</span>`;
    } else {
      // Si no está disponible, avisa que ya está alquilada
      document.getElementById(
        "resultados"
      ).innerHTML = `<span>⚠ La película "${pelicula.titulo}" ya estaba alquilada.</span>`;
    }
  } else {
    // Si no existe en el catálogo
    document.getElementById(
      "resultados"
    ).innerHTML = `<span>❌ Película no encontrada en el catálogo.</span>`;
  }

  // Actualiza tabla y resumen
  mostrarCatalogo();
  mostrarResumen();
}

// 🔄 Función para devolver una película alquilada
function devolverPelicula() {
  // Obtiene el nombre ingresado
  let nombre = document.getElementById("devolver").value.trim();

  // Busca la película en el catálogo
  let pelicula = catalogo.find(
    (p) => p.titulo.toLowerCase() === nombre.toLowerCase()
  );

  // Si la película existe
  if (pelicula) {
    // Si realmente está alquilada, se marca como disponible
    if (!pelicula.disponible) {
      pelicula.disponible = true;
      document.getElementById(
        "resultados"
      ).innerHTML = `<span>🔄 Película devuelta: ${pelicula.titulo}</span>`;
    } else {
      // Si está disponible, no se puede devolver
      document.getElementById(
        "resultados"
      ).innerHTML = `<span>⚠ La película "${pelicula.titulo}" no se puede devolver porque aún no se ha alquilado.</span>`;
    }
  } else {
    // Si no se encuentra en el catálogo
    document.getElementById(
      "resultados"
    ).innerHTML = `<span>❌ Película no encontrada en el catálogo.</span>`;
  }

  // Actualiza tabla y resumen
  mostrarCatalogo();
  mostrarResumen();
}

// 📌 Muestra el catálogo apenas carga la página
mostrarCatalogo();
