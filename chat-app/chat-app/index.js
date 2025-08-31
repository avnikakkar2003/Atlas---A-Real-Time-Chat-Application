const axios = require("axios");
const express = require("express");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors({ origin: "http://localhost:5173" })); // allow frontend

app.post("/authenticate", async (req, res) => {
  const { username } = req.body;

  try {
    const r = await axios.put(
      "https://api.chatengine.io/users/",
      { username, secret: username, first_name: username },
      { headers: { "Private-Key": "90182a76-4c6f-4b2c-830c-9c3f33a559d0" } }
    );
    res.status(r.status).json(r.data);
  } catch (e) {
    res.status(e.response?.status || 500).json(e.response?.data || { error: "Server error" });
  }
});

app.listen(3001, () => console.log("✅ Backend running at http://localhost:3001"));