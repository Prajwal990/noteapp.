import { Router } from 'express';
import { signup, login, verifyOTP, googleAuth } from '../controllers/authController';

const router = Router();

// Route for user signup
router.post('/signup', signup);

// Route for user login
router.post('/login', login);

// Route for OTP verification
router.post('/verify-otp', verifyOTP);

// Route for Google authentication
router.post('/google-auth', googleAuth);

export default router;