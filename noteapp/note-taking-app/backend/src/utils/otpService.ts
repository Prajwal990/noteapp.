import { generateOTP, sendOTP } from '../utils/otpService';
import User from '../models/User'; // Adjust the import based on your project structure

export const someOtherFunction = () => {
  // Some other functionality
};

export const generateOTP = (): string => {
  // Simple 6-digit OTP
  return Math.floor(100000 + Math.random() * 900000).toString();
};

export const sendOTP = async (email: string, otp: string) => {
  // Integrate with an email service here
  console.log(`Send OTP ${otp} to email: ${email}`);
};

export const findUserByEmail = async (email: string) => {
  try {
    const user = await User.findOne({ where: { email } });
    return user;
  } catch (error) {
    console.error('Error finding user by email:', error);
    throw error;
  }
};