const User = require("../models/userModel")

const creatUser = async(req,res) =>{
    try{
        const newUser = new User(req.body)
        const {email} = newUser

        const userExist = await User.findOne({email})
        if(userExist){
            return res.status(400).json({Message:"User Already Exist"})
        }
        const saveData = await newUser.save()
        res.status(200).json({Message:"Created User Done",saveData})

    }catch(err){
        res.status(500).json({Message:"Server Error",err:err.message})
    }
}

const getAllUser = async(req,res) =>{
    try{
        const userData = await User.find()
        if(!userData || userData.length === 0){
            return res.status(404).json({Message:"No Users Created Yet"})
        }
        return res.status(200).json(userData)
    }catch(err){
        res.status(500).json({Message:"Server Error",err:err.message})
    }
}

const getUserById = async(req,res) =>{
    try{
        const id = req.params.id
        const userExistid = await User.findById(id)

        if(!userExistid){
            return res.status(404).json({Message:"User Not Founded."})
        }
        return res.status(200).json(userExistid)
    }catch(err){
        res.status(500).json({Message:"Server Error",err:err.message})
    }
}

const updateUser = async(req,res) => {
    try{
        const id = req.params.id
        const userExistid = await User.findById(id)

        if(!userExistid){
            return res.status(404).json({Message:"User Not Founded."})
        }
        const updated = await User.findByIdAndUpdate(id,req.body,
            {
                new:true,
            });
            return res.status(200).json(updated)

    }catch(err){
        res.status(500).json({Message:"Server Error",err:err.message})
    }
}

const deleteUser = async(req,res) =>{
    try{
        const id = req.params.id
        const userExistid = await User.findById(id)

        if(!userExistid){
            return res.status(404).json({Message:"User Not Founded."})
        }

        const deleted = await User.findByIdAndDelete(id)
        
        return res.status(200).json({Message:"User Deleted Done."})

    }catch(err){
        res.status(500).json({Message:"Server Error",err:err.message})
    }
}

module.exports = {
    creatUser,
    getAllUser,
    getUserById,
    updateUser,
    deleteUser
}
