import { createRequire } from "module";
const require = createRequire(import.meta.url);
const fs = require("node:fs/promises");
const path = require("path");
import { fileURLToPath } from "url";
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const sourceFileName = "wrongFilename.txt";
const destinationFileName = "properFilename.md";
const sourceFilePath = path.join(__dirname, "files", sourceFileName);
const destinationFilePath = path.join(__dirname, "files", destinationFileName);

const rename = async () => {
  try {
    await fs.access(sourceFilePath, fs.constants.F_OK);
    await fs.rename(sourceFilePath, destinationFilePath);

    console.log(
      `File renamed successfully: ${sourceFileName} -> ${destinationFileName}`
    );
  } catch (error) {
    if (error.code === "ENOENT") {
      throw new Error("FS operation failed: Source file does not exist");
    } else if (error.code === "EEXIST") {
      throw new Error("FS operation failed: Destination file already exists");
    } else {
      throw error;
    }
  }
};

await rename();
