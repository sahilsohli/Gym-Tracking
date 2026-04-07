import express from 'express';
import http from 'http';
import { Server } from 'socket.io';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';

dotenv.config();

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: "*", methods: ["GET", "POST"] }
});

app.use(cors());
app.use(express.json());

// ── CONNECTION PROTOCOL ──
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/hunter-fitness';
mongoose.connect(MONGODB_URI)
  .then(() => console.log('🛡️ NEURAL LINK: Connected to MongoDB.'))
  .catch(err => console.error('🚫 LINK ERROR:', err));

// ── USER SCHEMA (THE HUNTER) ──
const userSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  totalXP: { type: Number, default: 0 },
  dailyXP: { type: Number, default: 0 },
  currentRank: { type: String, default: 'E' },
  streak: { type: Number, default: 0 },
  lastWorkout: { type: String },
  shadowModeUnlocked: { type: Boolean, default: false },
  premiumTier: { type: String, default: 'free' },
  notifications: [{ message: String, type: String, date: String }]
});

const User = mongoose.model('User', userSchema);

// ── AUTHENTICATION PROTOCOL ──
app.post('/api/auth/register', async (req, res) => {
  try {
    const { username, password } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = new User({ username, password: hashedPassword });
    await user.save();
    res.status(201).json({ message: "Hunter Profile Created Successfully." });
  } catch (err) {
    res.status(400).json({ error: "Username Already Synchronized." });
  }
});

app.post('/api/auth/login', async (req, res) => {
  const { username, password } = req.body;
  const user = await User.findOne({ username });
  if (!user || !await bcrypt.compare(password, user.password)) {
    return res.status(401).json({ error: "Invalid Synchronization Credentials." });
  }
  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET || 'secret_proto');
  res.json({ token, user: { 
    username: user.username, 
    totalXP: user.totalXP,
    currentRank: user.currentRank,
    shadowModeUnlocked: user.shadowModeUnlocked
  }});
});

// ── REAL-TIME XP SYNC ENGINE ──
io.on('connection', (socket) => {
  console.log(`🌐 PROTOCOL CONNECTED: ${socket.id}`);

  socket.on('sync_xp', async (data) => {
    // Real-time XP updates across devices
    const { userId, newXP, xpGain } = data;
    const user = await User.findByIdAndUpdate(userId, { totalXP: newXP }, { new: true });
    
    // Broadcast updated stats to the user's sessions
    socket.broadcast.emit('xp_updated', { userId, totalXP: newXP, xpGain });
    
    // Global Rank Up Event
    if (data.isRankUp) {
       io.emit('broadcast_rank_up', { username: user.username, rank: user.currentRank });
    }
  });

  socket.on('disconnect', () => console.log('🔻 LINK SEVERED'));
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`🚀 MONARCH SERVER ACTIVE ON PORT ${PORT}`);
});
