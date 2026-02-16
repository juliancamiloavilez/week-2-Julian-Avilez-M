import { useState } from "react"
import Header from "./components/Header"
import Form from "./components/Form"
import List from "./components/List"

type Producto = {
  id: number
  nombre: string
  precio: number
}

function App() {

  const [productos, setProductos] = useState<Producto[]>([])

  const agregarProducto = (nombre: string, precio: number) => {
    const nuevo = {
      id: Date.now(),
      nombre,
      precio
    }

    setProductos([...productos, nuevo])
  }

  const eliminarProducto = (id: number) => {
    setProductos(productos.filter(p => p.id !== id))
  }

  return (
    <div style={{ padding: "20px" }}>
      <Header />
      <Form agregarProducto={agregarProducto} />
      <List
        productos={productos}
        eliminarProducto={eliminarProducto}
      />
    </div>
  )
}

export default App
