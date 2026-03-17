import express from 'express'

import { paymentFun, paymentSuccess } from '../Controller/payment.js'

const router = express.Router()

router.post('/payment/:id',paymentFun)
router.post('/payment/success/:tranId',paymentSuccess)

export default(router)