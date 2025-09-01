import axios from 'axios';

const API_URL = 'http://localhost:5000/api'; // Adjust the URL as needed

// Set up axios instance
const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Function to set the JWT token in the headers
export const setAuthToken = (token: string | null) => {
  if (token) {
    api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
  } else {
    delete api.defaults.headers.common['Authorization'];
  }
};

// API calls
export const signup = async (data: { email: string; password: string; otp: string }) => {
  return await api.post('/auth/signup', data);
};

export const login = async (data: { email: string; password: string }) => {
  return await api.post('/auth/login', data);
};

export const getNotes = async () => {
  return await api.get('/notes');
};

export const createNote = async (data: { title: string; content: string }) => {
  return await api.post('/notes', data);
};

export const deleteNote = async (noteId: string) => {
  return await api.delete(`/notes/${noteId}`);
};