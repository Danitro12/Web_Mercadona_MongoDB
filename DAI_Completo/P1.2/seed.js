import fs from 'node:fs'

// https://github.com/taoqf/node-html-parser
// se instala
// npm i node-html-parser
import { parse } from 'node-html-parser';


// Para acumular la informácion de los productos
const Info = []


// seed.js
import mongoose from 'mongoose'
	
import connectDB from '../model/db.js'
import Producto from '../model/Producto.js'
	
await connectDB()
	
const datos_productos = Lee_archivo('datos_mercadona.json')
const lista = JSON.parse(datos_productos)
const lista_productos = JSON.parse(datos_productos).map(p => ({
  nombre: p.texto_1,
  categoria: p.categoría, // cambiamos la clave
  url_img: p.url_img,
  texto_1: p.texto_1,
  texto_2: p.texto_2,
  texto_precio: p.texto_precio,
  precio_euros: p.precio_euros
}));


	
await Guardar_en_modelo(Producto, lista_productos)
	
mongoose.connection.close()

function Arregla_texto(texto) {
	let arreglado = texto.replace('\n', '')
	arreglado = arreglado.replace(/\s+/g, ' ')
	return arreglado.trim()
}


function Lee_archivo(archivo) {
    try {
        return fs.readFileSync(archivo, 'utf8')
    } catch (error) {
        console.error('Error leyendo archivo: ', error);
    }
}

async function Guardar_en_modelo(modelo, lista) {
	try {
		const insertados = await modelo.insertMany(lista)           // await siempre en funciones async
		console.log(`Insertados ${insertados.length} documentos`)
	} catch (error) {
		console.error(`Error guardando lista ${error.message}`)
	}
}
