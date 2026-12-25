/**
 * Prove the server works over real stdio: spawn it as a child process, connect
 * a real MCP client, list the tools and call one.
 *
 *   npm run demo
 */
import { fileURLToPath } from 'node:url';
import { Client } from '@modelcontextprotocol/client';
import { StdioClientTransport } from '@modelcontextprotocol/client/stdio';

const cwd = fileURLToPath(new URL('..', import.meta.url));

const transport = new StdioClientTransport({
  command: process.execPath,
  args: ['src/index.ts'],
  cwd,
  stderr: 'inherit'
});

const client = new Client({ name: 'driveos-demo', version: '1.0.0' });
await client.connect(transport);

const { tools } = await client.listTools();
console.log(`Connected over stdio. Tools: ${tools.map((tool) => tool.name).join(', ')}\n`);

const availability = await client.callTool({
  name: 'check_availability',
  arguments: { start: '2026-06-14', end: '2026-06-15' }
});
console.log('check_availability { start: 2026-06-14, end: 2026-06-15 }');
console.log(availability.content[0]?.text ?? '');

const summary = await client.callTool({ name: 'fleet_summary', arguments: {} });
const parsed = JSON.parse(summary.content[0]?.text ?? '{}');
console.log('\nfleet_summary (abridged)');
console.log(
  JSON.stringify(
    { totalVehicles: parsed.totalVehicles, byStatus: parsed.byStatus, paidRevenue: parsed.reservations?.paidRevenue },
    null,
    2
  )
);

await client.close();
