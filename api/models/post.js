import mongoose from "mongoose";

const { Schema } = mongoose;

const PostSchema = new Schema({
  title: { type: String, required: true },
  image: { type: String, required: true },
  author: { type: Schema.Types.ObjectId, ref: "user", required: true },
  content: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
});

const Post = mongoose.model("post", PostSchema);

export default Post;