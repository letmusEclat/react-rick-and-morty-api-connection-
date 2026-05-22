export default function MisDatos(){
  const productos = [
    { nombre: 'Tv', id: 1, precio: 1000000},
    { nombre: 'Xbox', id: 2, precio: 2000000 },
    { nombre: 'Play', id: 3, precio: 1850000}
  ];

  const listaProductos = productos.map(producto =>
    <li key={producto.id}>
      {producto.nombre} - {producto.precio}
    </li>
  );

  return (
    <ul>
      {listaProductos}
    </ul>
  )
}