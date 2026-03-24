import read from "./reader.js";
import json from "./parser.js";
import GameSaving from "./GameSaving.js";

export default class GameSavingLoader {
  static async load() {
    const data = await read();
    const jsonData = await json(data);
    const object = JSON.parse(jsonData);
    return new GameSaving(object);
  } 
};



