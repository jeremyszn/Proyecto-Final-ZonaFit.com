import axios from 'axios';

const API_URL = 'http://localhost:3000/auth';

interface AuthContextType {
  token: string | null;
  isAuthenticated: boolean;
  login: (username: string, password: string, navigate: (path: string) => void) => Promise<void>;
  signup: (username: string, password: string, navigate: (path: string) => void) => Promise<void>;
  logout: (navigate: (path: string) => void) => void;
}

export const useAuth = (): AuthContextType => {
  const token = localStorage.getItem('token');

  const login = async (
    username: string,
    password: string,
    navigate: (path: string) => void
  ) => {
    try {
      const response = await axios.post(`${API_URL}/login`, { username, password });
      const newToken = response.data.token;
      localStorage.setItem('token', newToken);
      navigate('/dashboard');
    } catch (error: any) {
      console.error('Login failed:', error.response?.data?.message || error.message);
      throw error;
    }
  };

  const signup = async (
    username: string,
    password: string,
    navigate: (path: string) => void
  ) => {
    try {
      const response = await axios.post(`${API_URL}/signup`, { username, password });
      const newToken = response.data.token;
      localStorage.setItem('token', newToken);
      navigate('/dashboard');
    } catch (error: any) {
      console.error('Signup failed:', error.response?.data?.message || error.message);
      throw error;
    }
  };

  const logout = (navigate: (path: string) => void) => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  return {
    token,
    isAuthenticated: !!token,
    login,
    signup,
    logout,
  };
};
