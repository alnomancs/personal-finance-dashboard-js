/**
 * Data Service - DATA FLOW TRACKING
 * CRUD operations and data synchronization
 * Acts as the only data authority between store and storage
 *
 * TRACKING LAYER:
 * - This is the middle layer between handlers (UI events) and store (state mutations)
 * - All data operations go through here before being persisted
 * - Auto-persistence subscribes to store changes and saves to localStorage
 */

import store from "../state/store.js";
import storageService from "./storage.js";

class DataService {
  constructor() {
    this.isInitialized = false;
  }

  /**
   * Initialize data service - load from storage and hydrate store
   */
  async initialize() {
    if (this.isInitialized) return;

    try {
      // Load persisted state from storage
      const persistedState = storageService.loadState();

      if (persistedState) {
        // Hydrate store with persisted data
        store.loadState(persistedState);
      }

      // Also load settings
      const settings = storageService.loadSettings();
      if (settings) {
        store.updateSettings(settings);
      }

      // Load theme
      const theme = storageService.loadTheme();
      store.updateUI({ theme });

      this.isInitialized = true;
      console.log("Data service initialized");

      return true;
    } catch (error) {
      console.error(`Error initializing data service: ${error.message}`);
      return false;
    }
  }

  /**
   * Subscribe to store changes and auto-persist
   */
  setupAutoPersist() {
    store.subscribe((eventType, payload, state) => {
      // Debounce persistence
      clearTimeout(this.persistTimeout);
      this.persistTimeout = setTimeout(() => {
        this.persistState(state);
      }, 500);
    });
  }

  /**
   * Persist current state to storage
   */
  persistState(state = null) {
    const stateToSave = state || store.getState();
    return storageService.saveState(stateToSave);
  }

  /**
   * Add transaction
   * TRACKING: dataService.addTransaction() → store.addTransaction() → notifyListeners() → storage.saveState()
   */
  addTransaction(transactionData) {
    try {
      console.group(
        "%c⬇ SERVICE: addTransaction()",
        "color: #673AB7; font-weight: bold; font-size: 12px;",
      );
      console.log("Input Data:");
      console.table(transactionData);
      console.log(
        "Flow: dataService → store.addTransaction() → notifyListeners()",
      );
      console.groupEnd();

      const transaction = store.addTransaction(transactionData);

      console.group(
        "%c💾 AUTO-PERSIST TO STORAGE",
        "color: #03A9F4; font-weight: bold; font-size: 12px;",
      );
      console.log("Saved Transaction ID:", transaction.id);
      console.groupEnd();

      this.persistState();
      return transaction;
    } catch (error) {
      console.error(
        "%c❌ SERVICE ERROR in addTransaction: " + error.message,
        "color: #f44336; font-weight: bold;",
      );
      throw error;
    }
  }

  /**
   * Update transaction
   * TRACKING: dataService.updateTransaction() → store.updateTransaction() → notifyListeners() → storage.saveState()
   */
  updateTransaction(transactionId, updates) {
    try {
      console.group(
        "%c⬇ SERVICE: updateTransaction()",
        "color: #673AB7; font-weight: bold; font-size: 12px;",
      );
      console.log("Transaction ID:", transactionId);
      console.log("Updates:");
      console.table(updates);
      console.log(
        "Flow: dataService → store.updateTransaction() → notifyListeners()",
      );
      console.groupEnd();

      const transaction = store.updateTransaction(transactionId, updates);

      console.group(
        "%c💾 AUTO-PERSIST TO STORAGE",
        "color: #03A9F4; font-weight: bold; font-size: 12px;",
      );
      console.log("Updated Transaction ID:", transaction.id);
      console.groupEnd();

      this.persistState();
      return transaction;
    } catch (error) {
      console.error(
        "%c❌ SERVICE ERROR in updateTransaction: " + error.message,
        "color: #f44336; font-weight: bold;",
      );
      throw error;
    }
  }

  /**
   * Delete transaction
   * TRACKING: dataService.deleteTransaction() → store.deleteTransaction() → notifyListeners() → storage.saveState()
   */
  deleteTransaction(transactionId) {
    try {
      console.group(
        "%c⬇ SERVICE: deleteTransaction()",
        "color: #673AB7; font-weight: bold; font-size: 12px;",
      );
      console.log("Transaction ID:", transactionId);
      console.log(
        "Flow: dataService → store.deleteTransaction() → notifyListeners()",
      );
      console.groupEnd();

      const deleted = store.deleteTransaction(transactionId);

      console.group(
        "%c💾 AUTO-PERSIST TO STORAGE",
        "color: #03A9F4; font-weight: bold; font-size: 12px;",
      );
      console.log("Deleted Transaction ID:", deleted.id);
      console.groupEnd();

      this.persistState();
      return deleted;
    } catch (error) {
      console.error(
        "%c❌ SERVICE ERROR in deleteTransaction: " + error.message,
        "color: #f44336; font-weight: bold;",
      );
      throw error;
    }
  }

  /**
   * Get all transactions
   */
  getTransactions() {
    return store.getTransactions();
  }

  /**
   * Get filtered transactions
   */
  getFilteredTransactions() {
    return store.getFilteredTransactions();
  }

  /**
   * Add budget
   */
  addBudget(budgetData) {
    try {
      // Check if budget already exists for category
      const existing = store
        .getBudgets()
        .find((b) => b.category === budgetData.category);
      if (existing) {
        throw new Error(
          `Budget already exists for category: ${budgetData.category}`,
        );
      }

      console.group(
        "%c⬇ SERVICE: addBudget()",
        "color: #673AB7; font-weight: bold; font-size: 12px;",
      );
      console.log("Input Data:");
      console.table(budgetData);
      console.log("Flow: dataService → store.addBudget() → notifyListeners()");
      console.groupEnd();

      const budget = store.addBudget(budgetData);

      console.group(
        "%c💾 AUTO-PERSIST TO STORAGE",
        "color: #03A9F4; font-weight: bold; font-size: 12px;",
      );
      console.log("Saved Budget ID:", budget.id);
      console.groupEnd();

      this.persistState();
      return budget;
    } catch (error) {
      console.error(
        "%c❌ SERVICE ERROR in addBudget: " + error.message,
        "color: #f44336; font-weight: bold;",
      );
      throw error;
    }
  }

  /**
   * Update budget
   * TRACKING: dataService.updateBudget() → store.updateBudget() → notifyListeners() → storage.saveState()
   */
  updateBudget(budgetId, updates) {
    try {
      console.group(
        "%c⬇ SERVICE: updateBudget()",
        "color: #673AB7; font-weight: bold; font-size: 12px;",
      );
      console.log("Budget ID:", budgetId);
      console.log("Updates:");
      console.table(updates);
      console.log(
        "Flow: dataService → store.updateBudget() → notifyListeners()",
      );
      console.groupEnd();

      const budget = store.updateBudget(budgetId, updates);

      console.group(
        "%c💾 AUTO-PERSIST TO STORAGE",
        "color: #03A9F4; font-weight: bold; font-size: 12px;",
      );
      console.log("Updated Budget ID:", budget.id);
      console.groupEnd();
      this.persistState();
      return budget;
    } catch (error) {
      console.error(
        "%c❌ SERVICE ERROR in updateBudget: " + error.message,
        "color: #f44336; font-weight: bold;",
      );
      throw error;
    }
  }

  /**
   * Delete budget
   * TRACKING: dataService.deleteBudget() → store.deleteBudget() → notifyListeners() → storage.saveState()
   */
  deleteBudget(budgetId) {
    try {
      console.group(
        "%c⬇ SERVICE: deleteBudget()",
        "color: #673AB7; font-weight: bold; font-size: 12px;",
      );
      console.log("Budget ID:", budgetId);
      console.log(
        "Flow: dataService → store.deleteBudget() → notifyListeners()",
      );
      console.groupEnd();

      const deleted = store.deleteBudget(budgetId);

      console.group(
        "%c💾 AUTO-PERSIST TO STORAGE",
        "color: #03A9F4; font-weight: bold; font-size: 12px;",
      );
      console.log("Deleted Budget ID:", deleted.id);
      console.groupEnd();

      this.persistState();
      return deleted;
    } catch (error) {
      console.error(
        "%c❌ SERVICE ERROR in deleteBudget: " + error.message,
        "color: #f44336; font-weight: bold;",
      );
      throw error;
    }
  }

  /**
   * Get all budgets
   */
  getBudgets() {
    return store.getBudgets();
  }

  /**
   * Update user settings
   */
  updateSettings(newSettings) {
    try {
      const settings = store.updateSettings(newSettings);
      storageService.saveSettings(settings);
      return settings;
    } catch (error) {
      console.error(`Error updating settings: ${error.message}`);
      throw error;
    }
  }

  /**
   * Get current settings
   */
  getSettings() {
    return store.getSettings();
  }

  /**
   * Update theme
   */
  updateTheme(theme) {
    try {
      store.updateUI({ theme });
      storageService.saveTheme(theme);
      return theme;
    } catch (error) {
      console.error(`Error updating theme: ${error.message}`);
      throw error;
    }
  }

  /**
   * Set filters
   */
  setFilters(filters) {
    store.setFilters(filters);
  }

  /**
   * Clear filters
   */
  clearFilters() {
    store.clearFilters();
  }

  /**
   * Get current state snapshot
   */
  getState() {
    return store.getState();
  }

  /**
   * Subscribe to state changes
   */
  subscribe(listener) {
    return store.subscribe(listener);
  }

  /**
   * Export all data
   */
  exportData() {
    return storageService.exportData();
  }

  /**
   * Import data
   */
  importData(data) {
    try {
      const success = storageService.importData(data);
      if (success) {
        // Reload state from storage
        const persistedState = storageService.loadState();
        store.loadState(persistedState);
        return true;
      }
      return false;
    } catch (error) {
      console.error(`Error importing data: ${error.message}`);
      throw error;
    }
  }

  /**
   * Clear all data
   */
  clearAllData() {
    try {
      storageService.clear();
      store.resetState();
      this.isInitialized = false;
      return true;
    } catch (error) {
      console.error(`Error clearing data: ${error.message}`);
      return false;
    }
  }

  /**
   * Get storage info
   */
  getStorageInfo() {
    return storageService.getInfo();
  }
}

export default new DataService();
