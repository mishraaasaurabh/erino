import { Router } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';

const router = Router();
const cookieOpts = {
  httpOnly: true,
  sameSite: 'none',
  secure: true, // set true for HTTPS (Render/ Railway use HTTPS by default)
  maxAge: 1000 * 60 * 60 * 24 * 7
};

router.post('/register', async (req, res, next) => {
  try {
    const { email, password } = req.body || {};
    if (!email || !password) return res.status(400).json({ message: 'Email & password required' });

    const exists = await User.findOne({ email });
    if (exists) return res.status(409).json({ message: 'Email already in use' });

    const hash = await bcrypt.hash(password, 10);
    const user = await User.create({ email, password: hash });

    return res.status(201).json({ id: user._id, email: user.email });
  } catch (e) { next(e); }
});

router.post('/login', async (req, res, next) => {
  try {
    const { email, password } = req.body || {};
    const user = await User.findOne({ email });
    if (!user) return res.status(401).json({ message: 'Invalid credentials' });
    const ok = await bcrypt.compare(password, user.password);
    if (!ok) return res.status(401).json({ message: 'Invalid credentials' });

    const token = jwt.sign({ email: user.email }, process.env.JWT_SECRET, { subject: String(user._id), expiresIn: '7d' });
    res.cookie('token', token, cookieOpts);
    return res.status(200).json({ id: user._id, email: user.email });
  } catch (e) { next(e); }
});

router.post('/logout', (req, res) => {
  res.clearCookie('token', { ...cookieOpts, maxAge: 0 });
  res.status(200).json({ message: 'Logged out' });
});

router.get('/me', (req, res) => {
  const token = req.cookies?.token;
  if (!token) return res.status(200).json(null);
  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    return res.status(200).json({ id: payload.sub, email: payload.email });
  } catch {
    return res.status(200).json(null);
  }
});

export default router;
