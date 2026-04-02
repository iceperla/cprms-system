
const mongoose = require('mongoose');
module.exports = mongoose.model('Service', new mongoose.Schema({
 serviceCode:String,
 serviceName:String,
 servicePrice:Number
}));
