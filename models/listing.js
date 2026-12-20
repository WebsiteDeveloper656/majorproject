const mongoose =require("mongoose");
const Schema = mongoose.Schema
const listingSchema=new Schema({
    title:{
        type:String,
        required:true,
    },
    description:String,
    image:{
        type:String,
        default:
            "https://static.vecteezy.com/system/resources/thumbnails/081/258/117/small/an-image-of-a-frying-pan-with-spices-and-herbs-photo.jpg",
        set:(v)=>
        v === ""? "https://static.vecteezy.com/system/resources/thumbnails/083/300/841/small/juicy-chicken-burger-commercial-food-image-photo.jpg"
        :v,
    },
    price:Number,
    location:String,
    country:String,
});
const listing =mongoose.model("listing",listingSchema);
module.exports=listing;
