import Products from "../Model/ProductsModel.js";
import Order from "../Model/oderModel.js";
import sslcommerzLts from 'sslcommerz-lts'
import {v4 as uuid} from 'uuid'

const store_id = 'testbox'
const store_pass = 'qwerty'
const is_Live = false

export const paymentFun = async (req,res)=>{
  const {id} = req.params
  const tran_id = uuid()
  try {
    const product = await Products.findById(id)
    if(!product) return res.status(404).json({message : 'product not going'})
      const data = {
            total_amount: parseFloat(product.price),
            currency: 'BDT',
            tran_id: tran_id,
            success_url: `http://localhost:4002/carense/payment/success/${tran_id}`,
            fail_url: `http://localhost:4002/carense/payment/fail/${tran_id}`,
            cancel_url: 'http://localhost:4002/carense/payment/cancel',
            ipn_url: 'http://localhost:4002/ipn',
            shipping_method: 'Courier',
            product_name: product.title,
            product_category: 'Electronic',
            product_profile: 'general',
            cus_name: 'Customer Name', 
            cus_email: 'customer@mail.com',
            cus_add1: 'Dhaka',
            cus_city: 'Dhaka',
            cus_postcode: '1000',
            cus_country: 'Bangladesh',
            cus_phone: '01711111111',
            ship_name: 'Customer Name',
            ship_add1: 'Dhaka',
            ship_city: 'Dhaka',
            ship_postcode: '1000',
            ship_country: 'Bangladesh',
        };
        const NewOrder = await Order({
          ProductId : product._id,
          TransactionId : tran_id,
          Amount : data.total_amount,
          customerName: "Abir",
        })
        await NewOrder.save()
        const sslcz = new sslcommerzLts(store_id,store_pass,is_Live)
        const apiResponse = await sslcz.init(data)
        res.send({url: apiResponse.GatewayPageURL})
  } catch (error) {
   return console.log(error)
  }
}

export const paymentSuccess = async (req,res)=>{
  const {tranId} = req.params
  const result = await Order.findOneAndUpdate(
    {transitionId : tranId},
    {paidStatus : true }
  )
  if(result){
    res.redirect(`http://localhost:5173/payment/success/${tranId}`)
  }
}