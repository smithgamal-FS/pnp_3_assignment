// ----------------- USER MODEL ---------------->
// define credentials and properties 
// I want To combine the credentials into one user model, but i'm not sure if I should

const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({

    username:{
        type: String,
        required: [true, "Username is required"]
    }

},
{timestamps:true}

);

module.exports = mongoose.model("User", userSchema)