import GameSavingLoader from "../GameSavingLoader.js";
import read from "../reader.js";

jest.mock("../reader.js");

test("throws an error", async () => {
  read.mockRejectedValue(new Error("read error"));
  await expect(GameSavingLoader.load()).rejects.toThrow("read error");
});
