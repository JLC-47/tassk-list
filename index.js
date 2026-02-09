let title = document.getElementById("title");
let text = document.getElementById("text")
let button = document.getElementById("add");

//   función que realiza un evento al hacer click
button.addEventListener("click", () => {
    // esta función evita que la información se agrege vacia
    const title_values = title.value;
    if (title_values === "") return;

    const cards = document.createElement("div");
    cards.classList.add("card");
    const h3 = document.createElement("h3");
    h3.textContent = title.value;
    const p = document.createElement("p");
    p.textContent = text.value;

    // poner la tarea en importante
    const estrella = document.createElement("span");
    estrella.textContent = "⭐";
    estrella.classList.add = ("icono");
    estrella.addEventListener("click", () => {
        estrella.classList.toggle("activo")
    } );

    const borrar = document.createElement("button");
    borrar.textContent = "🗑️";
    borrar.classList.add("borrador");
    borrar.addEventListener("click", () => {
        cards.remove();
    })

    cards.appendChild(estrella);
    cards.appendChild(h3);
    cards.appendChild(p);
    cards.appendChild(borrar);

    // Se agrega el contenido al body del html
    const container = document.getElementById("body");
    container.appendChild(cards);

    

    title.value = "";
    text.value = "";

})

