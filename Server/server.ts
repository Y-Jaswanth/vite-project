
// server.ts
// ⚠️ Development-only: disable SSL verification (corporate proxy workaround).
// Make sure this is NOT enabled in production environments.
process.env.NODE_TLS_REJECT_UNAUTHORIZED = '0';

import http from 'node:http';
import https from 'node:https';
import axios, { AxiosInstance } from 'axios';
import { WebSocketServer, WebSocket } from 'ws';

// ---- Types ---- //

/** Message shape sent to the client via WebSocket. */
type Notification = {
  id: number;
  title: string;
  message: string;
};

// ---- HTTPS Agent and Axios instance ---- //

/**
 * HTTPS agent that ignores invalid certificates.
 * Used only in development behind corporate proxies/mitm appliances.
 */
const insecureAgent = new https.Agent({ rejectUnauthorized: false });

/** Axios instance using the insecure agent. */
const httpClient: AxiosInstance = axios.create({
  httpsAgent: insecureAgent,
});

// ---- WebSocket Server ---- //

/**
 * You can either attach the WebSocketServer to an existing HTTP server
 * or run it standalone on a port. Below we use a standalone WSS on 5000.
 */
const PORT = Number(process.env.PORT) || 5000;

// Create a bare HTTP server (optional; not strictly needed for WSS-only)
const server = http.createServer();
const wss = new WebSocketServer({ server }); // attach to HTTP server

server.listen(PORT, () => {
  console.log(`✅ WebSocket server running on ws://localhost:${PORT}`);
});

wss.on('connection', (socket: WebSocket) => {
  console.log('🔗 Client connected!');

  // Send welcome message once
  const welcome: Notification = {
    id: 1,
    title: 'Welcome!',
    message: 'You are now connected 🎉',
  };
  socket.send(JSON.stringify(welcome));

  // Cycle through JSONPlaceholder posts 2..20, every 5 seconds
  let counter = 2;

  const intervalId = setInterval(async () => {
    try {
      const url = `https://jsonplaceholder.typicode.com/posts/${counter}`;

      // Fetch post title from demo API (using insecure agent)
      const response = await httpClient.get<{ id: number; title: string }>(url);

      const notification: Notification = {
        id: response.data.id,
        title: `API Notification ${counter}`,
        message: response.data.title,
      };

      socket.send(JSON.stringify(notification));
      console.log(`✅ Sent notification ${counter}`);

      counter = counter >= 20 ? 2 : counter + 1;
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Unknown error fetching API';
      console.error('❌ API error:', message);
    }
  }, 5000);

  socket.on('close', () => {
    console.log('❌ Client disconnected');
    clearInterval(intervalId);
  });
});

// ---- Optional: graceful shutdown ---- //
// const shutdown = () => {
//   console.log('\n🛑 Shutting down WebSocket server...');
//   wss.clients.forEach((client) => {
//     try {
//       client.close();
//     } catch (_) {
//       /* ignore */
//     }
//   });
//   server.close(() => process.exit(0));
// };

// process.on('SIGINT', shutdown);
// process.on('SIGTERM', shutdown);
