import { Worker } from "node:worker_threads";
import path from "node:path";
import { fileURLToPath } from "node:url";
import os from "node:os";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const filePath = path.join(__dirname, "worker.js");

const numWorkers = os.cpus().length;

const performCalculations = async () => {
  const workers = Array.from({ length: numWorkers }, (_, i) => {
    const workerData = 10 + i;

    return new Promise((resolve) => {
      const worker = new Worker(filePath, { workerData });

      worker.on("message", (data) => {
        resolve({ status: "resolved", data });
      });

      worker.on("error", () => {
        resolve({ status: "error", data: null });
      });
    });
  });

  const results = await Promise.all(workers);

  console.log(results);
};

await performCalculations();
