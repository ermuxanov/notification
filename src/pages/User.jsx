import React, { useEffect, useState } from "react";
import { listenForMessages } from "../services/fcm";
import { getUserNotifications } from "../services/notification";

export default function User() {
  const [notifications, setNotifications] = useState([]);
  const userId = localStorage.getItem("userId");

  useEffect(() => {
    getUserNotifications(userId).then((data) => {
      setNotifications(data.status === "NOT_FOUND" ? [] : data?.data);
    });
    // Подписка на сообщения, сохраним функцию отписки
    const unsubscribe = listenForMessages((payload) => {
      setNotifications((prev) => [
        {
          id: Date.now(),
          title: payload.notification.title,
          body: payload.notification.body,
        },
        ...prev,
      ]);
    });

    // Очистка при размонтировании компонента
    return () => {
      unsubscribe();
    };
  }, [userId]);

  return (
    <div>
      <h1>User ID = {userId}</h1>
      <h2>User Notifications</h2>
      {notifications.length === 0 ? (
        <p>Нет уведомлений</p>
      ) : (
        <ul>
          {notifications.map((n) => (
            <li key={n.id}>
              <b>{n.title}</b> - {n.body} - {n.createdAt}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
