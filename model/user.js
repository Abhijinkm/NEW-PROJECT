const { match } = require("assert");
const { default: mongoose } = require("mongoose");

const userSchema = new mongoose.Schema({
    Name:{
    type:String,
    required:[true,"enter your name"],
    trim:[true],

},
email:{
    type:String,
    required:[true,"enter your email"],
    unique:[true,],
    match: [/^\S+@\S+\.\S+$/, "Invalid email format"],

},
age:{
    type:Number,
  
},
password:{
    type:String,
    required:[true,"enter your password "],
    minlength:[8]
},

})
const user = mongoose.model("user",userSchema);

