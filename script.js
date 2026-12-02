document.addEventListener("DOMContentLoaded", () => {

    // Crear el visor de imágenes
    const lightbox = document.createElement("div");
    lightbox.classList.add("image-lightbox");

    const enlargedImage = document.createElement("img");
    enlargedImage.alt = "";

    lightbox.appendChild(enlargedImage);
    document.body.appendChild(lightbox);

    // Abrir imagen al hacer clic
    document.querySelectorAll("main img").forEach(image => {

        image.addEventListener("click", () => {
            enlargedImage.src = image.src;
            enlargedImage.alt = image.alt;

            lightbox.classList.add("active");
        });

    });

    // Cerrar al hacer clic fuera de la imagen
    lightbox.addEventListener("click", (event) => {

        if (event.target === lightbox) {
            lightbox.classList.remove("active");
        }

    });

    // Cerrar con Escape
    document.addEventListener("keydown", (event) => {

        if (event.key === "Escape") {
            lightbox.classList.remove("active");
        }

    });

});