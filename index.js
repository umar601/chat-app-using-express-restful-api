const express = require("express");

const app = express();

const path = require("path");

const port = 8080;

const methodOverride = require("method-override");

const mongoose = require("mongoose");

const user = require("./models/usermodel");


app.set("view engine","ejs");

app.set("views",path.join(__dirname,"views"));

app.use(express.static(path.join("public")));

app.use(express.urlencoded({extended:true}));

app.use(express.json());

app.use(methodOverride("_method"));

async function main() {

    await mongoose.connect("mongodb://127.0.0.1:27017/whatsapp");
    
}

main()
.then(()=>{
    console.log("working from index");
})
.catch((err)=>{
    console.log(err);
})

// let user1 = new user({sender:"umar",reciever:"abbas",message:"hello",date:new Date()});

// user1.save().then((res)=>{
//     console.log(res)
// })
// .catch((err)=>{
//     console.log(err);
// })


//home page 

app.get("/chat",async (req,res)=>{

    let allChats = await user.find()

    // console.log(allChats);
   
    res.render("homepage",{allChats});
})

//edit

app.get("/chat/:id/edit",async (req,res)=>{

    let {id} = req.params;

    // console.log(id)

    let chat = await user.findById(id);

    res.render("editpage",{chat});
})


app.patch("/chat/:id",async (req,res)=>{

    let {id} = req.params;

    let {message} =req.body;


    // console.log(message)


    await user.findByIdAndUpdate(id,{message:message}).then((res)=>{
        console.log(res)
    })

    res.redirect("http://localhost:8080/chat")
})

app.delete("/chat/:id",async (req,res)=>{

    let {id} = req.params;

    await user.findByIdAndDelete(id);

    res.redirect("http://localhost:8080/chat")

})

app.get("/chat/new",(req,res)=>{

    res.render("newchat");
})

app.post("/chat",(req,res)=>{

    let {sender,reciever,message} = req.body;

    let newuser = new user({sender:sender,reciever:reciever,message:message,date:new Date()});

    newuser.save()

    res.redirect("http://localhost:8080/chat")
})







app.listen(port,()=>{
    console.log(`server is listening at port ${port}`);
})
