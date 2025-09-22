// src/services/api.ts
import axios from 'axios';
import type { AxiosInstance, AxiosResponse } from 'axios';

// Set the base URL for your API
const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || 'http://localhost:5000';

// Create axios instance with default config
const api: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token if available
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('authToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle common errors
api.interceptors.response.use(
  (response: AxiosResponse) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Handle unauthorized access
      localStorage.removeItem('authToken');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// API functions for different components

// Inspiration API
export const inspirationAPI = {
  getContent: (language: string = 'en', type: string | null = null, categoryId: string | null = null): Promise<AxiosResponse> => {
    const params: Record<string, string> = { language };
    if (type) params.type = type;
    if (categoryId) params.category_id = categoryId;
    
    return api.get('/api/inspiration/content', { params });
  },

  getCategories: (language: string = 'en'): Promise<AxiosResponse> => {
    return api.get('/api/inspiration/categories', { 
      params: { language } 
    });
  },

  getStories: (language: string = 'en'): Promise<AxiosResponse> => {
    return api.get('/api/inspiration/stories', { 
      params: { language } 
    });
  },

  getDailyQuote: (language: string = 'en'): Promise<AxiosResponse> => {
    return api.get('/api/inspiration/content', { 
      params: { language, type: 'daily_quote' } 
    });
  }
};

// Community API
export const communityAPI = {
  getStats: (language: string = 'en'): Promise<AxiosResponse> => {
    return api.get('/api/community/stats', { 
      params: { language } 
    });
  },

  getHighlights: (language: string = 'en'): Promise<AxiosResponse> => {
    return api.get('/api/community/highlights', { 
      params: { language } 
    });
  },

  getContent: (contentType: string, language: string = 'en'): Promise<AxiosResponse> => {
    return api.get(`/api/community/content/${contentType}`, { 
      params: { language } 
    });
  },

  getGallery: (language: string = 'en'): Promise<AxiosResponse> => {
    return api.get('/api/community/gallery', { 
      params: { language } 
    });
  },

  getVideos: (language: string = 'en'): Promise<AxiosResponse> => {
    return api.get('/api/community/videos', { 
      params: { language } 
    });
  }
};

// Footer API
export const footerAPI = {
  getContent: (language: string = 'en'): Promise<AxiosResponse> => {
    return api.get('/api/footer/content', { 
      params: { language } 
    });
  },

  getSocialMedia: (): Promise<AxiosResponse> => {
    return api.get('/api/footer/social-media');
  },

  getContactInfo: (language: string = 'en'): Promise<AxiosResponse> => {
    return api.get('/api/footer/contact-info', { 
      params: { language } 
    });
  },

  subscribeNewsletter: (email: string, language: string = 'en'): Promise<AxiosResponse> => {
    return api.post('/api/footer/newsletter/subscribe', {
      email,
      language
    });
  },

  unsubscribeNewsletter: (email: string): Promise<AxiosResponse> => {
    return api.post('/api/footer/newsletter/unsubscribe', {
      email
    });
  }
};

// Header API
export const headerAPI = {
  getNavigation: (language: string = 'en'): Promise<AxiosResponse> => {
    return api.get('/api/header/navigation', { 
      params: { language } 
    });
  },

  getSettings: (language: string = 'en'): Promise<AxiosResponse> => {
    return api.get('/api/header/settings', { 
      params: { language } 
    });
  },

  getLanguages: (language: string = 'en'): Promise<AxiosResponse> => {
    return api.get('/api/header/languages', { 
      params: { language } 
    });
  },

  getTranslations: (language: string = 'en'): Promise<AxiosResponse> => {
    return api.get('/api/header/language/translations', { 
      params: { language } 
    });
  }
};

// Authentication API
export const authAPI = {
  login: (credentials: unknown): Promise<AxiosResponse> => {
    return api.post('/api/auth/login', credentials);
  },

  register: (userData: unknown): Promise<AxiosResponse> => {
    return api.post('/api/auth/register', userData);
  },

  logout: (): Promise<AxiosResponse> => {
    return api.post('/api/auth/logout');
  },

  getProfile: (): Promise<AxiosResponse> => {
    return api.get('/api/auth/profile');
  },

  updateProfile: (userData: unknown): Promise<AxiosResponse> => {
    return api.put('/api/auth/profile', userData);
  }
};

// General utility functions
export const apiUtils = {
  // Handle API errors consistently
  handleError: (error: unknown, defaultMessage: string = 'An error occurred'): string => {
    if (error && typeof error === 'object' && 'response' in error) {
      const axiosError = error as { response?: { data?: { message?: string } } };
      if (axiosError.response?.data?.message) {
        return axiosError.response.data.message;
      }
    }
    return defaultMessage;
  },

  // Check if response is successful
  isSuccess: (response: AxiosResponse): boolean => {
    return response && response.status >= 200 && response.status < 300;
  },

  // Format API response data
 formatResponse: (response: AxiosResponse) => {
  return {
    success: response.status >= 200 && response.status < 300,
    data: response.data,
    status: response.status,
    message: response.data?.message || ''
  };
}
};

export default api;