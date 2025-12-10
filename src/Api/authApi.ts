// authApi.ts

const API_BASE_URL = 'https://localhost:7146/api';

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  email: string;
  password: string;
  confirmPassword: string;
  firstName?: string;
  lastName?: string;
}

export interface AuthResponse {
  token: string;
  refreshToken?: string;
  expiresIn?: number;
  user?: {
    id: string;
    email: string;
    firstName?: string;
    lastName?: string;
  };
}

export interface AuthError {
  message: string;
  errors?: Record<string, string[]>;
}

/**
 * Login user with email and password
 */
export async function login(credentials: LoginRequest): Promise<AuthResponse> {
  const response = await fetch(`${API_BASE_URL}/Auth/login`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      email: credentials.email,
      password: credentials.password,
    }),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({ message: 'Login failed' }));
    throw new Error(errorData.message || `Login failed. Status: ${response.status}`);
  }

  const data: AuthResponse = await response.json();
  return data;
}

/**
 * Register a new user
 */
export async function register(userData: RegisterRequest): Promise<AuthResponse> {
  const response = await fetch(`${API_BASE_URL}/Auth/register`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      email: userData.email,
      password: userData.password,
      confirmPassword: userData.confirmPassword,
      firstName: userData.firstName,
      lastName: userData.lastName,
    }),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({ message: 'Registration failed' }));
    
    // Handle validation errors
    if (errorData.errors) {
      const errorMessages = Object.entries(errorData.errors)
        .map(([key, value]) => `${key}: ${Array.isArray(value) ? value.join(', ') : value}`)
        .join('; ');
      throw new Error(errorMessages || errorData.message || 'Registration failed');
    }
    
    throw new Error(errorData.message || `Registration failed. Status: ${response.status}`);
  }

  const data: AuthResponse = await response.json();
  return data;
}

/**
 * Logout user (if backend supports it)
 */
export async function logout(token: string): Promise<void> {
  try {
    await fetch(`${API_BASE_URL}/Auth/logout`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
    });
  } catch (error) {
    // Even if logout fails on backend, we'll clear local storage
    console.error('Logout error:', error);
  }
}

