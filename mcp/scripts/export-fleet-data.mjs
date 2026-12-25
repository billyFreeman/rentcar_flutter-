/**
 * Regenerate data/fleet.json from the app's demo data in ../src/data/mockData.ts.
 *
 * Run from anywhere: `npm run export-data` (inside mcp/).
 * The app module imports lucide-react for its icon constants, so run
 * `npm install` in the repository root first.
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const appDataPath = join(here, '..', '..', 'src', 'data', 'mockData.ts');
const outputPath = join(here, '..', 'data', 'fleet.json');

let appData;
try {
  appData = await import(pathToFileURL(appDataPath).href);
} catch (error) {
  console.error(`Could not import ${appDataPath}`);
  console.error(String(error));
  console.error('Run `npm install` in the repository root first: that module imports lucide-react.');
  process.exit(1);
}

const dataset = {
  source: 'src/data/mockData.ts',
  vehicles: appData.INITIAL_VEHICLES,
  customers: appData.INITIAL_CUSTOMERS,
  reservations: appData.INITIAL_RESERVATIONS,
  expenses: appData.INITIAL_EXPENSES,
  maintenance: appData.PREDICTIVE_MAINTENANCE,
  fraudAlerts: appData.FRAUD_ALERTS
};

const missing = Object.entries(dataset).filter(([, value]) => !Array.isArray(value) && typeof value !== 'string');
if (missing.length > 0) {
  console.error(`Unexpected shape from ${appDataPath}: ${missing.map(([key]) => key).join(', ')}`);
  process.exit(1);
}

mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, `${JSON.stringify(dataset, null, 2)}\n`);

console.log(`Wrote ${outputPath}`);
for (const [key, value] of Object.entries(dataset)) {
  if (Array.isArray(value)) console.log(`  ${key}: ${value.length}`);
}
