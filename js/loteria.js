function generarNumerosLoteria() {
  let nums = [];
  // Repite hasta obtener 6 números distintos
  while (nums.length < 6) {
    let n = Math.floor(Math.random() * 49) + 1; // Número entre 1 y 49
    if (!nums.includes(n)) nums.push(n); // Se agrega solo si no está repetido
  }
  return nums;
}

// ✔ Obtiene los 6 números que ingresó el usuario
function obtenerNumerosUsuario() {
  let ids = ["n1", "n2", "n3", "n4", "n5", "n6"];
  let numeros = [];

  // Recorre cada input por su ID
  for (let id of ids) {
    let valor = parseInt(document.getElementById(id).value);

    // Valida que sea un número
    if (isNaN(valor)) return { error: "⚠ Debe ingresar 6 números." };

    // Valida el rango permitido
    if (valor < 1 || valor > 49)
      return { error: "⚠ Los números deben estar entre 1 y 49." };

    // Evita números repetidos
    if (numeros.includes(valor))
      return { error: "⚠ No se permiten números repetidos." };

    // Si todo está correcto, lo agrega a la lista
    numeros.push(valor);
  }

  return { numeros };
}

// 🔍 Compara los números del usuario con los ganadores
function comparar(ganadores, usuario) {
  // Devuelve solo los números que coinciden
  return usuario.filter((n) => ganadores.includes(n));
}

// 🎮 Función principal del juego
function jugar() {
  // Zona donde se imprimirá la salida
  let salida = document.getElementById("resultados");

  // Obtener y validar los números ingresados por el usuario
  let datos = obtenerNumerosUsuario();

  // Si hubo error, se muestra y se detiene el proceso
  if (datos.error) {
    salida.innerHTML = `<span>${datos.error}</span>`;
    return;
  }

  // Números del usuario (ya validados)
  let numerosUsuario = datos.numeros;

  // Números ganadores aleatorios
  let ganadores = generarNumerosLoteria();

  // Se comparan para ver cuántos aciertos hay
  let aciertos = comparar(ganadores, numerosUsuario);

  // Mostrar los números del usuario y los ganadores
  salida.innerHTML = `
      <span>🎟 Tus números: ${numerosUsuario.join(", ")}</span>
      <span>🏆 Ganadores: ${ganadores.join(", ")}</span>
    `;

  // Mostrar aciertos o mensaje de pérdida
  if (aciertos.length > 0)
    salida.innerHTML += `<span>🥳 Aciertos (${
      aciertos.length
    }): ${aciertos.join(", ")}</span>`;
  else salida.innerHTML += `<span>😢 No hubo aciertos...</span>`;
}
