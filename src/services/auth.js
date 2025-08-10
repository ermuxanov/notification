import axios from "axios";

const API_URL = "https://api-auction.tenzorsoft.uz";

export async function loginByEmail(email, password) {
  const res = await axios.post(API_URL + "/auth/loginByEmail", {
    email: email,
    password: password,
  });

  const token = res.data.accessToken;
  const userId = res.data.user.id;

  localStorage.setItem("token", token);
  localStorage.setItem("userId", userId);

  return { token: token, userId: userId };
}
