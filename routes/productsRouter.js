const express = require('express');
const router = express.Router();
const upload = require('../config/multer-config');
const productmodel = require("../models/productmodel")

router.get('/' , function(req , res){

})

router.post("/create", upload.single("image"), async function (req, res) {
    
    let {name , image ,  price , discount , bgcolor , panelcolor , textColor} = req.body
 
    let product = await productmodel.create({
        name,
        image: req.file.buffer,
        price,  
        discount,
        bgcolor,
        panelcolor,
        textColor,
    })
    res.send(product);
    res.redirect("/Shop");
})

module.exports = router;