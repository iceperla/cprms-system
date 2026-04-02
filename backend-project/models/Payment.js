
const mongoose = require('mongoose');
module.exports = mongoose.model('Payment', new mongoose.Schema({
 amountPaid:Number,
 paymentDate:Date,
 car:{type:mongoose.Schema.Types.ObjectId, ref:'Car'}
}));
