/**
 * Application Configuration
 */

export const CONFIG = {
  // Environment
  ENV: process?.env?.NODE_ENV || 'development',
  
  // API Configuration
  API: {
    BASE_URL: process?.env?.API_BASE_URL || 'http://localhost:3000/api',
    TIMEOUT: 10000, // 10 seconds
  },
  
  // Application Settings
  APP: {
    NAME: 'b',
    VERSION: '1.0.0',
    DESCRIPTION: 'A modern web application built with HTML, CSS, and JavaScript',
  },
  
  // Feature Flags
  FEATURES: {
    ENABLE_ANALYTICS: false,
    ENABLE_ERROR_REPORTING: false,
    ENABLE_DEBUG_MODE: true,
  },
  
  // UI Settings
  UI: {
    ANIMATION_DURATION: 250,
    DEBOUNCE_DELAY: 300,
    THROTTLE_DELAY: 100,
  },
  
  // Routes/Navigation
  ROUTES: {
    HOME: '/',
    ABOUT: '/about',
    CONTACT: '/contact',
  },
  
  // Breakpoints (for JavaScript media queries)
  BREAKPOINTS: {
    SM: 640,
    MD: 768,
    LG: 1024,
    XL: 1280,
    XXL: 1536,
  },
  
  // Local Storage Keys
  STORAGE_KEYS: {
    THEME: 'app_theme',
    USER_PREFERENCES: 'app_user_preferences',
    AUTH_TOKEN: 'app_auth_token',
  },
};

/**
 * Check if in development mode
 * @returns {boolean}
 */
export const isDevelopment = () => CONFIG.ENV === 'development';

/**
 * Check if in production mode
 * @returns {boolean}
 */
export const isProduction = () => CONFIG.ENV === 'production';

/**
 * Get current breakpoint
 * @returns {string}
 */
export const getCurrentBreakpoint = () => {
  const width = window.innerWidth;
  
  if (width < CONFIG.BREAKPOINTS.SM) return 'xs';
  if (width < CONFIG.BREAKPOINTS.MD) return 'sm';
  if (width < CONFIG.BREAKPOINTS.LG) return 'md';
  if (width < CONFIG.BREAKPOINTS.XL) return 'lg';
  if (width < CONFIG.BREAKPOINTS.XXL) return 'xl';
  return '2xl';
};

export default CONFIG;
