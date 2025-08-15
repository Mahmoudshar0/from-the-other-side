import { getData } from "../utils/getData.js";
import { sendResponse } from "../utils/sendResponse.js";
import { parseBody } from "../utils/parseBody.js";
import { addNewData } from "../utils/addNewData.js"
import { eventSighting } from "../events/sightingEvents.js";



export async function getHandler(res) {
  const data = await getData();
  const stringData = JSON.stringify(data);
  sendResponse(res, 200, "application/json", stringData)
}

export async function postHandler(req, res) {
  const rowBody = await parseBody(req);
  eventSighting.emit("sighting-add", rowBody)
  try {
    await addNewData(rowBody);
    sendResponse(res, 201, "application/json", JSON.stringify({ msg: "success", data: rowBody }));
  } catch (err) {
    sendResponse(res, 400, "application/json", JSON.stringify({ msg: "error", data: err.message }));
  }
}