import axios from "axios";

export async function saveFirebaseTokenToServer(fcmToken, userId) {
  return axios.post("https://api-auction.tenzorsoft.uz/notification/setFireBaseToken", null, {
    params: { token: fcmToken, userId },
  });
}

export async function createNotification(userId, title, body) {
  return axios.post("/api/notification/create", { userId, title, body });
}

export async function getUserNotifications(userId) {
  const res = await axios.get(`/api/notification/getAllNotifications/${userId}`);
  console.log(res);
  
  return res.data;
}
