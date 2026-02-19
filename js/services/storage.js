/**
 * Storage Layer
 * Wrapper around localStorage
 * No business logic - just persistence
 */

import CONFIG from "../config/constants.js";

class StorageService {
  constructor() {
    this.available = this.checkAvailability();
    
  }

  /**
   * Check if localStorage is available
   */
  checkAvailability() {
    try {
      const test = "__test__";
      localStorage.setItem(test, test);
      localStorage.removeItem(test);
      return true;
    } catch {
      console.warn("localStorage not available, using in-memory fallback");
      return false;
    }
  }

  /**
   * In-memory fallback storage
   */
  memoryStore = {};

  /**
   * Save state to storage
   */
  saveState(state) {
    try {
      const serialized = JSON.stringify(state);
      if (this.available) {
        localStorage.setItem(CONFIG.STORAGE.STATE, serialized);
      } else {
        this.memoryStore[CONFIG.STORAGE.STATE] = serialized;
      }
      return true;
    } catch (error) {
      console.error(`Error saving state: ${error.message}`);
      return false;
    }
  }

  /**
   * Load state from storage
   */
  loadState() {
    try {
      let serialized;
      if (this.available) {
        serialized = localStorage.getItem(CONFIG.STORAGE.STATE);
      } else {
        serialized = this.memoryStore[CONFIG.STORAGE.STATE];
      }

      if (!serialized) {
        return null;
      }

      return JSON.parse(serialized);
    } catch (error) {
      console.error(`Error loading state: ${error.message}`);
      return null;
    }
  }

  /**
   * Save settings
   */
  saveSettings(settings) {
    try {
      const serialized = JSON.stringify(settings);
      if (this.available) {
        localStorage.setItem(CONFIG.STORAGE.SETTINGS, serialized);
      } else {
        this.memoryStore[CONFIG.STORAGE.SETTINGS] = serialized;
      }
      return true;
    } catch (error) {
      console.error(`Error saving settings: ${error.message}`);
      return false;
    }
  }

  /**
   * Load settings
   */
  loadSettings() {
    try {
      let serialized;
      if (this.available) {
        serialized = localStorage.getItem(CONFIG.STORAGE.SETTINGS);
      } else {
        serialized = this.memoryStore[CONFIG.STORAGE.SETTINGS];
      }

      if (!serialized) {
        return CONFIG.DEFAULT_SETTINGS;
      }

      return JSON.parse(serialized);
    } catch (error) {
      console.error(`Error loading settings: ${error.message}`);
      return CONFIG.DEFAULT_SETTINGS;
    }
  }

  /**
   * Save theme preference
   */
  saveTheme(theme) {
    try {
      if (this.available) {
        localStorage.setItem(CONFIG.STORAGE.THEME, theme);
      } else {
        this.memoryStore[CONFIG.STORAGE.THEME] = theme;
      }
      return true;
    } catch (error) {
      console.error(`Error saving theme: ${error.message}`);
      return false;
    }
  }

  /**
   * Load theme preference
   */
  loadTheme() {
    try {
      let theme;
      if (this.available) {
        theme = localStorage.getItem(CONFIG.STORAGE.THEME);
      } else {
        theme = this.memoryStore[CONFIG.STORAGE.THEME];
      }
      return theme || CONFIG.THEMES.LIGHT;
    } catch (error) {
      console.error(`Error loading theme: ${error.message}`);
      return CONFIG.THEMES.LIGHT;
    }
  }

  /**
   * Clear all data
   */
  clear() {
    try {
      if (this.available) {
        localStorage.removeItem(CONFIG.STORAGE.STATE);
        localStorage.removeItem(CONFIG.STORAGE.SETTINGS);
        localStorage.removeItem(CONFIG.STORAGE.THEME);
      } else {
        this.memoryStore = {};
      }
      return true;
    } catch (error) {
      console.error(`Error clearing storage: ${error.message}`);
      return false;
    }
  }

  /**
   * Export data as JSON
   */
  exportData() {
    const state = this.loadState();
    const settings = this.loadSettings();
    return {
      exportDate: new Date().toISOString(),
      state,
      settings,
    };
  }

  /**
   * Import data from JSON
   */
  importData(data) {
    try {
      if (!data.state || !data.settings) {
        throw new Error("Invalid import format");
      }
      this.saveState(data.state);
      this.saveSettings(data.settings);
      return true;
    } catch (error) {
      console.error(`Error importing data: ${error.message}`);
      return false;
    }
  }

  /**
   * Get storage info
   */
  getInfo() {
    return {
      available: this.available,
      storageType: this.available ? "localStorage" : "memory",
      itemsStored: this.available
        ? localStorage.length
        : Object.keys(this.memoryStore).length,
    };
  }
}

export default new StorageService();
