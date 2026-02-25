//yeh index.js hmara root file hai backend ka jisme hum basic http server bnai ge aur wahi backend ko run karenge.

import express from 'express';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import cors from 'cors';

import noteRoutes from './routes/note.route.js'

const app = express();
dotenv.config()
const port = process.env.PORT || 4002;

//DATABASE CONNECTION     {try catch use karenge kyuki exception aah sakti hai agar database connect na ho paye}
try {
   mongoose.connect(process.env.MONGO_URL)
   console.log("conntected to MongoDB")
} catch (error) {
    console.log("Error connecting to MongoDB", error)
}
// Routing Middleware
app.use(express.json()); // yeh line request ke body me jo bhi json data hoga use read karne ke liye hai.
app.use(cors()); // yeh line cross origin requests ko allow karne ke liye hai. frontend aur backend alag alag ports pe run ho rahe hain isliye yeh zaroori hai.
app.use("/api/v1/noteapp",noteRoutes) // api/v1/notetaking ye base path hai jiske under saare note related routes aayenge.


app.listen(port,() => {
    console.log(`server is running on ${port}`);
})