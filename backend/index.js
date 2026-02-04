const port = process.env.PORT || 4000;
const express = require("express");
const app = express();
const mongoose = require("mongoose");
const jwt = require("jsonwebtoken");
const multer = require("multer");
const path = require("path");
const cors = require("cors");
const { type } = require("os");
require("dotenv").config();

app.use(express.json());
app.use(cors());

const mongoURI = process.env.MONGO_URI;

if (!mongoURI) {
	console.error("ERROR: MONGO_URI is not set in .env file");
	process.exit(1);
}

mongoose.connect(mongoURI, { 
	serverSelectionTimeoutMS: 5000,
	socketTimeoutMS: 45000,
})
	.then(() => console.log("MongoDB connected successfully"))
	.catch((err) => {
		console.log("MongoDB connection error: " + err.message);
	});

// Schema for creating products
const Product = mongoose.model("Product", {
    id: { type: Number, required: true },
    name: { type: String, required: true },
    image: { type: String, required: true },
    category: { type: String, required: true },
    new_price: { type: Number, required: true },
    old_price: { type: Number, required: true },
});

app.get("/",(req,res)=>{
    res.send("express app is running")

})
//image storage engine
const storage = multer.diskStorage({
    destination:'./upload/images',
    filename:(req,file,cb)=>{
        return cb(null,`${file.fieldname}_${Date.now()}${path.extname(file.originalname)}`)
    }
})

const upload = multer({storage:storage})

//creating upload images
app.use('/images', express.static('upload/images'))

app.post("/upload",upload.single('product'),(req,res)=>{
    res.json({
        success:1,
        image_url: `http://localhost:${port}/images/${req.file.filename}`
    })
})

// Add product to database
app.post('/addproduct', async (req, res) => {
    try {
        let products = await Product.find({});
        let id = products.length > 0 ? products[products.length - 1].id + 1 : 1;

        const product = new Product({
            id: id,
            name: req.body.name,
            image: req.body.image,
            category: req.body.category,
            new_price: req.body.new_price,
            old_price: req.body.old_price,
        });

        await product.save();
        console.log("Product saved:", product.name);
        res.json({ success: true, name: req.body.name });
    } catch (error) {
        console.error("Error adding product:", error);
        res.status(500).json({ success: false, error: error.message });
    }
});

// Get all products
app.get('/allproducts', async (req, res) => {
    try {
        let products = await Product.find({});
        console.log("All products fetched");
        res.send(products);
    } catch (error) {
        console.error("Error fetching products:", error);
        res.status(500).json({ success: false, error: error.message });
    }
});

// Remove product
app.post('/removeproduct', async (req, res) => {
    try {
        await Product.findOneAndDelete({ id: req.body.id });
        console.log("Product removed");
        res.json({ success: true, name: req.body.name });
    } catch (error) {
        console.error("Error removing product:", error);
        res.status(500).json({ success: false, error: error.message });
    }
});

//creating new collection

app.get('/newcollection',async (req,res)=>{
    let products = await Product.find({});
    let newcollection = products.slice(1).slice(-8);
    console.log("Newcollection feteched");
    res.send(newcollection);
})

//creating popular items endpoint
app.get('/popularitems',async (req,res)=>{
    let products = await Product.find({category:'jacket'});
    let popularitems = products.slice(1).slice(0,4);
    console.log("Popularitems feteched");
    res.send(popularitems);
})

//creating adding products

app.post('/addproducts',async(req,res)=>{
    console.log(req.body);
})


//schema

const Users = mongoose.model('User',{
    name:{
        type:String,
    },
    email:{
        type:String,
        unique:true,
    },
    password:{
        type:String,
    },
    cartDate:{
        type:Object,
    },
    date:{
        type:Date,
        default:Date.now,
    }
})


//creating endpoint for registered user

app.post('/signup', async(req,res)=>{
    let check = await Users.findOne({email:req.body.email});
    if (check){
        return res.status(400).json({success:false,errors:"existing email"})
    }
    let cart = {};
    for (let i=0;i<300;i++){
        cart[i]=0;
    }
    const use = new Users({
        name:req.body.name,
        email:req.body.email,
        password:req.body.password,
        cartDate:cart,
    })
    await use.save();

    const data = {
        user:{
            id:use.id
        }
    }
    const token = jwt.sign(data,'secret_ecom');
    res.json({success:true,token:token})
})


//creating endpoint for login user

app.post('/login', async(req,res)=>{
    let user = await Users.findOne({email:req.body.email});
    if(user){
        const passCompare = req.body.password===user.password;
        if (passCompare){
            const data = {
                user:{
                    id:user.id
                }
            }
            const token = jwt.sign(data,'secret_ecom');
            res.json({success:true,token:token});
        }
        else{
            return res.status(400).json({success:false,errors:"invalid credentials"})
        }
    }
    else{
        return res.status(400).json({success:false,errors:"wrong email"})
    }
})

//creating middle wear to fetch user
const fetchuser = (req,res,next)=>{
    const token = req.header('auth-token');
    if (!token){
        return res.status(401).json({success:false,errors:"please authenticate using valid token"})
    }
    try {
        const data = jwt.verify(token, 'secret_ecom');
        req.user = data.user;
        next();
    } catch (error) {
        return res.status(401).json({success:false,errors:"please authenticate using valid token"})
    }
}   

//create cart item endpoint

app.post('/addCartItem',fetchuser,async(req,res)=>{
    let userData = await Users.findOne({_id:req.user.id});
    userData.cartDate[req.body.itemId] +=1;
    await Users.findOneAndUpdate({_id:req.user.id},{cartDate:userData.cartDate});
    res.send({success:true});

})

//create remove cart item endpoint

app.post ('/removeCartItem',fetchuser,async(req,res)=>{
    let userData = await Users.findOne({_id:req.user.id});
    if(userData.cartDate[req.body.itemId] > 0)
    userData.cartDate[req.body.itemId] -=1;
    await Users.findOneAndUpdate({_id:req.user.id},{cartDate:userData.cartDate});
    res.send({success:true});
})


//creating get user cart endpoint
app.post('/getusercart',fetchuser,async(req,res)=>{
    let userData = await Users.findOne({_id:req.user.id});
    res.send(userData.cartDate);
})



app.listen(port,(error)=>{
    if (!error) {
        console.log("server running on port "+port)
    }
    else{
        console.log("error: "+error)
    }
})