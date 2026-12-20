const mongoose=require("mongoose");
const  samplelistings=[{
    title:"Scluded beach house in Costa",
    description:"escape to a secluded beach house on the pacific",
    image:"https://static.vecteezy.com/system/resources/thumbnails/081/258/117/small/an-image-of-a-frying-pan-with-spices-and-herbs-photo.jpg",
    price:5000,
    country:"costa rice"
},
{
        title: "Luxury Villa in Manali",
        description: "Enjoy a luxury villa surrounded by beautiful mountains and green forests.",
        image: "https://images.unsplash.com/photo-1518780664697-55e3ad937233",
        price: 8000,
        location: "Manali",
        country: "India"
    },
   {
        title: "Secluded Beach House in Goa",
        description: "Escape to a beautiful beach house with ocean views and peaceful surroundings.",
        image: "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2",
        price: 5000,
        location: "Goa",
        country: "India"
    }];
console.log(samplelistings)
module.exports={data:samplelistings};
