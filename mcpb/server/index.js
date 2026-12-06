#!/usr/bin/env node
// Bridges a local stdio MCP client (Claude Desktop) to the remote tierlistmaps server over Streamable HTTP.
// No dependencies: it reads one JSON-RPC message per line on stdin, POSTs it to the server, and writes each answer
// on stdout as one line. The server is stateless; the session id it hands out at initialize is sent back on every
// later request, as the MCP spec asks.
'use strict';

const readline = require('node:readline');

const ENDPOINT = process.env.TIERLISTMAPS_URL || 'https://tierlistmaps.com/mcp';
const VERSION = '0.3.0';
const TIMEOUT_MS = 120000;

let session = null;
let protocol = null;
let queue = Promise.resolve();

const write = (msg) => process.stdout.write(JSON.stringify(msg) + '\n');
const log = (...a) => process.stderr.write('[tierlistmaps] ' + a.join(' ') + '\n');
const fail = (id, message, code = -32000) => (id === undefined || id === null ? null : { jsonrpc: '2.0', id, error: { code, message } });

/** Parse a JSON body, or the data lines of a text/event-stream body, into a list of JSON-RPC messages. */
function parseBody(type, text) {
  if (!text.trim()) return [];
  if (type.includes('text/event-stream')) {
    const out = [];
    for (const block of text.split(/\r?\n\r?\n/)) {
      const data = block.split(/\r?\n/).filter((l) => l.startsWith('data:')).map((l) => l.slice(5).trimStart()).join('\n');
      if (data) out.push(JSON.parse(data));
    }
    return out;
  }
  const body = JSON.parse(text);
  return Array.isArray(body) ? body : [body];
}

async function forward(msg) {
  const headers = {
    'content-type': 'application/json',
    accept: 'application/json, text/event-stream',
    'user-agent': `tierlistmaps-mcpb/${VERSION}`,
  };
  if (session) headers['mcp-session-id'] = session;
  if (protocol) headers['mcp-protocol-version'] = protocol;
  let res;
  try {
    res = await fetch(ENDPOINT, { method: 'POST', headers, body: JSON.stringify(msg), signal: AbortSignal.timeout(TIMEOUT_MS) });
  } catch (e) {
    log('request failed:', e.message);
    return [fail(msg.id, `Could not reach ${ENDPOINT}: ${e.message}`)];
  }
  const sid = res.headers.get('mcp-session-id');
  if (sid) session = sid;
  const text = await res.text();
  let out;
  try { out = parseBody(res.headers.get('content-type') || '', text); } catch { out = null; }
  if (out && out.length) {
    for (const m of out) if (m && m.result && m.result.protocolVersion && msg.method === 'initialize') protocol = m.result.protocolVersion;
    return out;
  }
  if (res.ok) return []; // a notification: 202 with no body
  return [fail(msg.id, `tierlistmaps answered HTTP ${res.status}${res.status === 429 ? ': too many requests, try again in a minute' : ''}`)];
}

readline.createInterface({ input: process.stdin }).on('line', (line) => {
  if (!line.trim()) return;
  let msg;
  try { msg = JSON.parse(line); } catch { write({ jsonrpc: '2.0', id: null, error: { code: -32700, message: 'Parse error' } }); return; }
  // one request at a time, in order: the session id from initialize must be known before the next request goes out
  queue = queue.then(() => forward(msg)).then((list) => { for (const m of list) if (m) write(m); }).catch((e) => {
    log('error:', e.message);
    const f = fail(msg && msg.id, 'Something went wrong in the tierlistmaps bridge.');
    if (f) write(f);
  });
});

process.stdin.on('end', () => { queue.then(() => process.exit(0)); });
