import mongoose from "mongoose";

const mongooseSchema = mongoose.Schema({
  title:String,
  price:String,
  description:String,
  category:String,
  image:String,
  
})

const Products = mongoose.model('Products',mongooseSchema)

export default Products

