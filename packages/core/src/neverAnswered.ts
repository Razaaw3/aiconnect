// Whether a request to the site's MCP server failed with no answer of the server that the page could read. Such a
// failure says nothing of what the request did: the order of a tool call may have gone through (mcpToolSource.ts), and
// a task may still work (mcpTasks/taskSubscription.ts). `fetch` rejects with a TypeError when the network fails, when
// the connection is cut inside the answer, and when the browser cancels the request of a page the visitor leaves. An
// answer cut on a connection that then closes as if it were whole is no JSON, which is a SyntaxError. A gateway
// answers a 5xx status in the server's place, while the server restarts or works past the gateway's own time limit.

import { SdkHttpError } from '@modelcontextprotocol/client';

const SERVER_ERROR = 500;

export function neverAnswered(error: unknown): boolean {
  return error instanceof TypeError || error instanceof SyntaxError
    || (error instanceof SdkHttpError && (error.status ?? 0) >= SERVER_ERROR);
}
