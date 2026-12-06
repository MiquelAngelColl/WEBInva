fetch("./data/libreria.json")
    .then(response => response.json())
    .then(tarjetas => {

        const libreria = document.getElementById("libreria");

        tarjetas.forEach((tarjeta, index) => {

            const card = document.createElement("div");

            card.classList.add("card");

            card.innerHTML = `
                <h2>${tarjeta.nombre}</h2>
                <img src="${tarjeta.imagen}" alt="${tarjeta.nombre}">
                <a href="listacap.html?id=${index}" class="btn-ver">Ver Capitulos</a>

            `;

            libreria.appendChild(card);
        });

    })
    .catch(error => {
        console.error("Error cargando las tarjetas:", error);
    });
