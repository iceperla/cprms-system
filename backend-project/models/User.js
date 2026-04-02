
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const UserSchema = new mongoose.Schema({
 username:String,
 password:String
});

UserSchema.pre('save', async function(){
 this.password = await bcrypt.hash(this.password,10);
});

module.exports = mongoose.model('User', UserSchema);
