const mongo=require('mongoose')
const productschema=new mongo.Schema({
    name:String,
    price:String,
    category:String,
    description:String,
    photo:String,
})

const product= mongo.model('product',productschema)
module.exports=product