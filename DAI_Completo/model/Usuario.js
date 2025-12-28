import mongoose from "mongoose";
import bcrypt from 'bcrypt';

const UsuarioSchema = new mongoose.Schema({
  usuario : {type: String, unique: true, required: true},
  password : {type: String, required: true},
  admin: {type: Boolean, default: false, required: false}
});

UsuarioSchema.pre("save", async function (next) {
  try{
    if (!this.isModified("password")) return next();
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch(error){
    next(error);
  }
  
});

UsuarioSchema.methods.isValidPassword = async function (password) {
    console.log(password)
  try{
    return await bcrypt.compare(password, this.password);
  } catch(error){
    throw new Error('Password comparison failed');
  }
}


const Usuario = mongoose.model("Usuario", UsuarioSchema);

export default Usuario;