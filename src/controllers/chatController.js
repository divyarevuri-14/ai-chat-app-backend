const axios = require("axios");
const Message = require("../models/Message");

const GROQ_API_KEY = process.env.GROQ_API_KEY;

const GROQ_API_URL = "https://api.groq.com/openai/v1/chat/completions";

const sendMessage = async (req, res) => {
  try {
    const { message } = req.body;
    console.log("Incoming message:", message);

    const response = await axios.post(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        model: "llama-3.3-70b-versatile",
        messages: [{ role: "user", content: message }],
        max_tokens: 256,
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
          "Content-Type": "application/json",
        },
      }
    );

    console.log("Groq raw response:", JSON.stringify(response.data, null, 2));

    const aiText =
      response.data?.choices?.[0]?.message?.content;

    if (!aiText) {
      return res.status(500).json({ error: "Empty AI response" });
    }

    res.json({
      aiMessage: { message: aiText }
    });
  } catch (err) {
    console.error("🔥 FULL ERROR:");
    console.error(err.response?.data || err.message);
    res.status(500).json({ error: "Groq request failed" });
  }
};

module.exports = { sendMessage };
