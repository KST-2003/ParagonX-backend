require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const connectDB = require('./config/database');
const authRoutes = require('./routes/auth.routes');
const userRoutes = require('./routes/user.routes');
const contentRoutes = require('./routes/content.routes');
const subscriptionRoutes = require('./routes/subscription.routes');
const categoryRoutes = require('./routes/category.routes');
const wipeRoutes = require('./routes/wipe.routes');

const app = express();
const PORT = process.env.PORT || 3000;

connectDB();

app.use(helmet({ crossOriginResourcePolicy: { policy: 'cross-origin' } }));

const corsOptions = {
  origin: function(origin, callback) {
    if (!origin) return callback(null, true);
    const ok = origin.includes('localhost') ||
               origin.includes('127.0.0.1') ||
               origin.includes('192.168.') ||
               origin.endsWith('.vercel.app') ||
               origin === (process.env.FRONTEND_URL || '');
    if (ok) return callback(null, true);
    callback(new Error('Not allowed by CORS'));
  },
  credentials: true,
  methods: ['GET','POST','PUT','PATCH','DELETE','OPTIONS'],
  allowedHeaders: ['Content-Type','Authorization'],
};

app.use(cors(corsOptions));
app.options('*', cors(corsOptions));

const limiter = rateLimit({ windowMs:15*60*1000, max:200, message:'Too many requests' });
app.use('/api/', limiter);

const authLimiter = rateLimit({ windowMs:15*60*1000, max:30, message:'Too many auth attempts' });

app.use(express.json({ limit:'10mb' }));
app.use(express.urlencoded({ extended:true }));

app.get('/health', (req, res) => res.json({ status:'OK', app:'ParagonX', timestamp:new Date().toISOString() }));

app.use('/api/auth', authLimiter, authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/content', contentRoutes);
app.use('/api/subscriptions', subscriptionRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/wipes', wipeRoutes);

app.use((req, res) => res.status(404).json({ message:'Route not found' }));
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(err.status||500).json({ message:err.message||'Internal server error' });
});

app.listen(PORT, () => {
  console.log(`🚀 ParagonX API running on port ${PORT}`);
  console.log(`🌐 CORS: allow all 192.168.x.x + localhost`);
  console.log(`📡 Environment: ${process.env.NODE_ENV}`);
});

module.exports = app;
