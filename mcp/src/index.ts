#!/usr/bin/env node
/**
 * stdio entry point. Point any MCP client at `node src/index.ts`
 * (or `npx driveos-mcp` once published).
 */
import { serveStdio } from '@modelcontextprotocol/server/stdio';
import { createFleetServer } from './server.ts';

const handle = serveStdio(() => createFleetServer());

process.on('SIGINT', () => {
  void handle.close().then(() => process.exit(0));
});
