import axios from "axios";

const API_URL = "https://api-auction.tenzorsoft.uz";

export const api = axios.create({
  baseURL: API_URL,
});

export function getAllUsers() {
  return api.get("/user/getAllUsers").then((res) => res.data.meta.list);
}

export function sendNotification({ title, body, userId }) {
  return api.post("/notifications/create", { title, body, userId });
}
