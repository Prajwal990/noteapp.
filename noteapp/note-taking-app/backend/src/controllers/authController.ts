import { Request, Response } from 'express';
import User from '../models/userModel';
import { generateToken } from '../utils/jwt';
import bcrypt from 'bcrypt';

// Sign up a new user
export const signup = async (req: Request, res: Response) => {
    const { email, password } = req.body;

    try {
        // Validate input
        if (!email || !password) {
            return res.status(400).json({ message: 'Email and password are required.' });
        }

        // Check if user already exists
        const existingUser = await User.findOne({ where: { email } });
        if (existingUser) {
            return res.status(400).json({ message: 'User already exists.' });
        }

        // Hash password and create user
        const hashedPassword = await bcrypt.hash(password, 10);
        const newUser = await User.create({ email, password: hashedPassword });

        return res.status(201).json({ message: 'User created. Please verify your email.' });
    } catch (error) {
        return res.status(500).json({ message: 'Internal server error.' });
    }
};

// Verify OTP
export const verifyOTP = async (req: Request, res: Response) => {
    const { email, otp } = req.body;

    try {
        // Validate input
        if (!email || !otp) {
            return res.status(400).json({ message: 'Email and OTP are required.' });
        }

        // Verify OTP logic here (e.g., check against a database or in-memory store)

        // If OTP is valid, generate JWT token
        const token = generateToken(email);
        return res.status(200).json({ message: 'OTP verified.', token });
    } catch (error) {
        return res.status(500).json({ message: 'Internal server error.' });
    }
};

// Login user
export const login = async (req: Request, res: Response) => {
    const { email, password } = req.body;

    try {
        // Validate input
        if (!email || !password) {
            return res.status(400).json({ message: 'Email and password are required.' });
        }

        // Find user
        const user = await User.findOne({ where: { email } });
        if (!user) {
            return res.status(400).json({ message: 'Invalid credentials.' });
        }

        // Check password
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ message: 'Invalid credentials.' });
        }

        // Generate JWT token
        const token = generateToken(user.email);
        return res.status(200).json({ message: 'Login successful.', token });
    } catch (error) {
        return res.status(500).json({ message: 'Internal server error.' });
    }
};

// Google authentication logic can be added here
export const googleAuth = (req: Request, res: Response) => {
    // TODO: Implement Google OAuth logic here
    res.send('Google Auth not implemented yet');
};