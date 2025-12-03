/**
 * TODO:
 * Buatlah program untuk membaca teks input.txt dan menuliskannya ulang pada berkas output.txt
 * menggunakan teknik readable stream dan writable stream.
 */

const fs = require("fs");
const path = require("path");

const inputPath = path.join(__dirname, "input.txt");
const outputPath = path.join(__dirname, "output.txt");

const readableStream = fs.createReadStream(inputPath, { encoding: "utf-8", highWaterMark: 15 });
const writableStream = fs.createWriteStream(outputPath);

readableStream.on("data", (chunk) => {
  writableStream.write(`${chunk}\n`);
});

readableStream.on("error", (err) => {
  console.error("Error membaca berkas:", err.message);
});

writableStream.on("error", (err) => {
  console.error("Error menulis berkas:", err.message);
});

readableStream.on("end", () => {
  console.log("Selesai membaca berkas.");
  writableStream.end();
});

writableStream.on("finish", () => {
  console.log("Selesai menulis berkas.");
});
