document.addEventListener("DOMContentLoaded", function () {

    // =========================
    // PEDIDO
    // =========================
    let formulario = document.getElementById("formulario");

    // 👉 elementos del pedido
    let producto = document.getElementById("producto");
    let cantidad = document.getElementById("cantidad");
    let total = document.getElementById("total");

    // 👉 precios simulados (sin base de datos)
    let precios = {
        "Paracetamol": 5,
        "Ibuprofeno": 8,
        "Vitamina C": 10
    };

    // 👉 función calcular total
    function calcularTotal() {
        let prod = producto.value;
        let cant = parseInt(cantidad.value);

        if (precios[prod] && cant > 0) {
            let resultado = precios[prod] * cant;
            total.innerText = "Total: S/ " + resultado;
        } else {
            total.innerText = "Total: S/ 0";
        }
    }

    // 👉 eventos para calcular en tiempo real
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

            let productoVal = document.getElementById("producto").value;
            let cantidadVal = document.getElementById("cantidad").value;
            let distrito = document.getElementById("distrito").value;

            if (productoVal === "" || cantidadVal === "" || distrito === "") {
                alert("Por favor completa los campos obligatorios");
                return;
            }

            alert("Pedido realizado correctamente 👍");
            formulario.reset();

            // reset total
            if (total) {
                total.innerText = "Total: S/ 0";
            }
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
            window.location.href = "../principal/";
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
            window.location.href = "../login/";
        });
    }

});

function cerrarSesion() {
    alert("Sesión cerrada 👋");
    window.location.href = "../login/";
}