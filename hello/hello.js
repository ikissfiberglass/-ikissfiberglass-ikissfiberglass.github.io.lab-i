import express from "express";

const app = express();
const port = 55644;
app.set("view engine", "ejs");
app.get("/", (req, res) => {
  req;
  res.send("Hello WOrld from Express!");
});

app.get("/hello/:name", (req, res) => {
  req;
  const name = req.params.name;
  res.render("hello", { name });
});
app.listen(port, () => {
  console.log("HELlO WORLD app listening on port 55644");
});

const albumsRouter = require('./crud/routes/albums');
app.use('/albums', albumsRouter);
