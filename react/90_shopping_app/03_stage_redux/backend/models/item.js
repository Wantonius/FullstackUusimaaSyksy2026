const mongoose = require("mongoose");

const Schema = mongoose.Schema({
	type:String,
	count:Number,
	price:Number,
	user:{type:String,index:true}
})

module.exports = mongoose.model("Item",Schema);