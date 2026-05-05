import { initBuscador } from "./buscador.js";

const inputBusqueda = document.getElementById("input-busqueda");
const links = document.querySelectorAll("aside a[data-src]");
const iframe = document.querySelector("iframe");
const dashboard = document.getElementById('dashboard')
const proyectos = document.getElementById('lista-proyectos')
const juegos = document.getElementById('lista-juegos')

function mostrarSeccion(seccion) {
    proyectos.style.display = "none";
    juegos.style.display = "none";

    seccion.style.display = "block";
}

function abrirProyecto(url) {
    dashboard.style.display = "none";
    proyectos.style.display = "block";
    juegos.style.display = "none";

    iframe.src = url;
}
document.getElementById("btn-dashboard").addEventListener("click", (e) => {
    e.preventDefault(); 
    mostrarSeccion(dashboard);
});

document.getElementById("btn-proyectos").addEventListener("click", () => {
    proyectos.style.display = "none";
    juegos.style.display = "none";
});

document.getElementById("btn-juegos").addEventListener("click", () => {
    proyectos.style.display = "none";
    juegos.style.display = "none";
});

links.forEach(link => {
    link.addEventListener("click", (e) => {
        e.preventDefault(); 
        
        dashboard.style.display = "none";
        
        mostrarSeccion(proyectos)
        iframe.src = link.dataset.src;
    });
});

initBuscador({
    input: inputBusqueda,
    abrirProyecto,
    mostrarSeccion,
    dashboard
});
