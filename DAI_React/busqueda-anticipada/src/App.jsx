import { useState } from "react"
import Navegacion from "./components/Navegacion"
import Resultados from "./components/Resultados"

export default function App() {
  const [busqueda, setBusqueda] = useState("")

  const handleInput = (evt) => setBusqueda(evt.target.value)

  return (
    <div className="bg-gray-50 min-h-screen w-screen flex flex-col items-center">
      <Navegacion onInput={handleInput} />
      <Resultados de={busqueda} />
    </div>
  )
}