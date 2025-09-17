// Modal de productos mejorado con carrusel suave y swipe
const modal = document.getElementById("productModal");
const modalContent = document.getElementById("modalContent");
const closeModal = document.getElementById("closeModal");

const productData = {
  mtb: {
    title: "Bicicleta MTB",
    price: "$120.000",
    description:
      "🚴‍♂️ Cuadro de aluminio <br> ⚡ Frenos a disco <br> ⚙️ 21 velocidades",
    images: [
      "https://picsum.photos/400/300?1",
      "https://picsum.photos/400/300?2",
    ],
  },
  urbana: {
    title: "Bicicleta Urbana",
    price: "$95.000",
    description:
      "🏙️ Diseño urbano <br> ⚡ Liviana y cómoda <br> 🔒 Seguridad reforzada",
    images: [
      "https://picsum.photos/400/300?3",
      "https://picsum.photos/400/300?4",
    ],
  },
  ruta: {
    title: "Bicicleta de Ruta",
    price: "$110.000",
    description:
      "🚴‍♀️ Ligera <br> ⚡ Velocidad máxima <br> 🛣️ Ideal para carretera",
    images: [
      "https://picsum.photos/400/300?5",
      "https://picsum.photos/400/300?6",
    ],
  },
  bmx: {
    title: "Bicicleta BMX",
    price: "$85.000",
    description: "🛹 Resistente <br> ⚡ Para trucos <br> 🔥 Estilo urbano",
    images: [
      "https://picsum.photos/400/300?7",
      "https://picsum.photos/400/300?8",
    ],
  },
};

document.querySelectorAll(".open-modal").forEach((btn) => {
  btn.addEventListener("click", () => {
    const product = btn.dataset.product;
    const data = productData[product];

    modalContent.innerHTML = `
      <h2 class="text-2xl font-bold mb-4 text-red-600">${data.title}</h2>
      <div class="relative mb-4">
        <div class="carousel relative w-full overflow-hidden rounded-lg">
          <div class="carousel-images flex transition-transform duration-500">
            ${data.images
              .map(
                (img) =>
                  `<img src="${img}" class="w-full h-64 object-cover flex-shrink-0" loading="lazy">`
              )
              .join("")}
          </div>
          <button class="absolute top-1/2 left-2 -translate-y-1/2 bg-black bg-opacity-50 text-white px-2 py-1 rounded-full prev">‹</button>
          <button class="absolute top-1/2 right-2 -translate-y-1/2 bg-black bg-opacity-50 text-white px-2 py-1 rounded-full next">›</button>
        </div>
      </div>
      <p class="text-gray-700 mb-2">${data.description}</p>
      <p class="text-lg font-bold text-red-600">${data.price}</p>
      <button class="mt-4 bg-red-600 text-white px-6 py-2 rounded-full hover:bg-red-700 transition w-full">Agregar al carrito</button>
    `;

    modal.classList.remove("hidden");
    modal.classList.add("flex");

    const imagesElem = modalContent.querySelector(".carousel-images");
    const prevBtn = modalContent.querySelector(".prev");
    const nextBtn = modalContent.querySelector(".next");
    let index = 0;

    function updateCarousel() {
      imagesElem.style.transform = `translateX(-${index * 100}%)`;
    }

    prevBtn.addEventListener("click", () => {
      index = index > 0 ? index - 1 : data.images.length - 1;
      updateCarousel();
    });

    nextBtn.addEventListener("click", () => {
      index = index < data.images.length - 1 ? index + 1 : 0;
      updateCarousel();
    });

    // Swipe para móviles
    let startX = 0;
    imagesElem.addEventListener(
      "touchstart",
      (e) => (startX = e.touches[0].clientX)
    );
    imagesElem.addEventListener("touchend", (e) => {
      let endX = e.changedTouches[0].clientX;
      if (startX - endX > 50) {
        // swipe izquierda
        index = index < data.images.length - 1 ? index + 1 : 0;
        updateCarousel();
      } else if (endX - startX > 50) {
        // swipe derecha
        index = index > 0 ? index - 1 : data.images.length - 1;
        updateCarousel();
      }
    });
  });
});

// Cerrar modal
closeModal.addEventListener("click", () => {
  modal.classList.add("hidden");
  modal.classList.remove("flex");
});
