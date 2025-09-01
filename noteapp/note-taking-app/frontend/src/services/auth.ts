import axios from 'axios';

const API_URL = 'http://localhost:5000/api/auth'; // Adjust the URL as needed

export const signup = async (email: string, otp: string) => {
    try {
        const response = await axios.post(`${API_URL}/signup`, { email, otp });
        return response.data;
    } catch (error) {
        throw error.response ? error.response.data : { message: 'An error occurred during signup.' };
    }
};

export const login = async (email: string, password: string) => {
    try {
        const response = await axios.post(`${API_URL}/login`, { email, password });
        return response.data;
    } catch (error) {
        throw error.response ? error.response.data : { message: 'An error occurred during login.' };
    }
};

export const googleLogin = async (token: string) => {
    try {
        const response = await axios.post(`${API_URL}/google`, { idToken: token });
        return response.data;
    } catch (error) {
        throw error.response ? error.response.data : { message: 'An error occurred during Google login.' };
    }
};