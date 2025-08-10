import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { requestPermissionAndGetToken } from "../services/fcm";
import { saveFirebaseTokenToServer } from "../services/notification";

export default function Login() {
  const [role, setRole] = useState("user");
  const [userId, setUserId] = useState("");
  const navigate = useNavigate();

  async function handleLogin(e) {
    if (e) e.preventDefault();

    localStorage.setItem("role", role);
    localStorage.setItem("userId", userId);

    const fcmToken = await requestPermissionAndGetToken();
    if (fcmToken) {
      await saveFirebaseTokenToServer(fcmToken, userId);
    }
    navigate(`/${role}`);
  }

  return (
    <form onSubmit={handleLogin}>
      <h2>Login</h2>
      <input placeholder="User ID" value={userId} onChange={(e) => setUserId(e.target.value)} />
      <select value={role} onChange={(e) => setRole(e.target.value)}>
        <option value="admin">Admin</option>
        <option value="user">User</option>
      </select>
      <button type="submit">Login</button>
    </form>
  );
}
