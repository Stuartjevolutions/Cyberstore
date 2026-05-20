let total = 0;

/* =========================
   FILTRO DE CATEGORÍAS
========================= */

function filtrarProductos(categoria) {
    const productos = document.querySelectorAll('.producto');

    productos.forEach(producto => {
        if (categoria === 'todos') {
            producto.style.display = "block";
        } else {
            if (producto.dataset.categoria === categoria) {
                producto.style.display = "block";
            } else {
                producto.style.display = "none";
            }
        }
    });
}


/* =========================
   CARRITO DE COMPRAS
========================= */

function agregarAlCarrito(nombre, precio) {

    const lista = document.getElementById("lista-carrito");
    const item = document.createElement("li");

    item.innerHTML = `
        ${nombre} - $${precio.toLocaleString()}
        <button class="btn-eliminar" onclick="eliminarProducto(this, ${precio})">❌</button>
    `;

    lista.appendChild(item);

    actualizarTotal(precio);
}

function eliminarProducto(boton, precio) {
    boton.parentElement.remove();
    actualizarTotal(-precio);
}

function actualizarTotal(valor) {
    total += valor;
    document.getElementById("total").textContent = total.toLocaleString();
}

function vaciarCarrito() {
    document.getElementById("lista-carrito").innerHTML = "";
    total = 0;
    document.getElementById("total").textContent = "0";
}

function pagar() {
    if (total === 0) {
        alert("El carrito está vacío");
    } else {
        alert("Gracias por tu compra 🛒\nTotal pagado: $" + total.toLocaleString());
        vaciarCarrito();
    }
}


/* =========================
   SOPORTE (MODAL)
========================= */

function abrirSoporte() {
    document.getElementById("modalSoporte").style.display = "flex";
}

function cerrarSoporte() {
    document.getElementById("modalSoporte").style.display = "none";
}

/* Cerrar modal haciendo clic fuera */
window.onclick = function(event) {
    const modal = document.getElementById("modalSoporte");
    if (event.target === modal) {
        modal.style.display = "none";
    }
};
// ABRIR MODAL DE PAGO
function pagar() {

    const carrito = document.getElementById("lista-carrito");

    if (carrito.children.length === 0) {

        alert("El carrito está vacío");
        return;
    }

    document.getElementById("modalPago").style.display = "flex";
}

// CERRAR MODAL
function cerrarPago() {

    document.getElementById("modalPago").style.display = "none";
}

// CONFIRMAR PAGO
document.getElementById("formPago").addEventListener("submit", function(e) {

    e.preventDefault();

    alert("✅ Pago realizado correctamente");

    cerrarPago();

    vaciarCarrito();
});