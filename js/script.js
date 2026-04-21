document.addEventListener("DOMContentLoaded", function () {

    // =========================
    // PEDIDO
    // =========================
    let formulario = document.getElementById("formulario");

    let producto = document.getElementById("producto");
    let cantidad = document.getElementById("cantidad");
    let total = document.getElementById("total");

    let precios = {
        "Paracetamol": 5,
        "Ibuprofeno": 8,
        "Vitamina C": 10
    };

    function calcularTotal() {
        let prod = producto.value;
        let cant = parseInt(cantidad.value);

        if (precios[prod] && cant > 0) {
            total.innerText = "Total: S/ " + (precios[prod] * cant);
        } else {
            total.innerText = "Total: S/ 0";
        }
    }

    if (producto && cantidad && total) {
        producto.addEventListener("change", calcularTotal);
        cantidad.addEventListener("input", calcularTotal);
    }

    // =========================
    // ENVÍO DE PEDIDO
    // =========================
    if (formulario) {
        formulario.addEventListener("submit", function (e) {
            e.preventDefault();

            let productoVal = producto.value;
            let cantidadVal = cantidad.value;
            let distrito = document.getElementById("distrito").value;

            if (productoVal === "" || cantidadVal === "" || distrito === "") {
                alert("Completa los campos obligatorios");
                return;
            }

            alert("Pedido realizado correctamente 👍");
            formulario.reset();

            if (total) total.innerText = "Total: S/ 0";
        });
    }

    // =========================
    // LOGIN
    // =========================
    let loginForm = document.getElementById("loginForm");

    if (loginForm) {
        loginForm.addEventListener("submit", function (e) {
            e.preventDefault();

            let usuario = document.getElementById("usuario").value.trim();
            let password = document.getElementById("password").value.trim();

            if (usuario === "" || password === "") {
                alert("Completa los campos");
                return;
            }

            alert("Bienvenido 👍");
            window.location.href = "../principal/index.html";
        });
    }

    // =========================
    // REGISTRO
    // =========================
    let registroForm = document.getElementById("registroForm");

    if (registroForm) {
        registroForm.addEventListener("submit", function (e) {
            e.preventDefault();

            let nombre = document.getElementById("nombre").value.trim();
            let apellido = document.getElementById("apellido").value.trim();
            let email = document.getElementById("email").value.trim();
            let password = document.getElementById("password").value.trim();

            if (nombre === "" || apellido === "" || email === "" || password === "") {
                alert("Completa los campos obligatorios");
                return;
            }

            alert("Usuario registrado correctamente 👍");
            window.location.href = "../login/index.html";
        });
    }

});

// =========================
// CERRAR SESIÓN
// =========================
function cerrarSesion() {
    alert("Sesión cerrada 👋");
    window.location.href = "../login/index.html";
}
