let products = require('./products')
let cors=require('cors')
const express = require('express');
const mongoose=require('mongoose')
const app = express()
const port = 3000

let logger=function(req,res,next){
  console.log(req.method,Date.now(),"midleware passed")
  next();
}

//inbuilt middleware with converts json format
app.use(logger)
app.use(express.json())

app.use(cors({
    origin:'http://localhost:5173'
}))
//app,METHOD(PATH,HANDLER);
//s2-establish connection b/w server and db
 async function connection(){
  await mongoose.connect('mongodb://localhost:27017/SECEDB')
}

//s3 create a schema
let productschema=new mongoose.Schema({
  title:{type:String,required:true},
  price:{type:Number,require:true},
  image:{type:String,required:true},

})
//s4-create module
let productmodel=mongoose.model('product',productschema)
app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.get('/products', (req, res) => {
  res.json(products)
})


//create a route where seller can post the products
app.post('/products',(req,res)=>{
        const {id,title,price,image} = req.body
        let newproduct ={id,title,price,image}
        products.push(newproduct)
        res.json({msg:"product saved successfully"})
})
app.get('/products/:productid', (req, res) => {
  let id=req.params.productid
  res.json(products[id-1])
})
//query parameters









app.listen(port, async() => {
  console.log(`Example app listening on port ${port}`)

  connection();
  console.log("db is connected")

let p =  await productmodel.findByIdAndUpdate('6b0d02df5695dbc5ef736fc1',{price:92000})
 console.log(p)
});