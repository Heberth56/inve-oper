function loadPage(page, element) {
  document.getElementById("view").src = page;

  // Quitar clase activa
  document
    .querySelectorAll("nav a")
    .forEach((a) => a.classList.remove("active"));
  // Agregar clase al clickeado
  element.classList.add("active");
}
