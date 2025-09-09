const express = require("express");
const router = express.Router();

// Import controller
 const {dummyLink} = require("../controllers/likeController");
const {createComment} = require("../controllers/commentController");
const {createPost,getAllposts} = require("../controllers/postController")


//Mapping Create
router.get("/dummyroute",dummyLink);
router.post("/comments/create",createComment);
router.post("/posts/create",createPost);
router.get("/posts",getAllposts);

//export 
module.exports = router;