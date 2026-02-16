import { useState } from "react"

type Props = {
  agregarProducto: (nombre: string, precio: number) => void
}

function Form({ agregarProducto }: Props) {

  const [nombre, setNombre] = useState("")
  const [precio, setPrecio] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!nombre || !precio) {
      alert("Todos los campos son obligatorios")
      return
    }

    agregarProducto(nombre, Number(precio))

    setNombre("")
    setPrecio("")
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        placeholder="Nombre producto"
        value={nombre}
        onChange={(e) => setNombre(e.target.value)}
      />

      <input
        placeholder="Precio"
        type="number"
        value={precio}
        onChange={(e) => setPrecio(e.target.value)}
      />

      <button type="submit">Agregar</button>
    </form>
  )
}

export default Form
