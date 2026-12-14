
import { defineServer, defineRoom, Room } from "colyseus";

class DeadCityRoom extends Room {
  maxClients = 4;

  onCreate() {
    console.log("Sala DEAD CITY criada!");

    this.onMessage("player:move", (client, data) => {
      if (
        !data ||
        typeof data.x !== "number" ||
        typeof data.y !== "number"
      ) {
        return;
      }

      const x = Math.max(0, Math.min(5000, data.x));
      const y = Math.max(0, Math.min(5000, data.y));

      this.broadcast("player:moved", {
        id: client.sessionId,
        x,
        y
      });
    });
  }

  onJoin(client) {
    client.send(
      "players:current",
      this.clients.map(player => ({
        id: player.sessionId
      }))
    );

    this.broadcast("player:joined", {
      id: client.sessionId
    });
  }

  onLeave(client) {
    this.broadcast("player:left", {
      id: client.sessionId
    });
  }
}

const server = defineServer({
  rooms: {
    dead_city: defineRoom(DeadCityRoom)
  }
});

server.listen(Number(process.env.PORT) || 2567);
