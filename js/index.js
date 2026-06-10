const cajita = document.getElementById("cajita");
const boton = document.createElement("button");
boton.textContent = "Nuevo usuario";

document.body.appendChild(boton);

async function Random() {
    try {

        const peticion = await fetch("https://randomuser.me/api/");
        const respuesta = await peticion.json();
        const usuario = respuesta.results[0];

        const nombreCompleto = usuario.name.first + " " + usuario.name.last;
        const correo = usuario.email;
        const pais = usuario.location.country;
        const foto = usuario.picture.large;

        cajita.innerHTML = "";

        const img = document.createElement("img");
        img.src = foto;
        img.height = 200;

        const titulo = document.createElement("h2");
        titulo.textContent = nombreCompleto;

        const email = document.createElement("p");
        email.textContent = correo;

        const country = document.createElement("p");
        country.textContent = pais;

        cajita.appendChild(img);
        cajita.appendChild(titulo);
        cajita.appendChild(email);
        cajita.appendChild(country);

    } catch (error) {
        console.log("La conexion no funciono");
    }
}

Random();

boton.addEventListener("click", Random);