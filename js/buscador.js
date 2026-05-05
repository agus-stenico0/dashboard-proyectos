import { proyectosData } from './data.js'

export function initBuscador({ input, abrirProyecto, mostrarSeccion, dashboard }) {
    

    input.addEventListener("input", (e) => {
        const texto = e.target.value.toLowerCase().trim();

        if(texto === "") return mostrarSeccion(dashboard);

        const resultado = proyectosData.find(item =>
            item.nombre.toLowerCase().includes(texto)
        );

        if(resultado) {
            abrirProyecto(resultado.url);
        }
    });
}

