import chalk from "chalk";

import express from "express";

const server = express();

const PORT = 3000;

import { router, posts } from "./immagini_e_post/posts.js";

server.use(express.json());

server.get("/", (req, res) => {
	res.send(`<h1>Server</h1>`);
});

server.get("/bacheca", (req, res) => {
	res.json({ posts });
});

server.use("/posts", router);

server.use(express.static("public"));

server.listen(PORT, () => {
	console.log(chalk.blue.bold.italic(`listening on localhost:${PORT}`));
});
