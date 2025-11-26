document.addEventListener('DOMContentLoaded', () => {
    const productos = [
        { nombre: "Laptop", precio: 3500 },
        { nombre: "Mouse", precio: 80 },
        { nombre: "Monitor", precio: 1200 },
        { nombre: "Teclado", precio: 150 },
    ];
    
    const btnGenerar = document.getElementById('btnGenerarTabla');
    const contenedor = document.getElementById('contenedorTabla');

    btnGenerar.addEventListener('click', () => {
        contenedor.innerHTML = ''; 

        const tabla = document.createElement('table');
        tabla.style.borderCollapse = 'collapse'; 
        
        const thead = tabla.createTHead();
        const filaEncabezado = thead.insertRow();
        
        const encabezados = Object.keys(productos[0]); 
        
        encabezados.forEach(key => {
            const th = document.createElement('th');
            th.textContent = key.charAt(0).toUpperCase() + key.slice(1); 
            th.style.border = '1px solid black';
            th.style.padding = '8px';
            filaEncabezado.appendChild(th);
        });

        const tbody = tabla.createTBody();

        productos.forEach(producto => {
            const fila = tbody.insertRow();
            
            Object.values(producto).forEach(valor => {
                const celda = fila.insertCell();
                celda.textContent = valor;
                celda.style.border = '1px solid black';
                celda.style.padding = '8px';
            });
        });

        contenedor.appendChild(tabla);
        btnGenerar.disabled = true; 
    });
});