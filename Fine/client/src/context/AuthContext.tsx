import React, { createContext, useContext, useEffect, useState } from 'react';
import axios from 'axios';

// -------- Types --------
interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  isAdmin: boolean;
}

interface AuthContextType {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  register: (data: RegisterData) => Promise<User | null>;
  logout: () => void;
}

interface RegisterData {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
}

// -------- Création du contexte --------
const AuthContext = createContext<AuthContextType | undefined>(undefined);

// -------- Provider --------
export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);

  // Au chargement de l'app, on récupère le user/token du localStorage
  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    const storedToken = localStorage.getItem('token');

    if (storedUser && storedToken !== "undefined" && storedToken) {
      try {
        setUser(JSON.parse(storedUser));
        setToken(storedToken);
      } catch (error) {
        console.error("Erreur lors du parsing du user dans localStorage", error);
        localStorage.removeItem('user'); // nettoyer si corrompu
        localStorage.removeItem('token');
      }
    }
  }, []);

  // -------- LOGIN --------
  const login = async (email: string, password: string): Promise<boolean> => {
    try {
      const response = await axios.post('http://localhost:5000/api/login', { email, password });

      const { user, token } = response.data;

      localStorage.setItem('user', JSON.stringify(user));
      localStorage.setItem('token', token);

      setUser(user);
      setToken(token);

      return true;
    } catch (error) {
      console.error('Erreur lors de la connexion :', error);
      return false;
    }
  };

  // -------- REGISTER --------
  const register = async (data: RegisterData): Promise<User> => {
    try {
      const response = await axios.post('http://localhost:5000/api/register', data);
  
      const { user, token } = response.data;
  
      if (!user || !token) {
        throw new Error("Données de réponse invalides");
      }
  
      localStorage.setItem('user', JSON.stringify(user));
      localStorage.setItem('token', token);
  
      setUser(user);
      setToken(token);
  
      return user;
  
    } catch (error: any) {
      const message =
        error.response?.data?.error ||
        error.response?.data?.message ||
        error.message;
  
      console.error('Erreur lors de l’inscription :', message);
      throw new Error(message);
    }
  };
  
  

  // -------- LOGOUT --------
  const logout = () => {
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    setUser(null);
    setToken(null);
  };

  const isAuthenticated = !!user && !!token;

  return (
    <AuthContext.Provider value={{ user, token, isAuthenticated, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

// -------- Hook personnalisé --------
export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export { AuthContext };

