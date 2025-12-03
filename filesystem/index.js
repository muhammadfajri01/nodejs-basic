const fs = require("fs");
const path = require("path");

const filePath = path.join(__dirname, "notes.txt");

const notes = fs.existsSync(filePath) ? fs.readFileSync(filePath, "utf-8") : "File not found";

console.log(notes);
