let total = 0;

const botones = document.querySelectorAll("button");
const carrito = document.querySelector(".floating-cart span");

botones.forEach((boton) => {

    boton.addEventListener("click", () => {

        total++;

        carrito.textContent = total;

        boton.textContent = "Added ✓";

        boton.style.background = "#28a745";

        setTimeout(() => {

            boton.textContent = "Add";

            boton.style.background = "#0068b5";

        },1000);

    });

});
