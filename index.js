const { connect } = require("mongoose");

const express= require("express");
const mongoose=require(mongoose);
const app=express();
 app.use(express.json());
//connect mongoDb
monggose
.connect("mongodb://localhost:27017/product")
//Schema
const productSchema=new mongoose.productSchema({
    name:string,
    price:number,
    inStock:Boolean,
})
const user=new.mongoose.model("product",productSchema);

app.post("/product",async(req,res)=>{
    const{name,price,Instock}=req.body;
    validation
     if(typeof name !== "string" || typeof price !== "number" || typeof Instock != "Boolean"){
         return res.status(400).json({
             message:"product not found"
         });
     }
    const product= await product.findone({
        name:req.body.name,
        price:req.body.price,
        Instock:req.body.Instock,
    });
        res.status(200).json({
        msg:"product found",
        product:product,
    });

});
app.get("/products",async(req,res)=>{
    const product = await Product.create(req.body);
    res.json(product);
});

app.get("/products/:id", async(req,res)=>{
    const products  = await Product.find({productId: req.params.productId});
    res.json(products);
});

app.put("/products/id")
    


app.listen(3000,()=>console.log("server started"));
