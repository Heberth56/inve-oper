function simularParada() {
  // Función principal que simula la parada del bus
  const capacidadBus = 6; // Máximo de clientes que pueden subir
  const numClientes = parseInt(document.getElementById("clientes").value); // Obtiene el número ingresado en el input

  // Validación de entrada: si no es un número válido, muestra alerta
  if (isNaN(numClientes) || numClientes <= 0) {
    alert("Por favor ingrese un número válido de clientes.");
    return; // Sale de la función
  }

  let tiempos = []; // Lista de tiempos de llegada
  let t = 0; // Tiempo acumulado
  // Generar tiempos de llegada aleatorios
  for (let i = 0; i < numClientes; i++) {
    let intervalo = (Math.random() * (5 - 1) + 1).toFixed(2); // Intervalo aleatorio entre 1 y 5 minutos
    t += parseFloat(intervalo); // Suma al tiempo acumulado
    tiempos.push(t); // Guarda el tiempo de llegada en la lista
  }

  // Construcción inicial de la tabla con encabezados
  let tablaHTML = `
        <table>
          <tr>
            <th>Cliente</th>
            <th>Tiempo llegada</th>
            <th>Acción</th>
          </tr>
      `;

  let abordaron = 0; // Contador de clientes que subieron
  for (let i = 0; i < tiempos.length; i++) {
    // Recorre cada cliente
    let accion;
    if (abordaron < capacidadBus) {
      // Si hay espacio en el bus
      accion = "Sube al bus";
      abordaron++;
    } else {
      // Si ya está lleno
      accion = "Espera siguiente bus";
    }
    // Se agrega una fila a la tabla con los datos del cliente
    tablaHTML += `
          <tr>
            <td>${i + 1}</td> <!-- Número de cliente -->
            <td>${tiempos[i]}</td> <!-- Tiempo de llegada -->
            <td>${accion}</td> <!-- Acción tomada -->
          </tr>
        `;
  }
  tablaHTML += `</table>`; // Cierra la tabla
  document.getElementById("tabla").innerHTML = tablaHTML; // Inserta la tabla en el div con id "tabla"

  // Mostrar resultados finales en el div con id "resultados"
  document.getElementById("resultados").innerHTML = `
        <span>📊 RESULTADOS</span>
        <span>👥 Clientes totales: ${numClientes}</span>
        <span>🚌 Subieron al bus: ${abordaron}</span>
        <span>⏳ Quedaron esperando: ${numClientes - abordaron}</span>
      `;
}
