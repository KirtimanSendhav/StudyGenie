import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

export default function Genie() {
  const [messages, setMessages] = useState([
    { sender: "ai", text: "👋 Hello! I'm Genie, How Can I Help You??" },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  // 🔑 PASTE YOUR GEMINI API KEY HERE
  const GEMINI_API_KEY = "AIzaSyBiuGhewkYRaVDHGdt14sQvt9K66yuRwSc";

  const sendMessage = async () => {
    if (!input.trim()) return;

    // Add user message to chat
    const userMsg = { sender: "user", text: input };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const response = await fetch(
       `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash-latest:generateContent?key=${GEMINI_API_KEY}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            contents: [
              {
                parts: [{ text: input }],
              },
            ],
          }),
        }
      );

      const data = await response.json();
      const aiReply =
        data?.candidates?.[0]?.content?.parts?.[0]?.text ||
        "⚠ No response from Genie";

      const aiMsg = { sender: "ai", text: aiReply };
      setMessages((prev) => [...prev, aiMsg]);
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        { sender: "ai", text: "❌ Error: Failed to fetch response." },
      ]);
    }

    setLoading(false);
  };

  return (
    <div className="container py-5">
      <h1 className="text-center mb-4">🤖 Genie AI Chat</h1>

      {/* Chat window */}
      <div
        className="border p-3 mb-3 rounded"
        style={{ height: "400px", overflowY: "auto", background: "#f9f9f9" }}
      >
        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`mb-2 p-2 rounded ${
              msg.sender === "user"
                ? "bg-primary text-white text-end"
                : "bg-light text-dark text-start"
            }`}
          >
            {msg.text}
          </div>
        ))}
        {loading && <p className="text-muted">🤖 Wait for Response...</p>}
      </div>

      {/* Input box */}
      <div className="d-flex">
        <input
          type="text"
          className="form-control me-2"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
          placeholder="Type your message..."
        />
        <button className="btn btn-success" onClick={sendMessage}>
          Send
        </button>
      </div>
    </div>
  );
}