const mongoose = require("mongoose");

const user = require("./models/usermodel");

async function main() {

    await mongoose.connect("mongodb://127.0.0.1:27017/whatsapp");
    
};

main()
.then(()=>{
    console.log("working from init ");
})
.catch((err)=>{
    console.log(err);
})

user.insertMany([

        {sender:"umar",reciever:"abbas",message:"hello",date:new Date(),new:true,},
        {sender:"umar",reciever:"abbas",message:"hello",date:new Date(),new:true,},
        {sender:"umar",reciever:"abbas",message:"hello",date:new Date(),new:true,},
        {sender:"umar",reciever:"abbas",message:"hello",date:new Date(),new:true,},
        {sender:"umar",reciever:"abbas",message:"hello",date:new Date(),new:true,},
        {sender:"umar",reciever:"abbas",message:"hello",date:new Date(),new:true,},
        {sender:"umar",reciever:"abbas",message:"hello",date:new Date(),new:true,},
        {sender:"umar",reciever:"abbas",message:"hello",date:new Date(),new:true,},
        {sender:"umar",reciever:"abbas",message:"hello",date:new Date(),new:true,}
            
]);