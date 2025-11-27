const express = require("express");
const app = express()
const cors = require("cors");

app.use(cors());
app.use(express.json());

const products = [];

app.post("/products", (req, res)=>{
    const product = req.body
    products.push(product)
  res.json({
        message: "Product saved",
        product: product
  })
});


app.get("/products", (req, res) => {
    res.json(products); // yaha products array bhej rahe
});


app.listen(3000, ()=>{
   console.log("Server is running on 3000 port"); 
});