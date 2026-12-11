const express = require("express");
const router = express.Router();
const IsLoggedin = require('../middlewares/IsLoggedin');
const productmodel = require('../models/productmodel')
const usermodel = require("../models/usermodels");

router.get('/', function (req, res) {
  let error = req.flash('error');
  res.render('index', { error }); 
});

router.get("/shop" , IsLoggedin , async function(req , res){
    let products = await productmodel.find()
    let success = req.flash("success")
    res.render("shop" , { products , success} );
})


router.get("/cart", IsLoggedin, async function (req, res) {
  let user = await usermodel
    .findOne({ email: req.user.email })
    .populate("cart");

  console.log("CART LENGTH:", user?.cart?.length, user?.cart);
  res.render("cart", { user });
});

router.get("/addtocart/:id" , IsLoggedin , async function(req , res){
    let user = await usermodel.findOne({email: req.user.email})

    user.cart.push(req.params.id);
    await user.save();

    req.flash("success" , "addtocard")
    res.redirect('/shop');
})


module.exports = router;