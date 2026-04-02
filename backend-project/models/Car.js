
const mongoose = require('mongoose');
module.exports = mongoose.model('Car', new mongoose.Schema({
 plateNumber:String,
 type:String,
 model:String,
 manufacturingYear:Number,
 driverPhone:String,
 mechanicName:String
}));
