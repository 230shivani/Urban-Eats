const express = require("express");
const router = express.Router();
const db = require("../db");
const fs = require("fs");
const path = require("path");
const multer = require("multer");
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    let dest = "uploads/blogs";
    cb(null, dest);
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    cb(null, Date.now() + ext);
  },
});
const upload = multer({ storage });



// getting all blogs
// http://localhost:4000/blogs/allblogs
router.get("/allblogs", async (req, res) => {

  //pagination
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 50;
  const search = req.query.search? `%${req.query.search}%`:"%%";
  const offset = (page - 1)*limit;

  const [count] = await db.promise().query('SELECT COUNT(*) AS total FROM blogs WHERE isactive != 0 AND (title LIKE ? OR author LIKE ? OR category_name LIKE ?)',[search,search,search]);
  const total = count[0].total;
  const totalPages = Math.ceil(total/limit);
  try {
    const [blogs] = await db.promise().query(`SELECT * FROM blogs WHERE isactive != 0 AND (title LIKE ? OR author LIKE ? OR category_name LIKE ?) ORDER BY created_on DESC LIMIT ? OFFSET ?`,[search,search,search,limit,offset]);
    res.status(200).json({
      blogs,
        pagination: {
          currentPage: page,
          totalPages,
          totalBlogs: total,
          blogsPerPage: limit
      }
    });
  } 
  catch (err) {
    console.log(err);
    res.status(400).json(err);
  }
});

// getting all blogs of restaurant
// http://localhost:4000/blogs/allblogs/restaurant_id
router.get("/allblogs/:restaurant_id", async (req, res) => {
  const { restaurant_id } = req.params;

  //pagination
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 50;
  const search = req.query.search? `%${req.query.search}%`:"%%";
  const offset = (page - 1)*limit;

  const [count] = await db.promise().query('SELECT COUNT(*) AS total FROM blogs WHERE isactive=1 AND (title LIKE ? OR author LIKE ? OR category_name LIKE ?) AND restaurant_id=?',[search,search,search,restaurant_id]);
  const total = count[0].total;
  const totalPages = Math.ceil(total/limit);
  try {
    const [blogs] = await db.promise().query(`SELECT * FROM blogs WHERE isactive=1 AND (title LIKE ? OR author LIKE ? OR category_name LIKE ?) AND restaurant_id=? ORDER BY created_on DESC LIMIT ? OFFSET ?`,[search,search,search,restaurant_id,limit,offset]);
    res.status(200).json({
      blogs,
        pagination: {
          currentPage: page,
          totalPages,
          totalBlogs: total,
          blogsPerPage: limit
      }
    });
  } catch (err) {
    console.log(err);
    res.status(400).json(err);
  }
});

//Adding blog
//  http://localhost:4000/blogs/addblog
router.post(
  "/addblog",
  upload.fields([{ name: "blog_img", maxCount: 1 }]),
  async (req, res) => {
    const { title, blogtext, author } = req.body;
    const tags = req.body.tags || null;
    const category_name = req.body.category_name || null;
    const restaurant_id = req.body.restaurant_id || null;
    const blog_img = req.files?.blog_img
      ? (req.files.blog_img[0].path).replace(/\\/g, '/')
      : "uploads/blogs/default.png";
    try {
      await db.promise().query(
        `
            insert into blogs(title,blogtext,author,tags,category_name,blog_img,restaurant_id) values(?,?,?,?,?,?,?)`,
        [title, blogtext, author, tags, category_name, blog_img, restaurant_id]
      );
      res.status(201).json({ message: "Blog created successfully" });
    } catch (err) {
      console.error("create-blog error:", err);
      res.status(500).json({ message: "Server error", error: err.message });
    }
  }
);

//get blog by Id
//  http://localhost:4000/blogs/blog/1222
router.get("/blog/:id", async (req, res) => {
  const { id } = req.params;
  try {
    const [data] = await db
      .promise()
      .query("select * from blogs where blogid = ?", [id]);
    if (data.length === 0) {
      return res.status(404).json({ message: "Restaurant not found" });
    }
    const blog = data[0];
    let blogImg = blog.blog_img
      ? blog.blog_img
      : "uploads/logo/defaultlogo.png";
    if (!fs.existsSync(blogImg)) {
      blogImg = "uploads/logo/defaultlogo.png";
    }
    blog.blog_img = blogImg;
    res.status(200).json(blog);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server error" });
  }
});

//update Blog based on ID
// http://localhost:4000/blogs/blog/ID5555
router.put(
  "/blog/:id",
  upload.fields([{ name: "blog_img", maxCount: 1 }]),
  async (req, res) => {
    const { id } = req.params;
    const { title, blogtext, author } = req.body;
    const tags = req.body.tags || null;
    const category_name = req.body.category_name || null;
    const restaurant_id = req.body.restaurant_id || null;
    // const blog_img = 'uploads/blogs/default.png';
    try {
      const [existing] = await db
        .promise()
        .query("SELECT * FROM blogs WHERE blogid = ?", [id]);

      if (existing.length === 0) {
        return res.status(404).json({ message: "Blog not found" });
      }
      let newBlogImg = existing[0].blog_img;
      if (req.files?.blog_img) {
        console.log(req.files?.blog_img);
        newBlogImg = req.files.blog_img[0].path.replace(/\\/g, '/');
      }

      await db.promise().query(
        `UPDATE blogs SET 
            title = ?, blogtext = ?, author = ?,  tags = ?, category_name = ?, restaurant_id = ?, blog_img = ? WHERE blogid = ?`,
        [title, blogtext, author, tags, category_name, restaurant_id,newBlogImg, id]
      );
      res.status(200).json({ message: "Blog updated successfully" });
    } catch (err) {
      console.error("update-blog error:", err);
      res.status(500).json({ message: "Server error", error: err.message });
    }
  }
);

// delete blog based on ID
// http://localhost:4000/blogs/blog/4
router.delete("/blog/:id", async (req, res) => {
  const { id } = req.params;
  try {
    const response = await db
      .promise()
      .query(`UPDATE blogs SET isactive = 0 WHERE blogid = ${id}`);
    if (response[0].affectedRows === 0) {
      return res.status(400).json({ message: "Id Not found for deletion" });
    }
    res.status(200).json({ message: "Blog deleted" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// get active restaurents
//http://localhost:4000/blogs/active-blogs
router.get("/active-blogs", async (req, res) => {
  //pagination
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 50;
  const offset = (page - 1)*limit;

  const [count] = await db.promise().query('SELECT COUNT(*) AS total FROM blogs WHERE isactive = 1');
  const total = count[0].total;
  const totalPages = Math.ceil(total/limit);
  try {
    const [blogs] = await db.promise().query(`SELECT * FROM blogs WHERE isactive=1 ORDER BY created_on DESC LIMIT ? OFFSET ?`,[limit,offset]);
    res.status(200).json({
      blogs,
        pagination: {
          currentPage: page,
          totalPages,
          totalBlogs: total,
          blogsPerPage: limit
      }
    });
  } 
  catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

//Activate Blog
// http://localhost:4000/blogs/activate/ID
router.put("/activate/:id", async (req, res) => {
  const { id } = req.params;
  if (!id) {
    return res.status(400).json({ Message: "requested blog_id is not found" });
  }
  try {
    const response = await db
      .promise()
      .query(`UPDATE blogs SET isactive = 1 WHERE blogid = ${id}`);
    if (response[0].affectedRows === 0) {
      return res
        .status(404)
        .json({ Message: "Blog not found or already activated" });
    }
    res.status(201).json({ Message: "Blog is activated" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

//deactivate blog
// http://localhost:4000/blogs/deactivate/1
router.put("/deactivate/:id", async (req, res) => {
  const { id } = req.params;
  if (!id) {
    return res.status(400).json({ Message: "requested blog_id is not found" });
  }
  try {
    const response = await db
      .promise()
      .query(`UPDATE blogs SET isactive = 2 WHERE blogid = ${id}`);
    if (response[0].affectedRows === 0) {
      return res
        .status(404)
        .json({ Message: "Blog not found or already deactivated" });
    }
    res.status(201).json({ Message: "Blog is deactivated" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
