import mongoose from 'mongoose';
import User from '../Model/userModel.js'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import dotenv from 'dotenv'

dotenv.config()
const Jwt = process.env.JWT


export const singup = async (req,res)=>{
  try {
    const {fullname,email,password} = req.body;
    const users =await User.findOne({email});
    if(users){
     return res.status(400).json({message:'user already exists'})
    }
    const passwordHash = await bcrypt.hash(password,10)
    const creatUSer = new User({
      fullname:fullname,
      email:email,
      password:passwordHash
    })
    const saveUser = await creatUSer.save()
    res.json({message:'user created succsefull 2',
      user : saveUser
    })
  } catch (error) {
    
  }
}

export const login = async (req,res)=>{
  try {
    const {email,password} = req.body
  const user = await User.findOne({email})
  const matchPassword = await bcrypt.compare(password,user.password)
  if(!user || !matchPassword){
   return res.status(400).json({message:'user not match'})
  }
  const token = jwt.sign(
    {userId : user._id,
      userEmail : user.email
    },
    Jwt,{expiresIn : '1d'}
  )
    return res.json({message:'user login successfull yeh',
      token : token,
      user: {
      email : user.email,
      fullname : user.fullname,
      _id : user._id
    }
     })
  
 
  } catch (error) {
   return res.status(500).json({message:'not success'})
  }
}

export const me = async (req,res)=>{
  try {
    const authHeader =  req.headers.authorization
  if(!authHeader || !authHeader.startsWith('Bearer ')){
    return res.status(401).json({message: 'Token ney, login korun'})
  }

  const token = authHeader.split(' ')[1]
  const decoded = jwt.verify(token,Jwt)
  const user = await User.findById(decoded.userId).select('-password')

  if(!user) return res.status(404).json({message:'User not find '})
    res.json(user)
  } catch (error) {
    res.status(401).json({message:'Invailed Token'})
  }
}



