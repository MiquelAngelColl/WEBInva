const parametros = new URLSearchParams(window.location.search);

const id = parametros.get("id");

fetch("./data/libreria.json")
    .then(response => response.json())
    .then(tarjetas => {

        const fandub = tarjetas[id];

        console.log("id:", id);
        console.log("tarjetas:", tarjetas);
        console.log("fandub:", fandub);

        document.getElementById("nombreFandub").textContent = fandub.nombre;

        document.title = `Capítulos ${fandub.nombre}`;

        document.getElementById("descripcionFandub").textContent = fandub.descripcion;

        document.getElementById("imagenFandub").src = fandub.imagen;

        const capitulos = document.getElementById("capitulos");
        const shorts = document.getElementById("shorts");

        // Comprobar si hay shorts
        const tieneShorts = fandub.capitulos.some(
            capitulo => capitulo.tipo === "short"
        );

        if (!tieneShorts) {
            document.getElementById("apartadoShorts").style.display = "none";
        }

        // Crear capítulos y shorts
        fandub.capitulos.forEach(capitulo => {

            const elemento = document.createElement("li");

            elemento.innerHTML = `
                <span>${capitulo.numero} - ${capitulo.titulo}</span>

                <a href="repro.html?fandub=${id}&capitulo=${capitulo.id}" class="btn-ver">
                    Ver
                </a>
            `;

            if (capitulo.tipo === "capitulo") {
                capitulos.appendChild(elemento);
            }

            if (capitulo.tipo === "short") {
                shorts.appendChild(elemento);
            }

        });

    })
    .catch(error => {
        console.error("Error:", error);
    });