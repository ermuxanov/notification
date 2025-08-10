import { useState, useEffect } from "react";
import axios from "axios";
import { createNotification } from "../services/notification";

export default function Admin() {
  const [users, setUsers] = useState([]);
  const [selectedId, setSelectedId] = useState("");
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");

  useEffect(() => {
    axios.get("/api/user/getAllUsers").then((res) => {
      setUsers(res.data.meta.list);
    });
  }, []);

  async function sendNotification() {
    if (!selectedId || !title || !body) return;
    await createNotification(selectedId, title, body);
    alert("Notification sent!");
  }

  return (
    <div>
      <h2>Admin</h2>
      <select onChange={(e) => setSelectedId(e.target.value)}>
        <option>Select user</option>
        {users.map((u) => (
          <option key={u.id} value={u.id}>
            {u.username} (ID: {u.id}) - {u.roles[0].name}
          </option>
        ))}
      </select>
      <input placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} required />
      <input placeholder="Body" value={body} onChange={(e) => setBody(e.target.value)} required />
      <button onClick={sendNotification}>Send</button>
    </div>
  );
}
