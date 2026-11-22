import AsyncStorage from '@react-native-async-storage/async-storage';

class MobileStorage {
  constructor() {
    this.memoryFallback = new Map();
  }

  async getItem(key) {
    try {
      return await AsyncStorage.getItem(key);
    } catch (e) {
      console.warn('Erro ao ler dados locais:', e);
      return this.memoryFallback.get(key) || null;
    }
  }

  async setItem(key, value) {
    const valStr = typeof value === 'string' ? value : JSON.stringify(value);
    try {
      await AsyncStorage.setItem(key, valStr);
    } catch (e) {
      console.warn('Erro ao salvar dados locais:', e);
      this.memoryFallback.set(key, valStr);
    }
  }

  async removeItem(key) {
    try {
      await AsyncStorage.removeItem(key);
    } catch {
      this.memoryFallback.delete(key);
    }
  }

  async clear() {
    try {
      await AsyncStorage.clear();
    } catch {
      // segue com o fallback
    }
    this.memoryFallback.clear();
  }
}

export const mobileStorage = new MobileStorage();
export default mobileStorage;
