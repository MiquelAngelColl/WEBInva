console.log("URL:", window.location.href);

const parametros = new URLSearchParams(window.location.search);

const fandubId = parametros.get("fandub");
const capituloId = parametros.get("capitulo");

console.log("fandubId:", fandubId);
console.log("capituloId:", capituloId);

fetch("./data/libreria.json")
    .then(response => response.json())
    .then(tarjetas => {

        console.log("tarjetas:", tarjetas);
        console.log("tarjetas[0]:", tarjetas[0]);


        const fandub = tarjetas[Number(fandubId)];

        console.log("fandub:", fandub);

        const capitulo = fandub.capitulos.find(
            cap => cap.id === Number(capituloId)
        );

        console.log("capitulo:", capitulo);

        document.getElementById("nombreFandub").textContent = `${fandub.nombre} - ${capitulo.titulo}`;
        document.title = `Ver ${fandub.nombre} - ${capitulo.titulo}`;

        document.getElementById("video").src = capitulo.video;

         // Cargar actores y personajes
        return Promise.all([
            fetch("./data/personajes.json").then(response => response.json()),
            fetch("./data/actores.json").then(response => response.json()),
            Promise.resolve(capitulo)
        ]);


    })

    .then(([personajes, actores, capitulo]) => {

    const contenedor = document.getElementById("actores-cap");

    capitulo.personajes.forEach(relacion => {

        const personaje = personajes.find(
            p => p.id === relacion.personaje
        );

        const actor = actores.find(
            a => a.id === relacion.actor
        );

        const elemento = document.createElement("div");

        elemento.classList.add("actor-card");

        elemento.innerHTML = `
            <div class="persona">
                <img src="${personaje.img}" alt="${personaje.nombre}">
                <p>${personaje.nombre}</p>
            </div>

            <div class="persona">
                <img src="${actor.img}" alt="${actor.nombre}">
                <a href="ficha.html?id=${actor.id}" class="actorlink">@${actor.nombre}</a>
            </div>
        `;

        contenedor.appendChild(elemento);

    });

})
.catch(error => {
    console.error("Error:", error);
});