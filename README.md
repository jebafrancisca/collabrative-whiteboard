

# 🎨 Collaborative Canvas Application

A lightweight, real-time collaborative whiteboard built using **Vanilla JavaScript** and **Node.js**, focused on efficient canvas rendering and low-latency synchronization between multiple users.

---

## 🧠 Project Overview
![image](drawing.png)


This application enables multiple users to draw simultaneously on a shared canvas.
Key design goals include:

* ⚡ Low-latency, real-time synchronization
* 🧾 Event-based drawing state (no image streaming)
* 🧠 Deterministic canvas re-rendering
* 🪶 Minimal framework usage for clarity and performance

---

## ⚙️ Technical Highlights

* 🖌️ **HTML5 Canvas API** for native drawing operations
* 🔄 **WebSockets (Socket.io)** for bidirectional real-time updates
* 📦 **Node.js with Express** for server coordination and routing
* 🧩 **Vanilla JavaScript** for client-side logic and state handling

---

## 🗂️ Core Features

* 👥 **Multi-user collaboration** with synchronized drawing
* 📄 **Multi-page canvas support** with isolated page states
* ↩️ **Undo / Redo functionality**  using structured state tracking
* 🧹 **Canvas clearing** propagated to all connected clients

---

## 📡 Architecture Approach

The system follows an **event-driven architecture**, where:

* User interactions are converted into lightweight drawing events
* Events are broadcasted to connected clients in real time
* Each client reconstructs the canvas locally for consistency

This approach reduces bandwidth usage and improves scalability.
![image](Login.png)

---

## 🚀 Use Case

Well-suited for:

* 🧪 Learning real-time application design
* 🎯 Understanding collaborative system fundamentals
* 🛠️ Exploring low-level canvas and WebSocket mechanics

---

## 📌 Notes


* Emphasizes clarity, performance, and synchronization accuracy
* Intended as an engineering-focused implementation, not a UI-heavy tool
