import express from "express";
import { login, me, singup } from "../Controller/User.js";

const router = express.Router()

router.post('/singup',singup)
router.post('/login',login)
router.get('/me',me)
export default router

