import path from "path";
import fs from "node:fs";

export function getData() {
  try {
    const filePath = path.join("data", "data.json");
    const data = fs.readFileSync(filePath, "utf8");
    const parsedData = JSON.parse(data)
    // console.log(parsedData)
    // console.log(typeof parsedData)
    // console.log(typeof [])
    return parsedData;
  }
  catch (err) {
    return []
  }
}