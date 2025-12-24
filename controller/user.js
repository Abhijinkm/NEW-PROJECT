const user=require("../model/user")
exports.registerUser= async(req,res)=>{
    try{
        const{name,email,password,age}=req.body;
    
const userExist=await User.findOne({email:email});
    if(userExist){
        return res.status(400).json({message:"email already exists"});

    }
    const newUser= await user. create({
        name,
        emaile,
        password:hashedpassword,
        age
    });
    res.status(201).json({
        message:"User registered successfully",
        newUser
    })
}catch(error){
    res.status(500).json({message:"error.meggage"})
}};
export const loginUser=async(req,res)=>{
    try{
        const{email,password}=req.body;     
        
    }