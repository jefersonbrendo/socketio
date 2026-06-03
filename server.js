const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const path = require('path');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static(path.join(__dirname, 'public')));

const users = new Map(); // socket.id -> username

io.on('connection', (socket) => {
  socket.on('user joined', (username) => {
    users.set(socket.id, username);

    socket.broadcast.emit('user joined', {
      username,
      onlineCount: users.size,
    });

    io.emit('update count', users.size);
  });

  socket.on('chat message', (data) => {
    io.emit('chat message', {
      username: users.get(socket.id) || 'Anônimo',
      text: data.text,
      time: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
    });
  });

  socket.on('typing', () => {
    const username = users.get(socket.id);
    if (username) {
      socket.broadcast.emit('typing', username);
    }
  });

  socket.on('stop typing', () => {
    socket.broadcast.emit('stop typing');
  });

  socket.on('disconnect', () => {
    const username = users.get(socket.id);
    if (username) {
      users.delete(socket.id);
      io.emit('user left', {
        username,
        onlineCount: users.size,
      });
      io.emit('update count', users.size);
    }
  });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
