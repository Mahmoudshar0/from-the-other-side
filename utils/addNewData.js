import { getData } from "./getData.js"
import fs from "fs/promises";
import path from "path";

export async function addNewData(data) {
  try {
    const currentData = await getData();
    const newData = [...currentData, data];
    const dataPath = path.join("data", "data.json")
    await fs.writeFile(dataPath, JSON.stringify(newData, null, 2), "utf8");
  } catch (err) {
    throw new Error(err) 
  }
}