import useSWR from "swr"
import Spinner from "./Spinner"


const fetcher = async (url) => {
  const res = await fetch(url)
  if (!res.ok) throw new Error("Error en la búsqueda")
  return res.json()
}


export default function Resultados({ de }) {

  const debeBuscar = de.length >= 3
  const { data, error } = useSWR(
    debeBuscar ?
      `/api/busqueda-anticipada/${encodeURIComponent(de)}`:null,
      fetcher
  )

  if (de.length < 3) return <div className="p-4">Al menos 3 caracteres</div>


  const ponProductos = (data) => (
    <ul className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4">
      {data.map(p => (
        <li key={p.id} className="max-w-sm rounded overflow-hidden w-60 hover:shadow border p-2">
          <img src={p.url_img} alt={p.texto_1} className="w-full h-48 object-cover mb-2" />
          <div class="px-2 py-2">
					  <div class="mb-2 text-sm">{p.texto_1}</div>
					  <div class="mb-2 text-sm">{p.texto_precio} €</div>
				  </div>
        </li>
      ))}
    </ul>
  )





  return (
  <div className="flex flex-col items-center p-6">
    <div className="w-full max-w-6xl text-lg font-semibold text-gray-700">
      {error && <div>Error</div>}
      {data && ponProductos(data)}
    </div>
  </div>
  )
}