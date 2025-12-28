
// cambio-precio.js
const cambiar_precio = (evt) => {
	const boton = evt.target 				// elemento al que se hecho click
  const id = boton.dataset.id
	const input = document.querySelector(`input[data-id="${id}"]`)
  const nuevoPrecio = parseFloat(input.value)
  console.log("ID:", id, "Nuevo precio:", nuevoPrecio)
	fetch(`/api/productos/${id}`,{
			method: "PUT",
			headers: {
				'Content-Type': 'application/json;charset=utf-8'
			},
			body: JSON.stringify({precio_euros: nuevoPrecio})
		})
		.then(res => res.json())
		.then( res => {
			console.log(`Producto cambiado correctamente, precio nuevo: ${nuevoPrecio}`,res)
			// poner el precio actualizado
		})
		.catch(err => {
			console.error(err)
			// poner mesaje de error
	})
} 


const botones_cambiar_precio = document.querySelectorAll(".btn-cambiar-precio")

for (const boton of botones_cambiar_precio) {
	boton.addEventListener('click', cambiar_precio)
}