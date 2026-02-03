const express = require("express")
const app = express()
const mongoose = require("mongoose")
const Product = require("./models/product")
const productRouter = require("./routes/productRoutes")

app.use(express.json());
app.use(express.urlencoded({extended:false}));

app.use("/api/products",productRouter);


mongoose.connect("mongodb+srv://efraymemad12:Fero1234@mydata.3zodpif.mongodb.net/?appName=myData")
.then(()=>{
    console.log("DB connected")
    app.listen(3000, () => {
    console.log("Server is on port 3000")
})})
.catch(()=>{console.log("DB faild to connect")})



app.get("/",(req,res) => {
    res.send("Hello in my API")
});

