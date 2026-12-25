# DriveOS fleet MCP server

An [MCP](https://modelcontextprotocol.io) server that puts the DriveOS AI fleet data in front of any AI agent as tools it can call. It reads the same demo dataset as the dashboard in the parent folder (`../src/data/mockData.ts`) and exposes it read-only: vehicles, reservations, availability and fleet totals.

Built on **v2 of the official TypeScript SDK** (`@modelcontextprotocol/server` with `zod`), served over **stdio**, and tested with a real MCP `Client` connected in-process.

```
mcp/
  data/fleet.json          snapshot of the app's demo data (generated, see below)
  src/data.ts              types + dataset loader
  src/fleet.ts             the queries: filtering, availability, totals
  src/server.ts            tool registration (the MCP surface)
  src/index.ts             stdio entry point
  test/fleet.test.ts       end-to-end tests: real client, real server
  scripts/export-fleet-data.mjs   regenerates data/fleet.json from the app
  scripts/demo-call.mjs    spawns the server over stdio and calls a tool
```

## Requirements

Node.js 22.18 or newer. The server runs TypeScript directly on Node's built-in type stripping, so there is no compile step.

## Install

```bash
cd mcp
npm install
```

## Test

```bash
npm test
```

That runs `node --test test/*.test.ts`: a real `Client` from `@modelcontextprotocol/client` connects to the real server through `InMemoryTransport.createLinkedPair()`. No mocks, no ports, no stubbed handlers. The suite covers the tool list, each tool's output shape, filters, and the error paths (unknown vehicle id, backwards date range, non-date input, unsupported enum value).

## Run

```bash
npm start
```

That is `node src/index.ts`: the server speaks MCP over stdin/stdout and waits for a client. To watch a full round trip without wiring a client yourself:

```bash
npm run demo
```

`npm run typecheck` runs `tsc --noEmit` (needs the dev dependencies).

## Wire it into a client

Any MCP client that supports stdio works. Point it at the entry file with an absolute path:

```json
{
  "mcpServers": {
    "driveos-fleet": {
      "command": "node",
      "args": ["/absolute/path/to/rentcar_flutter-/mcp/src/index.ts"]
    }
  }
}
```

Claude Desktop keeps that in `claude_desktop_config.json` (`~/Library/Application Support/Claude/` on macOS, `%APPDATA%\Claude\` on Windows). For Claude Code:

```bash
claude mcp add driveos-fleet -- node /absolute/path/to/rentcar_flutter-/mcp/src/index.ts
```

To sanity-check the server from a terminal without a client, speak the protocol by hand:

```bash
printf '%s\n' \
  '{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2026-07-28","capabilities":{},"clientInfo":{"name":"curl","version":"1.0.0"}}}' \
  '{"jsonrpc":"2.0","method":"notifications/initialized"}' \
  '{"jsonrpc":"2.0","id":2,"method":"tools/list"}' \
  | node src/index.ts
```

## Tools

| Tool | Input | Returns |
| --- | --- | --- |
| `list_vehicles` | optional `status`, `category`, `fuelType`, `transmission`, `maxDailyRate`, `minSeats` | every matching vehicle with plate, status, category, seats, daily rate and deposit |
| `get_vehicle` | `vehicleId` | one vehicle with its VIN and GPS snapshot, plus its reservations |
| `check_availability` | `start`, `end`, optional `category`, `minSeats` | which vehicles are free for the whole range, and why the others are not |
| `list_reservations` | optional `status`, `vehicleId`, `customerId` | bookings with dates, amounts, payment and deposit status |
| `fleet_summary` | none | vehicles by status and category, average daily rate, deposits, revenue and outstanding balance, maintenance due, fraud alerts |

Every tool is read-only and returns both a JSON text block and `structuredContent` matching its declared output schema. Failures come back as `isError: true` with a plain-language message, for example `No vehicle with id "v-999". Known ids: v-1, v-2, v-3, v-4, v-5.`

### Availability rules

A vehicle is unavailable for a range when:

- its status is `Maintenance` or `Out of service`, or
- a reservation in `Pending`, `Confirmed`, `Active` or `Overdue` overlaps the range.

Dates are half-open in the usual booking sense. A bare `YYYY-MM-DD` covers the whole day: the start is 00:00 and the end is 23:59:59.999, in the server's local time (the app stores reservation datetimes without a timezone).

## Data

`data/fleet.json` is a snapshot of the app's own demo data: 5 vehicles, 4 customers, 3 reservations, 4 expenses, 4 maintenance items and 3 fraud alerts, copied verbatim from `../src/data/mockData.ts`. Nothing is invented and nothing is secret.

When the app's data changes, regenerate the snapshot:

```bash
npm run export-data
```

That imports `../src/data/mockData.ts` directly and rewrites `data/fleet.json`. It needs the app's own dependencies installed, so run `npm install` in the repository root first (that module imports `lucide-react`). `DRIVEOS_FLEET_DATA=/path/to/fleet.json` points the server at a different dataset.

## Scope

The dashboard in the parent folder is a front-end demo with no backend; this server is the first piece of one. It serves the committed snapshot, so it does not track edits made in the browser, and it does not write: creating a reservation or registering a vehicle still happens only in the UI.
