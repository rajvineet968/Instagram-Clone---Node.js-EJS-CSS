const express =require("express");
const app=express();
const port=5050;

//important
const multer  = require('multer')
const upload = multer({ dest: 'public/uploads/'})
const { v4: uuidv4 } = require('uuid');
const methodOverride = require('method-override');
const path = require("path");
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views")); //ejs
app.use(express.static(path.join(__dirname, "public"))); //css,html files
app.use(express.urlencoded({ encoded: true })); //middlewares
app.use(express.json());
app.use(methodOverride('_method'));//methodoverride 
//till here

let posts=[{
    id:uuidv4(),
    username:"YOUR NAME",
    caption:"My first post",
    image:"/uploads/1.jpg"
},{
    id:uuidv4(),
    username:"YOUR NAME",
    caption:"My second post",
    image:"/uploads/2.jpeg"
}
];

//INDEX ROUTE
app.get("/home",(req,res)=>{
    res.render("index.ejs",{posts});
})

//CREATE ROUTE
app.get("/home/new",(req,res)=>{
    res.render("new.ejs");
});
app.post("/home", upload.single("image"), (req, res) => {
    const id = uuidv4();
    const { username, caption } = req.body;
    const image = "/uploads/" + req.file.filename;
    posts.push({ id, username, caption, image });
    res.redirect("http://localhost:5050/home");
});

//SHOW ROUTE
app.get("/home/:id",(req,res)=>{
    let {id}=req.params;
    let post=posts.find((posts)=>id===posts.id);
    res.render("view.ejs",{post});
})

//UPDATE CAPTION
app.patch("/home/:id",(req,res)=>{
    let {id}=req.params;
    let nc=req.body.caption;
    let post=posts.find((p)=>id===p.id);
    post.caption=nc;
    res.redirect("http://localhost:5050/home");
    
})
app.get("/home/:id/edit",(req,res)=>{
    let {id}=req.params;
    let post=posts.find((p)=>id===p.id);
    res.render("edit.ejs",{post});
})

//DESTROY CAPTION
app.delete("/home/:id",(req,res)=>{
    let {id}=req.params;
    posts=posts.filter((posts)=>id!==posts.id);//array find function
    res.redirect("http://localhost:5050/home");
})







app.listen(port,()=>{
    console.log(`Listening on ${port}`);
})









// const multer  = require('multer')
// const upload = multer({ dest: 'public/uploads/'})
// app.post("/home", upload.single("image"), (req, res) => {
//     const id = uuidv4();
//     const { username, caption } = req.body;
//     const image = "/uploads/" + req.file.filename;
//     posts.push({ id, username, caption, image });
//     res.redirect("http://localhost:5050/home");
// });

