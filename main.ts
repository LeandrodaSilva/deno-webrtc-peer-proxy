import { PeerServer } from "peer";

const peerServer = PeerServer({
  path: "/myapp",
  key: "peerjs",
  port: parseInt(Deno.env.get("PORT") || '8080'),
})

peerServer.on("connection", (client) => {
  console.log(`Client connected: ${JSON.stringify(client)}`);
})