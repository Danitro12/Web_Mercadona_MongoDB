      
import express from "express";
import Usuario from "../model/Usuario.js";
import jwt from "jsonwebtoken";

const router = express.Router();
      

router.get('/login',(req, res)=>{
  res.render("login.html");
})

router.post('/login',async(req,res)=>{
  const {usuario, password} = req.body;
  try {
    const user = await Usuario.findOne({ usuario });
    if (!user) return res.render("login.html", { error: "Usuario no encontrado" });

    const ok = await user.isValidPassword(password);
    if (!ok) return res.render("login.html", { error: "Contraseña incorrecta" });

    const token = jwt.sign({ usuario: user.usuario , admin: user.admin}, process.env.JWT_SECRET_KEY);

    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.IN === 'production'
    }).redirect("/"); 
} catch (err) {
    console.error(err);
    res.status(500).send("Error interno");
}
})

router.get('/registro', (req, res)=>{
  res.render("registro.html");
})

router.post('/registro', async (req, res) =>{
  const { usuario, password } = req.body;
  try {
    const existe = await Usuario.findOne({ usuario });
    if (existe) return res.render("registro.html", { error: "El usuario ya existe" });
    const user = new Usuario({ usuario, password });
    await user.save();
    res.redirect("/usuarios/login");
  } catch (err) {
    console.error(err);
    res.status(500).send("Error interno");
  }
})

router.get('/logout',(req,res) => {
  res.clearCookie("token").redirect("/");
  //
  res.redirect('/')
})

// ... importaciones y setup del router

// Nueva ruta para obtener todos los usuarios
router.get('/todos', async (req, res) => {
  try {
    // Usamos .find({}) para obtener todos los documentos
    // .select('usuario -_id') le dice a Mongoose que solo queremos el campo 'usuario'
    // y que excluya el campo por defecto '_id'
    const users = await Usuario.find({}).select('usuario -_id');

    // Muestra los usuarios en la consola del servidor
    console.log("Lista de Usuarios (solo nombre):", users);

    // Responde al cliente con la lista (ajusta el formato según necesites)
    res.status(200).json(users);

  } catch (err) {
    console.error("Error al obtener todos los usuarios:", err);
    res.status(500).send("Error interno del servidor al listar usuarios");
  }
});


export default router;
