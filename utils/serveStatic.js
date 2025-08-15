import path from "path";
import fs from "fs/promises"
import { sendResponse } from "./sendResponse.js";
import { getContentType } from "./getContentType.js";

export async function serve(req, res, dir) {
    if (req.url.includes(".well-known") || req.url.includes("favicon.ico")) {
      sendResponse(res, 404, "text/plain", "");
      return;
    }
  const publicDir = path.join(dir, "public");
  const file = path.join(publicDir, req.url== "/" ? "index.html" : req.url);
  const type = getContentType(path.extname(file))

  try {
    const content = await fs.readFile(file);
    sendResponse(res, 200, type, content);
  } catch (err) {
    if (err.code === "ENOENT") {
      const content = await fs.readFile(path.join(publicDir, "404.html"));
      sendResponse(res, 404, "text/html", content)
    }
    else
      sendResponse(res, 500, 'text/html', "<html><h1>Server Error: ${err.code}</h1></html>")

    console.log(err)
  }
} 