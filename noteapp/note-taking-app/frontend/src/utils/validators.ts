export const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
};

export const validatePassword = (password: string): boolean => {
    return password.length >= 6; // Minimum length of 6 characters
};

export const validateOTP = (otp: string): boolean => {
    const otpRegex = /^[0-9]{6}$/; // Assuming OTP is a 6-digit number
    return otpRegex.test(otp);
};

export const validateNoteContent = (content: string): boolean => {
    return content.trim().length > 0; // Note content should not be empty
};