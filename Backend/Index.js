import express from 'express'
import mongoose from 'mongoose'
import dotenv from 'dotenv'
import cors from 'cors'

import ProductsRoutes from './Router/ProductsRoute.js'
import userRoutes from './Router/userRoute.js'
import paymentRoutes from './Router/PaymentRoute.js'


const app = express()

dotenv.config()
app.use(cors())
app.use(express.json())

const prot = process.env.PROT || 4000;
const mongodbUrl = process.env.MONGODBURL;


const ConactDb = async ()=>{
  try {
  mongoose.connect(mongodbUrl)
  console.log('succes fully')
} catch (error) {
  
}
}
ConactDb()

app.use('/products',ProductsRoutes)
app.use('/user',userRoutes)
app.use('/carense',paymentRoutes)
app.listen(prot)