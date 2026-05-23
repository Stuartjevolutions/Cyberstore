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
/* =========================
   PERFIL USUARIO
========================= */

function abrirPerfil(){
    document.getElementById("modalPerfil").style.display = "flex";

    let sesion = localStorage.getItem("sesionActiva");

    if(sesion){
        cargarPerfil();
    }else{
        mostrarLogin();
    }
}

function cerrarPerfil(){
    document.getElementById("modalPerfil").style.display = "none";
}

function mostrarRegistro(){
    document.getElementById("loginBox").style.display = "none";
    document.getElementById("registroBox").style.display = "block";
    document.getElementById("perfilBox").style.display = "none";
}

function mostrarLogin(){
    document.getElementById("loginBox").style.display = "block";
    document.getElementById("registroBox").style.display = "none";
    document.getElementById("perfilBox").style.display = "none";
}

function registrarUsuario(){

    let usuario = {
        nombres: document.getElementById("regNombre").value,
        apellidos: document.getElementById("regApellido").value,
        direccion: document.getElementById("regDireccion").value,
        telefono: document.getElementById("regTelefono").value,
        usuario: document.getElementById("regUsuario").value,
        password: document.getElementById("regPassword").value,
        cupones: "10% OFF - BIENVENIDO"
    };

    if(
        usuario.nombres === "" ||
        usuario.apellidos === "" ||
        usuario.direccion === "" ||
        usuario.telefono === "" ||
        usuario.usuario === "" ||
        usuario.password === ""
    ){
        document.getElementById("mensajeRegistro").innerText =
        "Completa todos los campos";
        return;
    }

    localStorage.setItem("usuarioCyberStore", JSON.stringify(usuario));

    document.getElementById("mensajeRegistro").innerText =
    "Usuario registrado correctamente";

    setTimeout(() => {
        mostrarLogin();
    }, 1000);
}

function loginUsuario(){

    let usuarioGuardado =
    JSON.parse(localStorage.getItem("usuarioCyberStore"));

    let usuario = document.getElementById("loginUsuario").value;

    let password = document.getElementById("loginPassword").value;

    if(!usuarioGuardado){
        document.getElementById("mensajeLogin").innerText =
        "No existe ningún usuario registrado";
        return;
    }

    if(
        usuario === usuarioGuardado.usuario &&
        password === usuarioGuardado.password
    ){

        localStorage.setItem("sesionActiva", "true");

        cargarPerfil();

    }else{

        document.getElementById("mensajeLogin").innerText =
        "Usuario o contraseña incorrectos";

    }
}

function cargarPerfil(){

    let usuario =
    JSON.parse(localStorage.getItem("usuarioCyberStore"));

    document.getElementById("loginBox").style.display = "none";

    document.getElementById("registroBox").style.display = "none";

    document.getElementById("perfilBox").style.display = "block";

    document.getElementById("perfilNombre").innerText =
    usuario.nombres;

    document.getElementById("perfilApellido").innerText =
    usuario.apellidos;

    document.getElementById("perfilDireccion").innerText =
    usuario.direccion;

    document.getElementById("perfilTelefono").innerText =
    usuario.telefono;

    document.getElementById("perfilCupones").innerText =
    usuario.cupones;
}

function cerrarSesion(){

    localStorage.removeItem("sesionActiva");

    mostrarLogin();
}