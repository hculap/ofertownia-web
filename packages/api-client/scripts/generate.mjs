// Generuje typy TypeScript z kopii kontraktów w contracts/consumed/.
// Uruchomienie: pnpm --filter @ofertownia/api-client generate
import { writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import openapiTS, { astToString } from "openapi-typescript";

const packageRoot = fileURLToPath(new URL("..", import.meta.url));
const contractsDir = path.resolve(packageRoot, "../../contracts/consumed");
const outputDir = path.join(packageRoot, "src/generated");

const contracts = [
  { source: "offers/openapi.yaml", target: "offers.ts" },
  { source: "applications/openapi.yaml", target: "applications.ts" },
  { source: "applications/statistics.yaml", target: "statistics.ts" },
  { source: "candidates/openapi.yaml", target: "candidates.ts" },
];

for (const { source, target } of contracts) {
  const ast = await openapiTS(pathToFileURL(path.join(contractsDir, source)));
  const header = `// Źródło: contracts/consumed/${source}. Zmiany przez \`pnpm --filter @ofertownia/api-client generate\`.\n`;
  await writeFile(path.join(outputDir, target), header + astToString(ast));
  console.log(`${source} -> src/generated/${target}`);
}
