const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

app.post("/chat", async (req, res) => {
  const { message, model } = req.body;

  // هنا تحط logic متاع AI (OpenRouter مثلا)
  res.json({
    choices: [
      {
        message: {
          content: "Test response from deployed server 🚀",
        },
      },
    ],
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log("Server running on port " + PORT);
});