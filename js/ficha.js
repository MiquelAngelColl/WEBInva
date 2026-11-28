const parametros = new URLSearchParams(window.location.search);
const id = Number(parametros.get("id"));

Promise.all([
    fetch("./data/actores.json").then(response => response.json()),
    fetch("./data/personajes.json").then(response => response.json()),
    fetch("./data/libreria.json").then(response => response.json())
])
.then(([actores, personajes, libreria]) => {

    // Buscar actor
    const actor = actores.find(actor => actor.id === id);

    if (!actor) {
        console.error("No se encontró el actor:", id);
        return;
    }

    // Mostrar información del actor
    document.getElementById("nombreActor").textContent = `@${actor.nombre}`;
    document.getElementById("imagenActor").src = actor.img;

    document.title = `Ficha - ${actor.nombre}`;


const redes = document.getElementById("redes-container");
    const nombresRedes = {
        youtube: "YouTube",
        tiktok: "TikTok",
        instagram: "Instagram",
        twitter: "Twitter"
    };

    Object.entries(actor.redes).forEach(([red, enlace]) => {

        // Si no tiene esa red, no la mostramos
        if (!enlace) {
            return;
        }

        const elemento = document.createElement("a");

        elemento.href = enlace;
        elemento.textContent = nombresRedes[red];

        elemento.target = "_blank";
        elemento.rel = "noopener noreferrer";

        redes.appendChild(elemento);
});
    // Contenedor de papeles
    const papeles = document.getElementById("papeles");

    // Aquí guardaremos los personajes que ha interpretado
    const papelesEncontrados = [];


    // Recorrer todos los fandubs
    libreria.forEach(fandub => {

        // Recorrer capítulos
        fandub.capitulos.forEach(capitulo => {

            // Comprobar que el capítulo tenga personajes
            if (!capitulo.personajes) {
                return;
            }

            // Recorrer personajes del capítulo
            capitulo.personajes.forEach(participacion => {

                // ¿Es nuestro actor?
                if (participacion.actor !== id) {
                    return;
                }


                // Buscar el personaje
                const personaje = personajes.find(
                    personaje => personaje.id === participacion.personaje
                );

                if (!personaje) {
                    console.error(
                        "No se encontró el personaje:",
                        participacion.personaje
                    );
                    return;
                }


                // Comprobar si ya lo tenemos
                const yaExiste = papelesEncontrados.some(
                    papel =>
                        papel.fandub === fandub.nombre &&
                        papel.personaje.id === personaje.id
                );


                // Si no existe, lo añadimos
                if (!yaExiste) {

                    papelesEncontrados.push({
                        fandub: fandub.nombre,
                        fandubId: libreria.indexOf(fandub),
                        personaje: personaje
                    });

                }

            });

        });

    });


    // Mostrar los papeles
    papelesEncontrados.forEach(papel => {

        const elemento = document.createElement("div");

        elemento.classList.add("papel");

        elemento.innerHTML = `
            <h3>${papel.fandub}</h3>

            <a href="listacap.html?id=${papel.fandubId}">

                <img
                    src="${papel.personaje.img}"
                    alt="${papel.personaje.nombre}"
                >

                <span>${papel.personaje.nombre}</span>

            </a>
        `;

        papeles.appendChild(elemento);

    });


    // Si no tiene papeles
    if (papelesEncontrados.length === 0) {

        papeles.innerHTML = `
            <p>Este actor todavía no tiene papeles registrados.</p>
        `;

    }

})
.catch(error => {
    console.error("Error cargando los datos:", error);
});