import { initializeApp } from "firebase/app";
import { getMessaging, getToken, onMessage } from "firebase/messaging";

const firebaseConfig = {
  apiKey: "AIzaSyBRfSRHUszwxuoQuDNfWgpakrMS6IWOmMA",
  authDomain: "auction-e9696.firebaseapp.com",
  projectId: "auction-e9696",
  storageBucket: "auction-e9696.firebasestorage.app",
  messagingSenderId: "714963113012",
  appId: "1:714963113012:web:4abf85c9bebbefdf8f2661",
  measurementId: "G-F45ME0EVE6",
};

const app = initializeApp(firebaseConfig);
export const messaging = getMessaging(app);

export async function requestPermissionAndGetToken() {
  try {
    const permission = await Notification.requestPermission();
    if (permission === "granted") {
      const token = await getToken(messaging, {
        vapidKey: "BND5ym5-wvp3EIYvvOpdiDxDle9Wbp3mZhlqZvEwjSSxIPzWZ-MIFN61skPhmUVTRHkBjfBj7AkahbYDDNP9arU",
        serviceWorkerRegistration: await navigator.serviceWorker.register("/firebase-messaging-sw.js", {
          type: "module",
        }),
      });
      console.log("FCM Token:", token);
      return token;
    } else {
      console.warn("Push permission denied");
    }
  } catch (err) {
    console.error("Push request error:", err);
  }
}

export function listenForMessages(onReceive) {
  if (!onReceive) return () => {}; // noop, если колбэк не передан

  const unsubscribe = onMessage(messaging, (payload) => {
    console.log("Message received:", payload);
    onReceive(payload);
  });

  return unsubscribe; // позволяет потом отменить подписку
}
