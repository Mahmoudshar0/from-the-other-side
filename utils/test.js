// common js
// console.log(__dirname);
// console.log(__filename);

// --------------------------------------
// ES modules using import.meta v20
// import path from "path";
// import url from "url";

// const file = url.fileURLToPath(import.meta.url)
// const dir = path.dirname(file);
// console.log(dir)

// -------------------------------------------
// ES Modules using import.meta v20+
// console.log(import.meta.dirname);
// console.log(import.meta.filename);

// -------------------------------------------------------

const x = {"x":1,"y":2,"z":3}
for (const q of x) {
  console.log(q);
}