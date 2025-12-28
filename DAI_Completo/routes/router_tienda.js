// ./routes/router_tienda.js
import express from "express";
import Producto from "../model/Producto.js";
const router = express.Router();
      

router.get('/', async (req, res)=>{
  try {
    
    const todos_productos = await Producto.find({})   
		const productos = [];
    const total = todos_productos.length;
    const indices = [];
    

    
      
    while (indices.length < 3 && indices.length < total) {
      const rand = Math.floor(Math.random() * total);
      if (!indices.includes(rand)) indices.push(rand);
    }

    for (let i = 0; i < indices.length; i++) {
      productos.push(todos_productos[indices[i]]);
    }

  
    let cantidadCarrito = req.session.cantidadCarrito || 0;
    let precioCarrito = req.session.precioCarrito;
    res.render('portada.html', { productos, cantidadCarrito , precioCarrito, esAdmin: req.user ? req.user.admin : false})    
  } catch (err) {                                
	console.error(err)
    res.status(500).send({err})
  }
})

router.get('/busqueda', async (req,res)=>{
  const query = req.query.busqueda || "";
  req.session.ultimaBusqueda = query;
  try {
     

    const productos = await Producto.find({
      $or: [
        { texto_1: { $regex: query, $options: 'i' } },
        { texto_2: { $regex: query, $options: 'i' } },
      ]
    });

    let cantidadCarrito = req.session.cantidadCarrito || 0;
    let precioCarrito = req.session.precioCarrito;
    req.session.productos = productos;
    res.render('portada.html', { productos, cantidadCarrito , precioCarrito, esAdmin: req.user ? req.user.admin : false});

  } catch(err){
    console.error(err);
    res.status(500).send({ err });
  }
})


router.post("/al_carrito/:id", async (req, res) => {
  const productoId = req.params.id;

  if (!req.session.carrito) req.session.carrito = [];
  if (!req.session.precioCarrito) req.session.precioCarrito = 0;
  const producto = await Producto.findById(productoId);

  req.session.carrito.push({
    id: producto._id,
    nombre: producto.nombre,
    precio: producto.precio_euros
  });

  req.session.cantidadCarrito = req.session.carrito.length;
  req.session.precioCarrito += producto.precio_euros;
  
  const urlAnterior = req.get('Referer')
  res.redirect(urlAnterior)
});

router.get("/busqueda-anticipada", async (req, res) =>{
  const texto = (req.query.texto || "").trim();

  if (texto.length < 3) return res.render("busqueda-anticipada.html", { resultados: [], texto });

  const regex = new RegExp(texto, "i");
  const resultados = await Producto.find({ $or: [{ texto_1: regex }] }).limit(20);

  res.render("busqueda-anticipada.html", { resultados, texto })

  });
 
export default router