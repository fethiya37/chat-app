"use client"

import { useState, useEffect, useRef } from "react"
import { io, type Socket } from "socket.io-client"
import { Send } from "lucide-react"

interface Message {
  id: number
  content: string
  createdAt: string
  user: { name: string }
}

// ✅ Use environment variable (Docker / local friendly)
const socket: Socket = io(import.meta.env.VITE_API_URL || "http://localhost:3000", {
  transports: ["websocket"],
})

function App() {
  const [userName, setUserName] = useState<string>("")
  const [content, setContent] = useState<string>("")
  const [messages, setMessages] = useState<Message[]>([])
  const chatEndRef = useRef<HTMLDivElement | null>(null)

  // Load existing username (optional)
  useEffect(() => {
    const stored = localStorage.getItem("chatUser")
    if (stored) setUserName(stored)
  }, [])

  // Load / receive messages
  useEffect(() => {
    socket.emit("load_messages")

    socket.on("load_messages", (msgs: Message[]) => setMessages(msgs))
    socket.on("receive_message", (msg: Message) => setMessages((prev) => [...prev, msg]))

    return () => {
      socket.off("load_messages")
      socket.off("receive_message")
    }
  }, [])

  // Auto scroll to latest message
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages])

  // Save chosen user
  const handleLogin = (name: string) => {
    setUserName(name)
    localStorage.setItem("chatUser", name)
  }

  // Send message
  const send = () => {
    if (!userName || !content.trim()) return
    socket.emit("send_message", { sender: userName, content: content.trim() })
    setContent("")
  }

  // Time formatter
  const formatTime = (iso: string) => {
    const date = new Date(iso)
    return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
  }

  return (
    <div
      style={{
        maxWidth: 390,
        width: "95%",
        height: "92vh",
        maxHeight: 800,
        margin: "1.5rem auto",
        display: "flex",
        flexDirection: "column",
        borderRadius: 16,
        overflow: "hidden",
        boxShadow: "0 20px 60px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.05)",
        backgroundColor: "#1a1d29",
        color: "#f0f0f0",
        fontFamily: "Inter, system-ui, sans-serif",
      }}
    >
      <header
        style={{
          background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
          color: "white",
          padding: "1.25rem",
          textAlign: "center",
          fontWeight: 600,
          fontSize: "1.15rem",
          boxShadow: "0 2px 10px rgba(0,0,0,0.2)",
        }}
      >
        Real-Time Chat (Alice ↔ Bob)
      </header>

      {/* 🧑‍💻 Login Step */}
      {!userName ? (
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            background: "#1a1d29",
          }}
        >
          <h3 style={{ color: "#eee", marginBottom: "1.5rem", fontSize: "1.3rem" }}>Choose your identity</h3>
          <div style={{ display: "flex", gap: "1rem" }}>
            <button
              onClick={() => handleLogin("Alice")}
              style={{
                background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                border: "none",
                padding: "1rem 2rem",
                borderRadius: 12,
                fontWeight: 600,
                fontSize: "1rem",
                color: "white",
                cursor: "pointer",
                boxShadow: "0 4px 15px rgba(102, 126, 234, 0.4)",
                transition: "transform 0.2s, box-shadow 0.2s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-2px)"
                e.currentTarget.style.boxShadow = "0 6px 20px rgba(102, 126, 234, 0.5)"
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)"
                e.currentTarget.style.boxShadow = "0 4px 15px rgba(102, 126, 234, 0.4)"
              }}
            >
              👩‍💻 Alice
            </button>
            <button
              onClick={() => handleLogin("Bob")}
              style={{
                background: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
                border: "none",
                padding: "1rem 2rem",
                borderRadius: 12,
                fontWeight: 600,
                fontSize: "1rem",
                color: "white",
                cursor: "pointer",
                boxShadow: "0 4px 15px rgba(245, 87, 108, 0.4)",
                transition: "transform 0.2s, box-shadow 0.2s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-2px)"
                e.currentTarget.style.boxShadow = "0 6px 20px rgba(245, 87, 108, 0.5)"
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)"
                e.currentTarget.style.boxShadow = "0 4px 15px rgba(245, 87, 108, 0.4)"
              }}
            >
              👨‍💻 Bob
            </button>
          </div>
        </div>
      ) : (
        <>
          {/* 💬 Chat Messages */}
          <div
            style={{
              flex: 1,
              padding: "1.5rem",
              overflowY: "auto",
              background: "linear-gradient(180deg, #0f1218 0%, #1a1d29 100%)",
              display: "flex",
              flexDirection: "column",
              gap: "0.5rem",
            }}
          >
            {messages.map((m) => {
              const isOwn = m.user.name === userName
              return (
                <div
                  key={m.id}
                  style={{
                    alignSelf: isOwn ? "flex-end" : "flex-start",
                    background: isOwn ? "linear-gradient(135deg, #667eea 0%, #764ba2 100%)" : "#2b2f3f",
                    color: "white",
                    padding: "0.5rem 0.75rem",
                    borderRadius: isOwn ? "18px 18px 4px 18px" : "18px 18px 18px 4px",
                    maxWidth: "70%",
                    boxShadow: isOwn ? "0 2px 8px rgba(102, 126, 234, 0.3)" : "0 2px 8px rgba(0,0,0,0.2)",
                    wordWrap: "break-word",
                    position: "relative",
                  }}
                >
                  {!isOwn && (
                    <div
                      style={{
                        fontWeight: 600,
                        marginBottom: 2,
                        fontSize: "0.75rem",
                        color: "#a78bfa",
                      }}
                    >
                      {m.user.name}
                    </div>
                  )}
                  <div style={{ fontSize: "0.9rem", lineHeight: 1.3 }}>{m.content}</div>
                  <div
                    style={{
                      fontSize: "0.65rem",
                      textAlign: "right",
                      marginTop: 2,
                      opacity: 0.7,
                      color: isOwn ? "#e0e7ff" : "#9ca3af",
                    }}
                  >
                    {formatTime(m.createdAt)}
                  </div>
                </div>
              )
            })}
            <div ref={chatEndRef}></div>
          </div>

          {/* ✏️ Input area */}
          <footer
            style={{
              display: "flex",
              alignItems: "center",
              padding: "1rem",
              borderTop: "1px solid rgba(255,255,255,0.05)",
              background: "#1a1d29",
            }}
          >
            <input
              placeholder="Type a message..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && send()}
              style={{
                flex: 1,
                padding: "0.75rem 1.25rem",
                borderRadius: 24,
                border: "1px solid rgba(255,255,255,0.1)",
                background: "#2b2f3f",
                color: "white",
                fontSize: "0.95rem",
                marginRight: "0.75rem",
                outline: "none",
                transition: "border-color 0.2s",
              }}
              onFocus={(e) => (e.currentTarget.style.borderColor = "rgba(102, 126, 234, 0.5)")}
              onBlur={(e) => (e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)")}
            />
            <button
              onClick={send}
              style={{
                background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                color: "white",
                border: "none",
                borderRadius: "50%",
                width: 48,
                height: 48,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
                boxShadow: "0 4px 12px rgba(102, 126, 234, 0.4)",
                transition: "transform 0.2s, box-shadow 0.2s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "scale(1.05)"
                e.currentTarget.style.boxShadow = "0 6px 16px rgba(102, 126, 234, 0.5)"
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "scale(1)"
                e.currentTarget.style.boxShadow = "0 4px 12px rgba(102, 126, 234, 0.4)"
              }}
            >
              <Send size={20} />
            </button>
          </footer>

          {/* 👤 Logged-in footer */}
          <div
            style={{
              textAlign: "center",
              fontSize: "0.8rem",
              color: "#9ca3af",
              padding: "0.75rem",
              background: "#0f1218",
              borderTop: "1px solid rgba(255,255,255,0.05)",
            }}
          >
            Logged in as <b style={{ color: "#a78bfa" }}>{userName}</b>{" "}
            <button
              style={{
                background: "transparent",
                border: "none",
                color: "#667eea",
                cursor: "pointer",
                textDecoration: "underline",
                padding: 0,
                fontSize: "0.8rem",
              }}
              onClick={() => {
                localStorage.removeItem("chatUser")
                setUserName("")
              }}
            >
              (logout)
            </button>
          </div>
        </>
      )}
    </div>
  )
}

export default App
