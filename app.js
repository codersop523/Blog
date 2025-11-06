// app.js
const express = require('express');
const bodyParser = require('body-parser');
const app = express();
const port = 3000;

app.set('view engine', 'ejs');
app.use(express.static("public"));
app.use(bodyParser.urlencoded({ extended: true }));

let posts = []; // Will hold all posts in-memory

// Home page
app.get('/', (req, res) => {
  res.render('home', { posts: posts });
});

// Show the form
app.get('/compose', (req, res) => {
  res.render('new'); // Renders new.ejs
});


// Handle post creation
app.post('/compose', (req, res) => {
  const newPost = {
    id: Date.now().toString(),
    title: req.body.title,
    body: req.body.body
  };
  posts.push(newPost);
  res.redirect('/');
});

// Edit and delete routes (mocked for now)
app.get('/edit/:id', (req, res) => {
  const postId = req.params.id;
  const post = posts.find(p => p.id === postId);

  if (!post) return res.status(404).send("Post not found");

  res.render('edit', { post });
});

app.get('/delete/:id', (req, res) => {
  posts = posts.filter(post => post.id !== req.params.id);
  res.redirect('/');
});

app.post('/edit/:id', (req, res) => {
  const postId = req.params.id;
  const post = posts.find(p => p.id === postId);

  if (!post) return res.status(404).send("Post not found");

  post.title = req.body.title;
  post.body = req.body.body;

  res.redirect('/');
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
