// tienda.js 
import express   from "express"
import nunjucks  from "nunjucks"
import session from "express-session"
import TiendaRouter from "./routes/router_tienda.js";
import connectDB from "./model/db.js"
import UsuariosRouter from "./routes/router_usuario.js";
import jwt from "jsonwebtoken";
import cookieParser from "cookie-parser";
import apiProductos from "./routes/api_productos.js";
import apiBusqueda from "./routes/api_busqueda.js";
import winston from "winston";
import cors from "cors";


await connectDB()
const app = express()
app.use(express.json());
app.use(cors())
const logger = winston.createLogger({
  level: "info",
  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.json()
  ),
  transports: [new winston.transports.Console()]
});

// Middleware logger
app.use((req, res, next) => {
  logger.info(`${req.method} ${req.url}`);
  next();
});


const IN = process.env.IN || 'development'

nunjucks.configure('views', {       
	autoescape: true,
	noCache:    IN === 'development',  
	watch:      IN === 'development',   
	express: app
})


app.set('view engine', 'html')

app.use('/static', express.static('public'))     

const PORT = process.env.PORT || 8000;
app.listen(PORT, () => {
  console.log(`Servidor ejecutandose en  http://localhost:${PORT}`);
})

app.use(session({
	secret: 'my-secret',      
	resave: false,          
	saveUninitialized: false  
}))
app.use(cookieParser());
app.use(express.urlencoded({ extended: true })); 
app.use(express.json());

app.use("/usuarios", UsuariosRouter);

const autentificacion = (req, res, next) => {
  const token = req.cookies.token;
  if (token) {
    try {
      const data = jwt.verify(token, process.env.JWT_SECRET_KEY);

			req.user = {
        loggedIn: true,
        usuario: data.usuario,
        admin: data.admin || false 
      };
      req.username = data.usuario;
			
      res.locals.usuario = data.usuario;
    } catch (err) {
      res.locals.usuario = undefined;
    }
  } else {
    res.locals.usuario = undefined;
  }
  next();
};
app.use(autentificacion);
app.use("/api/productos", apiProductos);
app.use("/api/busqueda-anticipada", apiBusqueda);

app.use(cors());

app.use("/", TiendaRouter);



