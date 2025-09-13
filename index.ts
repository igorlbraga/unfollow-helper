import { loadBuffer } from "cheerio";
import express from "express";
import { readFile } from "fs/promises";

const app = express();

app.set("view engine", "ejs");

app.get("/", async (req, res) => {
  const html = await readFile("following.html");

  const $ = loadBuffer(html);

  const userList: string[] = [];

  $(".flex-col > span:first-child").each((index, element) => {
    const fullUsername = $(element).text();

    const username = fullUsername.replace("@", "");

    userList.push(username);
  });

  res.render("following-helper", {
    users: userList,
  });
});

app.listen(3000, () => console.log("Server running on port 3000"));
