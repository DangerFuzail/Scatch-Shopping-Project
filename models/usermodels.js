const mongoose = require("mongoose");


const usersSchema = mongoose.Schema({
    fullname: String,
    email: String,
    password: String,
    cart: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "product",
    }], 
    isadmin: Boolean,
    orders: {
        type: Array,
        default: [],
    },
    contact: Number,
    Picture: String,
})

module.exports = mongoose.model("users", usersSchema);