const titulo = document.getElementById("titulo");
const texto = document.getElementById("texto");
const btnAgregar = document.getElementById("btnAgregar");
const contenedor = document.getElementById("contenedorNotas");

let notas = [];

btnAgregar.addEventListener("click", () => {
    if (titulo.value === "" || texto.value === "") {
        return;
    }

    const nota = {
        titulo: titulo.value,
        texto: texto.value,
        importante: false
    };

    notas.push(nota);
    titulo.value = "";
    texto.value = "";

    mostrarNotas();
});

function mostrarNotas() {
    contenedor.innerHTML = "";

    notas.sort((a, b) => b.importante - a.importante);

    notas.forEach((nota, index) => {
        const div = document.createElement("div");
        div.classList.add("nota");

        if (nota.importante) {
            div.classList.add("importante");
        }

        div.innerHTML = `
            <h4>${nota.titulo}</h4>
            <p>${nota.texto}</p>
            <div class="acciones">
                <button onclick="marcarImportante(${index})">★</button>
                <button onclick="eliminarNota(${index})">🗑</button>
            </div>
        `;

        contenedor.appendChild(div);
    });
}

function marcarImportante(index) {
    notas[index].importante = !notas[index].importante;
    mostrarNotas();
}

function eliminarNota(index) {
    notas.splice(index, 1);
    mostrarNotas();
}
