const express = require('express');
const app = express();
const path = require('path');
const usermodel = require('./models/usermodels');
const db = require("./config/mongoose-connection")
const bcrypt = require('bcrypt');
const jsonwebtoken = require("jsonwebtoken")
const { log } = require('console');
const { Hash } = require('crypto');
const multer = require('multer');


app.set('view engine', 'ejs'); 
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const crypto = require('crypto')

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, './public/Images')
  },
  filename: function (req, file, cb) {
    crypto.randomBytes(16, function (err, bytes) {
      const fn = bytes.toString("hex") + path.extname(file.originalname)
      cb(null, fn)
    })
  }
})

const upload = multer({ storage: storage })


// app.get('/', function (req, res , Next) {
//     // res.render("index");
//     res.render("home");
//     if(Next){
//         console.log("Home Page Working");
//     }
// })

// app.post("/create", async (req, res , Next) => {
//     let { name, username, email , password } = req.body;

//     bcrypt.genSalt(10, (err, salt) => {
//         bcrypt.hash(password, salt, async (err, hash) => {
//             console.log(hash)
//             let createduser = await usermodel.create({
//                 name,
//                 username,
//                 password: hash,
//                 email
//             });
//              res.send(createduser);
//         })
//     })
//     // let token = jsonwebtoken.sign({email} , "a" )
//     // res.cookie("token" , token);
   
// });


// app.get("/read", async (req, res) => {
//     let readeduser = await usermodel.find();
//     res.render("read" , {users: readeduser});
// })

// app.get("/update/:id", async (req, res) => {
//     let user = await usermodel.findOne({ _id: req.params.id });
//     res.render("update" , {user});
// })

// app.post("/update/:id", async (req, res) => {
//     let {name, username, email} = req.body;

//     let updateduser = await usermodel.findOneAndUpdate({_id: req.params.id} ,
//          {name, username, email},  { returnDocument: 'after' })
//     res.redirect("/read");
// })

// app.get("/delete/:id", async (req, res) => {
//        let deleted = await usermodel.findOneAndDelete({_id: req.params.id }) ;
//        res.redirect("/read");
// })

// app.get("/register" , function(req , res){
//     res.render("register");
// })

// app.get("/login" , (req , res) => {
//     res.render("login")
// })

// app.post("/login", async function(req, res) {
//     let user = await usermodel.findOne({ email: req.body.email });
//     if (!user) return res.send("Something went wrong");

//     bcrypt.compare(req.body.password, user.password, function(err, result) {
//         if (result) {
//             res.send("Login successful");
//         } else {
//             res.send("Something went wrong");
//         }
//     });
// });


// app.get("/multer" , (req , res) => {
//     res.render("multer")
// })


// app.post("/upload" , upload.single("image") , (req , res) => {
//     console.log(req.file); 
// })


const server = require('http').createServer();
const io = require('socket.io')(server, {
  cors: {
    origin: "http://localhost:5173", // Replace with your client URL, or "*" for testing
    methods: ["GET", "POST"]
  }
});

io.on('connection', client => {
  console.log('Client connected:', client.id);
  client.on('event', data => { /* … */ });
  client.on('disconnect', () => { /* … */ });
});

server.listen(3000);


// app.get("/:a", function(req ,res){
//     res.render("error");
//     console.log("Error 440");
// })

// app.get("/:a/:b", function(req ,res){
//     res.render("error");
//     console.log("Error 440");
// })

// app.listen(3000, function (err) {
//     if (err) {
//         console.log("Error");
//     }
// })