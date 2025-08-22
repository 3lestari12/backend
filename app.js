

// const express = require('express');
// const cookieParser = require('cookie-parser');
// const cors = require('cors');
// const bodyParser = require('body-parser');
// const { Server } = require('socket.io');

// const app = express();

// app.use(cors({
//   origin: 'http://localhost:5173',
//   credentials: true
// }));

// // Jangan pakai ini global lagi
// // app.use(bodyParser.json());
// // app.use(cookieParser());

// // Pasang bodyParser hanya untuk POST/PUT/PATCH
// app.use((req, res, next) => {
//   if (['POST', 'PUT', 'PATCH'].includes(req.method)) {
//     bodyParser.json()(req, res, next);
//   } else {
//     next();
//   }
// });

// // Pasang cookieParser tetap global
// app.use(cookieParser());

// // Routes tetap seperti biasa
// const authRoutes = require('./routes/auth');
// const protectedRoutes = require('./routes/protected');
// const suratjalanRoutes = require('./routes/suratjalan');
// const complainRoutes = require('./routes/complainRoutes');

// app.use('/api/auth', authRoutes);
// app.use('/api', protectedRoutes);
// app.use('/api/suratjalan', suratjalanRoutes);

// // Static folder untuk akses file barcode
// app.use('/api/uploads', express.static('uploads'));
// // Routes complain
// app.use('/api/complains', complainRoutes);


// // Routes department
// const departmentRoutes = require("./routes/departmentRoutes");
// app.use("/api/departments", departmentRoutes);

// const PORT = process.env.PORT || 3000;
// app.listen(PORT, () => console.log(`Server running on port ${PORT}`));



const express = require('express');
const http = require('http'); // Tambahan untuk socket.io
const cookieParser = require('cookie-parser');
const cors = require('cors');
const bodyParser = require('body-parser');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app); // Ubah app.listen jadi server.listen

app.use(cors({
  // origin: 'http://localhost:5173',
   origin: ['http://localhost:5173', 'http://192.168.8.88:8070', 'http://192.168.8.88:8080'],
  credentials: true
}));

// Pasang body parser global (supaya POST/PUT/PATCH tidak kosong)
app.use(bodyParser.json());
app.use(cookieParser());

// Routes tetap seperti biasa
const authRoutes = require('./routes/auth');
const protectedRoutes = require('./routes/protected');
const suratjalanRoutes = require('./routes/suratjalan');
const complainRoutes = require('./routes/complainRoutes');
const userRoutes = require('./routes/userRoutes');
const profileRoutes = require("./routes/profile");
const ekspedisiRoutes = require('./routes/ekspedisiRoutes');

app.use('/api/auth', authRoutes);
app.use('/api', protectedRoutes);
app.use('/api/suratjalan', suratjalanRoutes);

// Static folder untuk akses file barcode
app.use('/api/uploads', express.static('uploads'));
// Routes complain
app.use('/api/complains', complainRoutes);

// user
app.use('/api/users', userRoutes);
app.use("/api/profile", profileRoutes);
// biar file profil bisa diakses via URL
app.use("/uploads", express.static("uploads"));

// Routes department
const departmentRoutes = require("./routes/departmentRoutes");
app.use("/api/departments", departmentRoutes);


//
app.use("/api/ekspedisi", ekspedisiRoutes);

// Setup Socket.io
const io = new Server(server, {
  cors: {
    // origin: 'http://localhost:5173',
     origin: ['http://localhost:5173', 'http://192.168.8.88:8070', 'http://192.168.8.88:8080' ],
    methods: ['GET', 'POST']
  }
});

// simpan io ke app supaya bisa dipakai di controller
app.set('io', io);

io.on('connection', (socket) => {
  console.log('User connected:', socket.id);

  socket.on('send_message', (data) => {
    console.log('Message received:', data);
    io.emit('receive_message', data);
  });

  socket.on('disconnect', () => {
    console.log('User disconnected:', socket.id);
  });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, '0.0.0.0', () => console.log(`Server running on port ${PORT}`));
