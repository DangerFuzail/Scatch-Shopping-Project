const usermodel = require("../models/usermodels");
const bcrypt = require("bcrypt");
const { generateToken } = require("../utils/generateTokens");

module.exports.registeruser = async function (req, res) {
  try {
    console.log("REQUEST PAUNCH GAYI!", req.body);
    let { email, password, fullname } = req.body;

    let user = await usermodel.findOne({ email: email });
    if (user) {
      return res.status(401).send("You already have an account, please login.");
    }

    const salt = await bcrypt.genSalt(10);
    const hash = await bcrypt.hash(password, salt);

    let createduser = await usermodel.create({
      email,
      password: hash,
      fullname,
    });

    let token = generateToken(createduser);
    res.cookie("token", token);
    return res.redirect("/")
  } catch (err) {
    console.log("REGISTER ERROR:", err.message);
    return res.status(500).send(err.message);
  }
};

module.exports.loginuser = async function (req, res) {
  try {
    let { email, password } = req.body;

    let user = await usermodel.findOne({ email: email });
    if (!user) {
      return res.status(401).send("Email or password incorrect");
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).send("Email or password incorrect");
    }

    let token = generateToken(user);
    res.cookie("token", token);
    return res.redirect("/shop");
  } catch (err) {
    return res.status(500).send(err.message);
  }
};
