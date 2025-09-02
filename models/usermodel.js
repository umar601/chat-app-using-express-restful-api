// const { default: mongoose } = require("mongoose");

const mongoose = require("mongoose");

async function main() {

    await mongoose.connect("mongodb://127.0.0.1:27017/whatsapp");
    
}

main()
.then(()=>{
    
    console.log("working from usermodel");
})
.catch((err)=>{
    
    console.log(err);
})


const userschema = mongoose.Schema(

    {
        sender:{
            type:String,
            required:true,
        },
         reciever:{
            type:String,
            required:true,
        },
         message:{
            type:String,
            required:true,
        },
         date:{
            type:Date,
           
        },
    }
)

const user = mongoose.model("user",userschema);

module.exports = user;