
const mongoose = require('mongoose');
module.exports = mongoose.model('ServiceRecord', new mongoose.Schema({
 serviceDate:Date,
 car:{type:mongoose.Schema.Types.ObjectId, ref:'Car'},
 service:{type:mongoose.Schema.Types.ObjectId, ref:'Service'}
}));
