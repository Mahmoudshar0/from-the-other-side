import { createServer } from "http";
import path from "path"
import fs from "fs";
import { serve } from "./utils/serveStatic.js"
import { getData } from "./utils/getData.js"
import { getHandler, postHandler } from "./handlers/routeHandlers.js"
import { Readable } from "stream";
console.log("<------------------------------------------------------>")

const __dirname = import.meta.dirname;

const server = createServer(async (req, res) => {
  // console.log("request",req.url);
  // console.log("-----------------------------------")
  
  if (req.url.startsWith("/api")) {

    if (req.method === "GET"){
      return await getHandler(res);
    }

    if (req.method === "POST") {
      postHandler(req, res);
    }
  }

  else if(!req.url.startsWith("/api")){
    return await serve(req, res, __dirname)
  }
})

server.listen(3000, () => {
  console.log("Server is running on http://localhost:3000");
})