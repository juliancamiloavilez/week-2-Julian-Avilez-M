import Card from "./Card"

type Producto = {
  id: number
  nombre: string
  precio: number
}

type Props = {
  productos: Producto[]
  eliminarProducto: (id: number) => void
}

function List({ productos, eliminarProducto }: Props) {
  return (
    <div>
      <h2>Lista de Productos</h2>

      {productos.length === 0 ? (
        <p>No hay productos registrados</p>
      ) : (
        productos.map((producto) => (
          <Card
            key={producto.id}
            producto={producto}
            eliminarProducto={eliminarProducto}
          />
        ))
      )}
    </div>
  )
}

export default List
