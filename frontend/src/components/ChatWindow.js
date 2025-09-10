import React from "react";

const ChatWindow = ({ messages }) => {
  return (
    <div className="chat-window">
      {messages.map((msg, idx) => (
        <div key={idx} className={`message ${msg.sender === "You" ? "user" : "ai"}`}>
          <strong>{msg.sender}:</strong> {msg.content}
        </div>
      ))}
    </div>
  );
};

export default ChatWindow;
