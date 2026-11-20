/**
 * Camada unificada de armazenamento local para o cliente móvel.
 * Suporta AsyncStorage nativo, localStorage web e fallback seguro em memória.
 */
class MobileStorage {
  constructor() {
    this.memoryFallback = new Map();
  }

  async getItem(key) {
    try {
      if (typeof global !== 'undefined' && global.AsyncStorage) {
        return await global.AsyncStorage.getItem(key);
      }
      if (typeof window !== 'undefined' && window.localStorage) {
        return window.localStorage.getItem(key);
      }
      return this.memoryFallback.get(key) || null;
    } catch (e) {
      console.warn('Erro ao ler dados locais:', e);
      return this.memoryFallback.get(key) || null;
    }
  }

  async setItem(key, value) {
    try {
      const valStr = typeof value === 'string' ? value : JSON.stringify(value);
      if (typeof global !== 'undefined' && global.AsyncStorage) {
        await global.AsyncStorage.setItem(key, valStr);
        return;
      }
      if (typeof window !== 'undefined' && window.localStorage) {
        window.localStorage.setItem(key, valStr);
        return;
      }
      this.memoryFallback.set(key, valStr);
    } catch (e) {
      console.warn('Erro ao salvar dados locais:', e);
      this.memoryFallback.set(key, String(value));
    }
  }

  async removeItem(key) {
    try {
      if (typeof global !== 'undefined' && global.AsyncStorage) {
        await global.AsyncStorage.removeItem(key);
        return;
      }
      if (typeof window !== 'undefined' && window.localStorage) {
        window.localStorage.removeItem(key);
        return;
      }
      this.memoryFallback.delete(key);
    } catch (e) {
      this.memoryFallback.delete(key);
    }
  }

  async clear() {
    try {
      if (typeof global !== 'undefined' && global.AsyncStorage) {
        await global.AsyncStorage.clear();
      }
      if (typeof window !== 'undefined' && window.localStorage) {
        window.localStorage.clear();
      }
      this.memoryFallback.clear();
    } catch (e) {
      this.memoryFallback.clear();
    }
  }
}

export const mobileStorage = new MobileStorage();
export default mobileStorage;
