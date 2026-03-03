import Products from "../Model/ProductsModel.js";

export const getProducts = async (req,res)=>{
  try{
    const products = await Products.find()
    res.status(200).json(products)
    res.send(products)
  }catch(err){
    console.log(err,'error')
    res.status(500).json(err)
  }
 }