import mongoose from "mongoose";



const OderSchema = mongoose.Schema({
  ProductId : {
    type: mongoose.Schema.Types.ObjectId,
    ref:'Products',
    required:true
  },
  TransactionId : String,
  Amount : Number,
  PaidStatus : {type:Boolean , default:false},
  customerName: String,
  customerEmail: String,
  orderDate: {type:Date, default:Date.now}
})

const Order = mongoose.model('Order',OderSchema)

export default Order
