import express, { json } from "express";
import "dotenv/config";
import cors from "cors";
import Encoder from "./utils/passwordEncrypt.js";
import User from "./models/user.js";
import Post from "./models/post.js";
import mongoose, { set } from "mongoose";
import Token from "./utils/Token.js";
import cookieParser from "cookie-parser";
import verifyToken from "./utils/verifyToken.js";

const app = express();
app.use(express.json());
app.use(cookieParser());
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

mongoose
  .connect(process.env.MONGO_URL)
  .then(() => {
    console.log("MongoDB Connected...");
  })
  .catch((err) => {
    console.error("MongoDB connection error:", err);
  });

app.post("/signup", async (req, res) => {
  try {
    let { username, userpassword } = req.body;
    username = username.toLowerCase().trim();

    if (!username || !userpassword)
      return res.status(400).json({ msg: "username and password required" });

    const matchusername = await User.findOne({ username });

    if (matchusername) {
      return res.status(400).json({ msg: "Username already exists" });
    }

    const hash = await Encoder.encode(userpassword);

    const user = await User.create({ username, userpassword: hash });
    res.json({ msg: "success", result: user });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server Error" });
  }
});

app.post("/signin", async (req, res) => {
  try {
    let { username, userpassword } = req.body;
    username = username.toLowerCase().trim();
    console.log(req.body);

    if (!username || !userpassword)
      return res.status(400).json({ msg: "username and password required" });

    const user = await User.findOne({ username });

    if (!user)
      return res.status(400).json({ msg: "Invalid username or password" });

    const isMatch = await Encoder.compare(userpassword, user.userpassword);
    if (!isMatch)
      return res.status(400).json({ msg: "Invalid username or password" });

    const token = Token.make({ id: user._id.toString() });

    res.cookie("token", token, {
      httpOnly: true,
      secure: false,
      sameSite: "lax",
    });

    user.__v = undefined;
    user.userpassword = undefined;

    console.log("User signed in:", user);
    return res.json({ msg: "successful", type: "signin", result: user });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server Error" });
  }
});

app.get("/profile", verifyToken, async (req, res) => {
  try {
    console.log(req.user);
    const userData = await User.findById(req.user.id).select("-userpassword");
    res.json({ msg: "success", result: userData });
  } catch (error) {
    res.status(500).json({ msg: "Server Error" });
  }
});

app.post("/upload", verifyToken, async (req, res) => {
  try {
    let { title, image, content } = req.body;

    title = title.toLowerCase().trim();
    image = image.toLowerCase().trim();
    content = content.trim();

    if (!title || !image || !content) {
      return res.status(400).json({ msg: "All fields are required" });
    }

    const newPost = new Post({
      title,
      image,
      content,
      author: req.user.id,
    });

    await newPost.save();

    res.json({ msg: "Post created successfully", result: newPost });
  } catch (error) {
    console.error("Error uploading post:", error);
    res.status(500).json({ msg: "Server Error" });
  }
});

app.get("/posts", async (req, res) => {
  try {
    const posts = await Post.find()
      .populate("author", "username")
      .sort({ createdAt: -1 });
    res.json({ msg: "success", result: posts });
  } catch (error) {
    console.error("Error fetching posts:", error);
    res.status(500).json({ msg: "Server Error" });
  }
});

app.get("/posts/:postId", async (req, res) => {
  try {
    const id = req.params.postId;
    const post = await Post.findById(id).populate("author", "username");
    if (!post) {
      return res.status(404).json({ msg: "Post not found" });
    }
    console.log(post);

    res.json({ msg: "success", result: post });
  } catch (error) {
    console.error("Error fetching post:", error);
    res.status(500).json({ msg: "Server Error" });
  }
});

app.post("/logout", (req, res) => {
  res.clearCookie("token", {
    httpOnly: true,
    secure: false,
    sameSite: "lax",
  });
  res.json({ msg: "Logged out successfully" });
});

app.get("/post-edit/:postId", verifyToken, async (req, res) => {
  try {
    const id = req.params.postId;
    const post = await Post.findById(id);
    if (!post) {
      return res.status(404).json({ msg: "Post not found" });
    }
    if (post.author.toString() !== req.user.id) {
      return res.status(403).json({ msg: "Unauthorized" });
    }
    res.json({ msg: "success", result: post });
  } catch (error) {
    console.error("Error fetching post for edit:", error);
    res.status(500).json({ msg: "Server Error" });
  }
});

app.patch("/post-edit/:postId", verifyToken, async (req, res) => {
  try {
    const id = req.params.postId;
    const { title, image, content } = req.body;
    const post = await Post.findById(id);
    if (!post) {
      return res.status(404).json({ msg: "Post not found" });
    }
    if (post.author.toString() !== req.user.id) {
      return res.status(403).json({ msg: "Unauthorized" });
    }
    post.title = title || post.title;
    post.image = image || post.image;
    post.content = content || post.content;

    await post.save();
    res.json({ msg: "Post updated successfully", result: post });
  } catch (error) {
    console.error("Error updating post:", error);
    res.status(500).json({ msg: "Server Error" });
  }
});

app.delete("/post-delete/:postId", verifyToken, async (req, res) => {
  try {
    const id = req.params.postId;
    const post = await Post.findById(id);

    if (!post) {
      return res.status(404).json({ msg: "Post not found" });
    }

    if (post.author.toString() !== req.user.id) {
      return res.status(403).json({ msg: "Unauthorized" });
    }

    await Post.findByIdAndDelete(id);

    res.json({ msg: "Post deleted successfully" });
  } catch (error) {
    console.error("Error deleting post:", error);
    res.status(500).json({ msg: "Server Error" });
  }
});


app.listen(8080, () => {
  console.log("Server started on http://localhost:8080");
});

// 1zJaLQlmv0lllx20
// 1zJaLQlmv0lllx20
// 1zJaLQlmv0lllx20
// 1zJaLQlmv0lllx20
// 1zJaLQlmv0lllx20
// 1zJaLQlmv0lllx20
// 1zJaLQlmv0lllx20
// 1zJaLQlmv0lllx20

// dioxidecarbondioxide_db_user
// dioxidecarbondioxide_db_user
// dioxidecarbondioxide_db_user
// dioxidecarbondioxide_db_user
// dioxidecarbondioxide_db_user
// dioxidecarbondioxide_db_user

//MONGO_URL=mongodb://localhost:27017/blogapp

/*
mongodb+srv://dioxidecarbondioxide_db_user:1zJaLQlmv0lllx20@cluster0.o20ygcd.mongodb.net/?appName=Cluster0
*/

//MONGO_URL="mongodb+srv://dioxidecarbondioxide_db_user:1zJaLQlmv0lllx20@cluster0.o20ygcd.mongodb.net/"
