import mongoose from "mongoose";

const { Schema } = mongoose;

const UserSchema = new Schema({
  username: { type: String, required: true, unique: true, min : 3 },
  userpassword : { type: String, required: true, min : 6 }
});

const User = mongoose.model("user", UserSchema);

export default User;


