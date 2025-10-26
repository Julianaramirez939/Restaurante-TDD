//JULIANA RAMIREZ MOLINA
const { expect } = require('chai');
const restaurante = require('../src/restaurante.js');

describe('Restaurante "Candy y Lulù', () => {

  beforeEach(() => {
    restaurante.resetData();
  });

  // 1- Registro de productos y asignación del área segùn su tipo (bebida, comida o panaderia)
  it('Debe registrar un producto y asignarle el área correcta', () => {
    const producto = restaurante.registrarProducto('Cerveza artesanal', 'bebida', 50);
    expect(producto.area).to.equal('bar');
  });

  // 2 -Listar productos por área
  it('Debe listar solo los productos del área restaurante', () => {
    restaurante.registrarProducto('Tacos al pastor', 'comida', 85);
    restaurante.registrarProducto('Pan de chocolate', 'panadería', 25);
    const lista = restaurante.listarPorArea('restaurante');
    expect(lista).to.have.lengthOf(1);
    expect(lista[0].nombre).to.equal('Tacos al pastor');
  });

  // 3- Calcular ventas por área
  it('Debe calcular correctamente las ventas del área panadería', () => {
    const ventas = [
      { nombre: 'Tacos al pastor', area: 'restaurante', monto: 100 },
      { nombre: 'Pan de chocolate', area: 'panadería', monto: 150 },
      { nombre: 'Cerveza artesanal', area: 'bar', monto: 200 }
    ];
    const total = restaurante.calcularVentasPorArea(ventas, 'panadería');
    expect(total).to.equal(150);
  });

  // 4 -Recomendación del producto más vendido
  it('Debe retornar el producto más vendido en el bar', () => {
    const ventas = [
      { nombre: 'Cerveza artesanal', area: 'bar', monto: 50 },
      { nombre: 'Cerveza artesanal', area: 'bar', monto: 60 },
      { nombre: 'Whisky', area: 'bar', monto: 80 }
    ];
    const top = restaurante.productoMasVendido(ventas, 'bar');
    expect(top).to.equal('Cerveza artesanal');
  });

});
