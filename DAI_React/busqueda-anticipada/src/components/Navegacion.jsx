export default function Navegacion({ onInput }) {
  return (
    <header className="bg-white shadow p-4 flex items-center justify-between w-full">
      <div className="flex-shrink-0">
        <img src="/src/assets/logo_mercadona.png" alt="Logo Mercadona" width={150} height={35} />
      </div>

      <div className="flex-1 max-w-xl ">
        <input
          type="text"
          placeholder="Buscar productos..."
          className="w-full rounded-full border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          onChange={onInput}
        />
      </div>

      <div className="flex items-center space-x-4">
        <a href="#" className="text-gray-700 hover:text-black">Categorías</a>
        <a href="#" className="text-gray-700 hover:text-black">Listas</a>
        <div className="flex items-center bg-yellow-400 text-black rounded-full px-3 py-1 font-semibold">
          <span className="mr-2">🛒</span>
        </div>
      </div>
    </header>
  )
}