import mongoose from "mongoose";
// creating a user Schema and model
const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, "please provide a name"],
    },
    username: {
        type: String,
        required: false, // Not required for registration
        unique: true
        // No default value, will be blank unless set
    },
    email: {
        type: String,
        required: [true, "please provide an email"],
        unique:true
    },
    password: {
        type: String,
        required: [true, "please provide an password"],
    },
    isVerified: {
        type: Boolean,
        default: false
    },
    isAdmin: {
        type: Boolean,
        default: false
    },
    verifyCode: {
        type: String,
        default: null
    },
    gitLinked: {
        type: Boolean,
        default: false
    },
    forgotPasswordToken: String,
    forgotPasswordExpiry: Date,
    verifyToken: String,
    verifyTokenExpiry: Date
});
if (mongoose.connection && mongoose.connection.models && mongoose.connection.models.User) {
    delete mongoose.connection.models.users;
  }
  
const User =mongoose.models.users || mongoose.model('users', userSchema);

export default User;