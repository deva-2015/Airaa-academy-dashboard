import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { WebSocketServer } from 'ws';
import type { WebSocket } from 'ws';

function relayPlugin(): Plugin {
  return {
    name: 'aira-relay',
    configureServer(server) {
      const wss = new WebSocketServer({ port: 5175 });
      const clients = new Map<string, WebSocket>();

      wss.on('connection', (ws) => {
        let myId: string | null = null;

        ws.on('message', (raw) => {
          try {
            const msg = JSON.parse(raw.toString()) as Record<string, unknown>;

            if (msg.type === 'relay-register') {
              if (myId) clients.delete(myId);
              myId = (msg.parentId as string | null) || null;
              if (myId) clients.set(myId, ws);
              return;
            }

            if (msg.type === 'access-request') {
              const target = clients.get(msg.targetParentId as string);
              if (target?.readyState === 1) target.send(raw.toString());
              return;
            }

            if (msg.type === 'access-response') {
              clients.forEach((c) => {
                if (c !== ws && c.readyState === 1) c.send(raw.toString());
              });
            }
          } catch { /* ignore malformed messages */ }
        });

        ws.on('close', () => { if (myId) clients.delete(myId); });
      });

      server.httpServer?.on('close', () => wss.close());
      console.log('  ➜  WS Relay:  ws://localhost:5175');
    },
  };
}

export default defineConfig({
  plugins: [react(), relayPlugin()],
});
