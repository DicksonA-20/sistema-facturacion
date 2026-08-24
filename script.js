let productos = [];

function agregarProducto() {
    const nombre = document.getElementById("producto").value.trim();
    const cantidad = Number(document.getElementById("cantidad").value);
    const precio = Number(document.getElementById("precio").value);

    if (nombre === "" || cantidad <= 0 || precio < 0) {
        alert("Completa correctamente los datos del producto.");
        return;
    }

    productos.push({
        nombre: nombre,
        cantidad: cantidad,
        precio: precio
    });

    document.getElementById("producto").value = "";
    document.getElementById("cantidad").value = 1;
    document.getElementById("precio").value = "";

    mostrarProductos();
    calcularTotales();
}

function mostrarProductos() {
    const lista = document.getElementById("listaProductos");

    if (productos.length === 0) {
        lista.innerHTML = `
            <tr>
                <td colspan="5" class="empty">
                    No hay productos agregados
                </td>
            </tr>
        `;
        return;
    }

    lista.innerHTML = "";

    productos.forEach((producto, index) => {
        const totalProducto = producto.cantidad * producto.precio;

        lista.innerHTML += `
            <tr>
                <td>${producto.nombre}</td>
                <td>${producto.cantidad}</td>
                <td>RD$ ${producto.precio.toFixed(2)}</td>
                <td>RD$ ${totalProducto.toFixed(2)}</td>
                <td>
                    <button 
                        class="btn-eliminar"
                        onclick="eliminarProducto(${index})">
                        Eliminar
                    </button>
                </td>
            </tr>
        `;
    });
}

function eliminarProducto(index) {
    productos.splice(index, 1);

    mostrarProductos();
    calcularTotales();
}

function calcularTotales() {
    let subtotal = 0;

    productos.forEach(producto => {
        subtotal += producto.cantidad * producto.precio;
    });

    const itbis = subtotal * 0.18;
    const total = subtotal + itbis;

    document.getElementById("subtotal").textContent =
        `RD$ ${subtotal.toFixed(2)}`;

    document.getElementById("itbis").textContent =
        `RD$ ${itbis.toFixed(2)}`;

    document.getElementById("total").textContent =
        `RD$ ${total.toFixed(2)}`;
}

function guardarFactura() {
    const cliente = document.getElementById("cliente").value.trim();
    const cedula = document.getElementById("cedula").value.trim();

    if (cliente === "") {
        alert("Escribe el nombre del cliente.");
        return;
    }

    if (productos.length === 0) {
        alert("Agrega al menos un producto.");
        return;
    }

    let subtotal = 0;

    productos.forEach(producto => {
        subtotal += producto.cantidad * producto.precio;
    });

    const itbis = subtotal * 0.18;
    const total = subtotal + itbis;

    const factura = {
        id: Date.now(),
        cliente: cliente,
        cedula: cedula,
        productos: productos,
        subtotal: subtotal,
        itbis: itbis,
        total: total,
        fecha: new Date().toLocaleString()
    };

    let facturas = JSON.parse(localStorage.getItem("facturas")) || [];

    facturas.push(factura);

    localStorage.setItem("facturas", JSON.stringify(facturas));

    alert("Factura guardada correctamente.");

    mostrarFacturas();
}

function mostrarFacturas() {
    const contenedor = document.getElementById("facturasGuardadas");

    let facturas = JSON.parse(localStorage.getItem("facturas")) || [];

    if (facturas.length === 0) {
        contenedor.innerHTML = `
            <p class="empty">No hay facturas guardadas.</p>
        `;
        return;
    }

    contenedor.innerHTML = "";

    facturas.forEach(factura => {
        contenedor.innerHTML += `
            <div class="factura">
                <p><strong>Cliente:</strong> ${factura.cliente}</p>
                <p><strong>Cédula/RNC:</strong> ${factura.cedula || "No especificado"}</p>
                <p><strong>Fecha:</strong> ${factura.fecha}</p>
                <p><strong>Total:</strong> RD$ ${factura.total.toFixed(2)}</p>

                <button onclick="eliminarFactura(${factura.id})">
                    Eliminar factura
                </button>
            </div>
        `;
    });
}

function eliminarFactura(id) {
    let facturas = JSON.parse(localStorage.getItem("facturas")) || [];

    facturas = facturas.filter(factura => factura.id !== id);

    localStorage.setItem("facturas", JSON.stringify(facturas));

    mostrarFacturas();
}

function limpiarFactura() {
    document.getElementById("cliente").value = "";
    document.getElementById("cedula").value = "";

    productos = [];

    mostrarProductos();
    calcularTotales();
}

function imprimirFactura() {
    window.print();
}

mostrarFacturas();
calcularTotales();