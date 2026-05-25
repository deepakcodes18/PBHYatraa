const mongoose  = require("mongoose");

const placeSchema = new mongoose.Schema({
    name:String,
    shortdesc:String,
    desc:String,
    image:String,
    images:[String],
    category:String,

    travelInfo:[String],
    location:String,
});

module.exports = mongoose.model("Place",placeSchema)