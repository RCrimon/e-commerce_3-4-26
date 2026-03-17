import Products from "../Model/ProductsModel.js";

export const getProducts = async (req,res)=>{
  try{
    const products = await Products.find()
    res.status(200).json(products)
  }catch(err){
    console.log(err,'error')
    return res.status(500).json(err)
  }
 }