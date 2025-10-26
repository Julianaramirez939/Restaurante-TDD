//JULIANA RAMIREZ MOLINA

let productos = [];

function resetData() {
  productos = [];
}
// 1- Registro de productos 
function registrarProducto(nombre, tipo, precio) {
  const area = asignarArea(tipo);
  const producto = { nombre, tipo, precio, area };
  productos.push(producto);
  return producto;
}

// Asignación según el área
function asignarArea(tipo) {
  if (tipo === 'comida') return 'restaurante';
  if (tipo === 'bebida') return 'bar';
  if (tipo === 'panadería') return 'panadería';
  return 'desconocida';
}


// 2-  Listar productos por área 
function listarPorArea(area) {
  return productos.filter(p => p.area === area);
}

// 3- Calcular ventas por área
function calcularVentasPorArea(ventas, area) {
  return ventas
    .filter(v => v.area === area)
    .reduce((acc, v) => acc + v.monto, 0);
}

// 4- Recomendación del producto más vendido
function productoMasVendido(ventas, area) {
  const filtradas = ventas.filter(v => v.area === area);
  const conteo = {};
  filtradas.forEach(v => conteo[v.nombre] = (conteo[v.nombre] || 0) + 1);
  return Object.keys(conteo).reduce((a, b) => conteo[a] > conteo[b] ? a : b);
}

module.exports = {
  resetData,
  registrarProducto,
  listarPorArea,
  calcularVentasPorArea,
  productoMasVendido
};
