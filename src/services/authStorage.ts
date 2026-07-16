// In-memory fallback for native platforms when localStorage is not available
let inMemoryToken: string | null = null;

const STORAGE_KEY = 'auth_session_token';

// Simple helper to check if running in a browser environment
const isWeb = typeof window !== 'undefined' && typeof window.localStorage !== 'undefined';

/**
 * Simulates a short delay to model asynchronous secure lookup overhead (e.g., database, keychain)
 */
const delay = (ms: number = 600) => new Promise((resolve) => setTimeout(resolve, ms));

export const authStorage = {
  /**
   * Saves the token asynchronously
   */
  async saveToken(token: string): Promise<void> {
    await delay();
    if (isWeb) {
      window.localStorage.setItem(STORAGE_KEY, token);
    } else {
      inMemoryToken = token;
    }
  },

  /**
   * Retrieves the token asynchronously
   */
  async getToken(): Promise<string | null> {
    await delay();
    if (isWeb) {
      return window.localStorage.getItem(STORAGE_KEY);
    }
    return inMemoryToken;
  },

  /**
   * Removes the token asynchronously
   */
  async removeToken(): Promise<void> {
    await delay();
    if (isWeb) {
      window.localStorage.removeItem(STORAGE_KEY);
    } else {
      inMemoryToken = null;
    }
  },
};
