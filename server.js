// server.js
const express = require("express");
const app = express();
const http = require("http").createServer(app);

// 🔧 IMPORTANT: Increase buffer + ping limits
const io = require("socket.io")(http, {
  maxHttpBufferSize: 1e8, // 100 MB (prevents disconnect on large canvas data)
  pingTimeout: 60000,
  pingInterval: 25000,
});

const PORT = process.env.PORT || 3000;

// Serve static files
app.use(express.static("public"));

// Room state storage
const rooms = {};

io.on("connection", (socket) => {
  console.log("User connected:", socket.username || socket.id);

  // ==============================
  // JOIN ROOM
  // ==============================
  socket.on("joinRoom", ({ room, username }) => {
    socket.join(room);
    socket.room = room;
    socket.username = username;

    if (!rooms[room]) {
      rooms[room] = {
        users: [],
        multiPage: {
          pages: [],
          currentPageIndex: 0,
          undoStack: [],
          redoStack: [],
        },
      };
    }

    rooms[room].users.push({
      id: socket.id,
      username,
    });

    // Send existing state ONLY to new user
    socket.emit("updateMultiPage", rooms[room].multiPage);

    // Update user list for everyone
    io.to(room).emit("updateUserList", rooms[room].users);

    console.log(`${username} joined room ${room}`);
  });

  // ==============================
  // CANVAS STATE (DEBOUNCED CLIENT SIDE)
  // ==============================
  socket.on("canvasState", ({ room, canvasData }) => {
    if (!rooms[room]) return;

    const mp = rooms[room].multiPage;
    const page = mp.pages[mp.currentPageIndex];

    if (page) {
      page.data = canvasData;
    }

    // 🚫 DO NOT send back to sender
    socket.to(room).emit("loadCanvasState", canvasData);
  });

  // ==============================
  // MULTI-PAGE SYNC
  // ==============================
  socket.on("syncMultiPage", (data) => {
    const { room } = data;
    if (!rooms[room]) return;

    rooms[room].multiPage = {
      pages: data.pages,
      currentPageIndex: data.currentPageIndex,
      undoStack: data.undoStack || [],
      redoStack: data.redoStack || [],
    };

    // Broadcast updated multipage state
    socket.to(room).emit("updateMultiPage", rooms[room].multiPage);
  });

  // ==============================
  // CLEAR CANVAS
  // ==============================
  socket.on("clearCanvas", (room) => {
    if (!rooms[room]) return;

    const mp = rooms[room].multiPage;
    const page = mp.pages[mp.currentPageIndex];

    if (page) {
      page.data = null;
    }

    io.to(room).emit("clearCanvas");
  });

  // ==============================
  // DISCONNECT
  // ==============================
  socket.on("disconnect", () => {
    const room = socket.room;
    if (!room || !rooms[room]) return;

    rooms[room].users = rooms[room].users.filter(
      (u) => u.id !== socket.id
    );

    io.to(room).emit("updateUserList", rooms[room].users);

    // Cleanup empty rooms
    if (rooms[room].users.length === 0) {
      delete rooms[room];
    }

   console.log("User disconnected:", socket.username || socket.id);
  });
});

// Start server
http.listen(PORT, () => {
  console.log(`✅ Server running at http://localhost:${PORT}`);
});
