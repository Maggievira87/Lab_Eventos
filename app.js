const form = document.getElementById("form-publicacion");
const feed = document.getElementById("feed");

let publicaciones = JSON.parse(localStorage.getItem("publicaciones")) || [];
renderPublicaciones();


function convertirBase64(archivo) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(archivo);
    reader.onload = () => resolve(reader.result);
    reader.onerror = error => reject(error);
  });
}

form.addEventListener("submit", async function (event) {
  event.preventDefault();

  const titulo = document.getElementById("titulo").value;
  const descripcion = document.getElementById("descripcion").value;
  const imagenArchivo = document.getElementById("imagen").files[0];
  let imagenURL = "";

  
  if (imagenArchivo) {
    imagenURL = await convertirBase64(imagenArchivo);
  }

  const nuevaPublicacion = {
    titulo,
    descripcion,
    imagenURL,
    likes: 0
  };

  publicaciones.unshift(nuevaPublicacion);

  localStorage.setItem("publicaciones", JSON.stringify(publicaciones));

  renderPublicaciones();
  form.reset();
});

function renderPublicaciones() {
  feed.innerHTML = "";

  publicaciones.forEach((publi, index) => {
    const card = document.createElement("div");
    card.classList.add("card", "shadow-sm", "col-6", "col-md-3");

    card.innerHTML = `
      ${publi.imagenURL ? `<img src="${publi.imagenURL}" class="card-img-top" style="height:120px; object-fit:cover;">` : ""}
      <div class="card-body p-2">
        <h6 class="card-title fw-bold">${publi.titulo}</h6>
        <p class="card-text small">${publi.descripcion}</p>

        <button class="btn-like btn btn-outline-danger btn-sm w-100 mt-1" data-index="${index}">
           Me gusta <span class="like-count">${publi.likes}</span>
        </button>

        <button class="btn-delete btn btn-outline-dark btn-sm w-100 mt-1" data-index="${index}">
          Eliminar
        </button>
      </div>
    `;

    feed.appendChild(card);
  });

  activarBotonesLike();
  activarBotonesEliminar();
}

function activarBotonesLike() {
  const botones = document.querySelectorAll(".btn-like");

  botones.forEach(boton => {
    boton.addEventListener("click", () => {
      const index = boton.getAttribute("data-index");

      publicaciones[index].likes++;

      localStorage.setItem("publicaciones", JSON.stringify(publicaciones));
      renderPublicaciones();
    });
  });
}


function activarBotonesEliminar() {
  const botones = document.querySelectorAll(".btn-delete");

  botones.forEach(boton => {
    boton.addEventListener("click", () => {
      const index = boton.getAttribute("data-index");

      publicaciones.splice(index, 1);

      localStorage.setItem("publicaciones", JSON.stringify(publicaciones));
      renderPublicaciones();
    });
  });
}