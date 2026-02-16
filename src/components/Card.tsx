type Producto = {
  id: number
  nombre: string
  precio: number
}

type Props = {
  producto: Producto
  eliminarProducto: (id: number) => void
}

function Card({ producto, eliminarProducto }: Props) {
  return (
    <div style={{ border: "1px solid gray", padding: "10px", margin: "10px" }}>
      <h3>{producto.nombre}</h3>
      <p>Precio: ${producto.precio}</p>

      <button onClick={() => eliminarProducto(producto.id)}>
        Eliminar
      </button>
    </div>
  )
}

export default Card
