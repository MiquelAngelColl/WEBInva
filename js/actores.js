fetch("./data/actores.json")
    .then(response => response.json())
    .then(tarjetas => {

        const actores = document.getElementById("actores");

        tarjetas.forEach((tarjeta, index) => {

            const act = document.createElement("div");

            act.classList.add("act");

            act.innerHTML = `
                <img src="${tarjeta.img}" alt="${tarjeta.nombre}">
                <a href="ficha.html?id=${tarjeta.id}" class="actorlink">@${tarjeta.nombre}</a>
            `;

            actores.appendChild(act);
        });

    })
    .catch(error => {
        console.error("Error cargando los actores:", error);
    });
