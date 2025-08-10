import { Client } from "@stomp/stompjs";
import SockJS from "sockjs-client";

const API_WS_URL = "https://api-auction.tenzorsoft.uz/ws";

export function connectWebSocket(userId, onMessage) {
  const socket = new SockJS(API_WS_URL);
  const client = new Client({
    webSocketFactory: () => socket,
    debug: (str) => console.log(str),
    reconnectDelay: 5000,
  });

  client.onConnect = () => {
    console.log("✅ WebSocket connected");
    client.subscribe(`/topic/notification/getAllNotifications/${userId}`, (msg) => {
      if (msg.body) {
        onMessage(JSON.parse(msg.body));
      }
    });
  };

  client.onStompError = (frame) => {
    console.error("STOMP Error:", frame);
  };

  client.activate();
  return client;
}
