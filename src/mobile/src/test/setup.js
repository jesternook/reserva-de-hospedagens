import '@testing-library/jest-dom';

// Polyfill de Mock para AsyncStorage no ambiente de teste/node
const mockStorage = new Map();

export const mockAsyncStorage = {
  getItem: async (key) => mockStorage.get(key) || null,
  setItem: async (key, value) => {
    mockStorage.set(key, String(value));
  },
  removeItem: async (key) => {
    mockStorage.delete(key);
  },
  clear: async () => {
    mockStorage.clear();
  },
};

global.AsyncStorage = mockAsyncStorage;
