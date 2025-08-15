import { createAlert } from "../utils/createAlert.js";
import { EventEmitter } from "events"

export const eventSighting = new EventEmitter()

eventSighting.on("sighting-add", createAlert);
