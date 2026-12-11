const express = require('express');
const router = express.Router();
const ownermodel = require("../models/ownermodel");

router.get("/" , function(req , res){
    res.render("admin")
})

if(process.env.NODE_ENV === "development"){
    router.post("/create" , function(req , res){
        console.log('hi');
    })
}

module.exports = router;