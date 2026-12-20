const express= require("express")
const app=express();
const mongoose=require("mongoose");
const Listing=require("./models/listing.js")
const initdb = require("./init");
const path=require("path");
const methodoverride=require("method-override");
const ejsMate=require("ejs-mate");
require("dotenv").config();

async function main(){
    await mongoose.connect(process.env.ATLASDB_URL);
}

main()
.then(()=>{
    console.log("connect to db");
})
.catch((err)=>{
    console.log(err)
});
require("dotenv").config();

const OpenAI = require("openai");

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY
});
app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));
app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(express.static("public"));
app.use(methodoverride("_method"));
app.engine("ejs",ejsMate);
app.use(express.static(path.join(__dirname,"/public")));


app.post("/chat", async (req, res) => {
    try {
        const { message } = req.body;

        const response = await openai.responses.create({
            model: "gpt-4.1-mini",
            input: message
        });

        res.json({ reply: response.output_text });
    } catch (error) {
        console.log(error);
        res.status(500).json({
            error: "AI do not response due to server error."
        });
    }
});
app.get("/",(req,res)=>{
    res.redirect("/listings");
})
app.get("/contact", (req, res) => {
    res.render("contact.ejs");
});
//new route
app.get("/listings/new",(req,res)=>{
    res.render("listings/new.ejs")
});
//show   route
app.get("/listings/:id",async(req,res)=>{
    let {id} = req.params;
    const listing = await Listing.findById(id);
    res.render("listings/show.ejs",{listing});
})
//create route
app.post("/listings",async(req,res)=>{
  const newListing=  new Listing(req.body.listing);
   await newListing.save();
   res.redirect("/listings");
});
//index route
app.get("/listings",async(req,res)=>{
    const alllistings=await Listing.find({});
       res.render("listings/index.ejs",{alllistings});
});
//edit route
app.get("/listings/:id/edit",async(req,res)=>{
   let {id}=req.params;
   const listing= await Listing.findById(id);
   res.render("listings/edit.ejs",{listing});
})
//update route
app.put("/listings/:id",async(req,res)=>{
    let {id}=req.params;
    await Listing.findByIdAndUpdate(id,
        {...req.body.listing});
    res.redirect("/listings");
});
//Delete route
app.delete("/listings/:id",async(req,res)=>{
    let {id}=req.params;
    let deletedlisting= await Listing.findByIdAndDelete(id);
    console.log(deletedlisting);
    res.redirect("/listings"); 
});
const PORT = process.env.PORT || 8080;

app.listen(PORT,"0.0.0.0",()=>{
    console.log(`${PORT} port is working`);
});

initdb 

