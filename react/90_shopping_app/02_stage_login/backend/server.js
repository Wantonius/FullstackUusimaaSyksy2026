const express = require("express");
const mongoose = require("mongoose");
const shoppingRoute = require("./routes/shoppingroute");
const bcrypt = require("bcrypt");
const crypto = require("crypto");
const sessionModel = require("./models/session");
const userModel = require("./models/user");

const app = express();

app.use(express.json());

mongoose.connect("mongodb://localhost/fullstackshopping").then(
	() => console.log("Connected to Mongodb"),
	(err) => console.log("Failed to connect to Mongodb. Reason",err)
)

// ´HELPER FUNCTIONS AND CONSTANTS

const ttl_diff = 3600000;

const createToken = () => {
	return crypto.randomBytes(32).toString("hex");
}

//LOGIN api

app.post("/register",function(req,res) {
	if(!req.body) {
		return res.status(400).json({"message":"Bad Request"});
	}
	if(!req.body.username || !req.body.password) {
		return res.status(400).json({"message":"Bad Request"});
	}
	if(req.body.username.length < 4 || req.body.password.length < 8) {
		return res.status(400).json({"message":"Bad Request"});
	}
	bcrypt.hash(req.body.password,14,function(err,hash) {
		if(err) {
			console.log("Failed to encrypt password. Reason",err);
			return res.status(500).json({"message":"Internal Server Error"})
		}
		const user = new userModel({
			username:req.body.username,
			password:hash
		})
		console.log(user);
		user.save().then(function() {
			return res.status(200).json({"message":"Register Success"});
		}).catch(function(err) {
			if(err.code === 11000) {
				return res.status(409).json({"message":"Username already in use"})
			}
			return res.status(500).json({"message":"Internal Server Error"});
		})
	})
})

app.use("/api",shoppingRoute);

app.listen(3000);

console.log("Running in port 3000");