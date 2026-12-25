import { createHash } from 'node:crypto';

const MAGIC = '258EAFA5-E914-47DA-95CA-C5AB0DC85B11';
const WORD = Buffer.from([0x81, 2, ...Buffer.from('ok')]);

/** Accepts each WebSocket the server is asked for, and sends it a word each second. */
export function live(server) {
  server.on('upgrade', (request, socket) => {
    const key = request.headers['sec-websocket-key'] + MAGIC;
    const lines = [
      'HTTP/1.1 101 Switching Protocols',
      'Upgrade: websocket',
      'Connection: Upgrade',
      'Sec-WebSocket-Accept: ' + createHash('sha1').update(key).digest('base64'),
    ];
    socket.write(lines.join('\r\n') + '\r\n\r\n');
    socket.write(WORD);
    const words = setInterval(() => socket.write(WORD), 1000);
    socket.on('close', () => clearInterval(words));
    socket.on('error', () => socket.destroy());
    socket.on('end', () => socket.end());
    socket.resume();
  });
  return server;
}
