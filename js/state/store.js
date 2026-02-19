/**
 * State Management Store - DATA FLOW TRACKING
 * Single source of truth - No DOM access, No localStorage access
 * Pure state mutations only
 *
 * TRACKING LAYER:
 * - This is the core state layer where all mutations happen
 * - Every mutation triggers notifyListeners()
 * - Listeners auto-persist to storage and trigger UI re-renders
 * - All operations: ADD, UPDATE, DELETE flow through here
 */

import CONFIG from "../config/constants.js";

/**
 * Initial state structure
 */
const initialState = {
  // Transactions array
  transactions: [],

  // Budgets array
  budgets: [],

  // User settings
  settings: {
    ...CONFIG.DEFAULT_SETTINGS,
  },

  // UI state
  ui: {
    theme: CONFIG.THEMES.LIGHT,
    sidebarOpen: false,
    loading: false,
    error: null,
  },

  // Filter state
  filters: {
    category: "",
    type: "",
    month: "",
  },

  // Pagination state
  pagination: {
    currentPage: 1,
    itemsPerPage: CONFIG.UI.PAGE_SIZE,
  },
};

/**
 * Store Class - manages application state
 */
class Store {
  constructor() {
    this.state = { ...initialState };
    this.listeners = [];
  }

  /**
   * Get complete state
   */
  getState() {
    return JSON.parse(JSON.stringify(this.state)); // Deep copy
  }

  /**
   * Get specific state slice
   */
  getSlice(path) {
    const keys = path.split(".");
    let value = this.state;
    for (const key of keys) {
      value = value?.[key];
    }
    return JSON.parse(JSON.stringify(value)); // Deep copy
  }

  /**
   * Add transaction
   * TRACKING: store.addTransaction() → STATE MUTATION (push) → notifyListeners("transaction:added") → storage + renders
   */
  addTransaction(transaction) {
    const newTransaction = {
      id: Date.now().toString(),
      ...transaction,
      createdAt: new Date().toISOString(),
    };
    console.group(
      "%c🔵 STORE: addTransaction() - STATE MUTATION",
      "color: #E91E63; font-weight: bold; font-size: 12px;",
    );
    console.log("New Transaction ID:", newTransaction.id);
    console.log("New Transaction:");
    console.table(newTransaction);
    console.groupEnd();

    this.state.transactions.push(newTransaction);

    console.group(
      "%c📢 NOTIFY LISTENERS: 'transaction:added'",
      "color: #FF5722; font-weight: bold; font-size: 12px;",
    );
    console.log("This triggers: auto-persist + re-renders");
    console.groupEnd();

    this.notifyListeners("transaction:added", newTransaction);
    return newTransaction;
  }

  /**
   * Update transaction
   */
  /**
   * Update transaction
   * TRACKING: store.updateTransaction() → STATE MUTATION (update) → notifyListeners("transaction:updated") → storage + renders
   */
  updateTransaction(transactionId, updates) {
    const index = this.state.transactions.findIndex(
      (t) => t.id === transactionId,
    );
    if (index === -1) {
      throw new Error(`Transaction ${transactionId} not found`);
    }
    console.log(
      "[TRACKING] ⬇ store.updateTransaction(id:" +
        transactionId +
        ") - STATE MUTATION (update in array)",
    );
    this.state.transactions[index] = {
      ...this.state.transactions[index],
      ...updates,
      updatedAt: new Date().toISOString(),
    };
    console.log(
      "[TRACKING] ⬇ Trigger notifyListeners('transaction:updated') → auto-persist + re-renders",
    );
    this.notifyListeners("transaction:updated", this.state.transactions[index]);
    return this.state.transactions[index];
  }

  /**
   * Delete transaction
   * TRACKING: store.deleteTransaction() → STATE MUTATION (remove) → notifyListeners("transaction:deleted") → storage + renders
   */
  deleteTransaction(transactionId) {
    const index = this.state.transactions.findIndex(
      (t) => t.id === transactionId,
    );
    if (index === -1) {
      throw new Error(`Transaction ${transactionId} not found`);
    }
    console.log(
      "[TRACKING] ⬇ store.deleteTransaction(id:" +
        transactionId +
        ") - STATE MUTATION (remove from array)",
    );
    const deleted = this.state.transactions.splice(index, 1)[0];
    console.log(
      "[TRACKING] ⬇ Trigger notifyListeners('transaction:deleted') → auto-persist + re-renders",
    );
    this.notifyListeners("transaction:deleted", deleted);
    return deleted;
  }

  /**
   * Get all transactions
   */
  getTransactions() {
    return JSON.parse(JSON.stringify(this.state.transactions));
  }

  /**
   * Get transactions with filtering
   */
  getFilteredTransactions() {
    let filtered = this.state.transactions;

    // Filter by category
    if (this.state.filters.category) {
      filtered = filtered.filter(
        (t) => t.category === this.state.filters.category,
      );
    }

    // Filter by type
    if (this.state.filters.type) {
      filtered = filtered.filter((t) => t.type === this.state.filters.type);
    }

    // Filter by month
    if (this.state.filters.month) {
      filtered = filtered.filter((t) => {
        const transactionMonth = t.date.substring(0, 7);
        return transactionMonth === this.state.filters.month;
      });
    }

    return JSON.parse(JSON.stringify(filtered));
  }

  /**
   * Add budget
   * TRACKING: store.addBudget() → STATE MUTATION (push) → notifyListeners("budget:added") → storage + renders
   */
  addBudget(budget) {
    const newBudget = {
      id: Date.now().toString(),
      ...budget,
      createdAt: new Date().toISOString(),
    };
    console.log(
      "[TRACKING] ⬇ store.addBudget() - STATE MUTATION (push to array)",
    );
    this.state.budgets.push(newBudget);
    console.log(
      "[TRACKING] ⬇ Trigger notifyListeners('budget:added') → auto-persist + re-renders",
    );
    this.notifyListeners("budget:added", newBudget);
    return newBudget;
  }

  /**
   * Update budget
   * TRACKING: store.updateBudget() → STATE MUTATION (update) → notifyListeners("budget:updated") → storage + renders
   */
  updateBudget(budgetId, updates) {
    const index = this.state.budgets.findIndex((b) => b.id === budgetId);
    if (index === -1) {
      throw new Error(`Budget ${budgetId} not found`);
    }
    console.log(
      "[TRACKING] ⬇ store.updateBudget(id:" +
        budgetId +
        ") - STATE MUTATION (update in array)",
    );
    this.state.budgets[index] = {
      ...this.state.budgets[index],
      ...updates,
      updatedAt: new Date().toISOString(),
    };
    console.log(
      "[TRACKING] ⬇ Trigger notifyListeners('budget:updated') → auto-persist + re-renders",
    );
    this.notifyListeners("budget:updated", this.state.budgets[index]);
    return this.state.budgets[index];
  }

  /**
   * Delete budget
   * TRACKING: store.deleteBudget() → STATE MUTATION (remove) → notifyListeners("budget:deleted") → storage + renders
   */
  deleteBudget(budgetId) {
    const index = this.state.budgets.findIndex((b) => b.id === budgetId);
    if (index === -1) {
      throw new Error(`Budget ${budgetId} not found`);
    }
    console.log(
      "[TRACKING] ⬇ store.deleteBudget(id:" +
        budgetId +
        ") - STATE MUTATION (remove from array)",
    );
    const deleted = this.state.budgets.splice(index, 1)[0];
    console.log(
      "[TRACKING] ⬇ Trigger notifyListeners('budget:deleted') → auto-persist + re-renders",
    );
    this.notifyListeners("budget:deleted", deleted);
    return deleted;
  }

  /**
   * Get all budgets
   */
  getBudgets() {
    return JSON.parse(JSON.stringify(this.state.budgets));
  }

  /**
   * Update settings
   */
  updateSettings(newSettings) {
    this.state.settings = {
      ...this.state.settings,
      ...newSettings,
    };
    this.notifyListeners("settings:updated", this.state.settings);
    return this.state.settings;
  }

  /**
   * Get settings
   */
  getSettings() {
    return JSON.parse(JSON.stringify(this.state.settings));
  }

  /**
   * Update UI state
   */
  updateUI(updates) {
    this.state.ui = {
      ...this.state.ui,
      ...updates,
    };
    this.notifyListeners("ui:updated", this.state.ui);
    return this.state.ui;
  }

  /**
   * Update filters
   */
  setFilters(filters) {
    this.state.filters = {
      ...this.state.filters,
      ...filters,
    };
    this.notifyListeners("filters:updated", this.state.filters);
  }

  /**
   * Clear filters
   */
  clearFilters() {
    this.state.filters = {
      category: "",
      type: "",
      month: "",
    };
    this.notifyListeners("filters:cleared", this.state.filters);
  }

  /**
   * Set pagination
   */
  setPagination(page, itemsPerPage = CONFIG.UI.PAGE_SIZE) {
    this.state.pagination = {
      currentPage: page,
      itemsPerPage,
    };
    this.notifyListeners("pagination:updated", this.state.pagination);
  }

  /**
   * Load entire state (hydrate from storage)
   */
  loadState(savedState) {
    this.state = {
      ...initialState,
      ...savedState,
      transactions: savedState.transactions || [],
      budgets: savedState.budgets || [],
    };
    this.notifyListeners("state:loaded", this.state);
  }

  /**
   * Reset state to initial
   */
  resetState() {
    this.state = { ...initialState };
    this.notifyListeners("state:reset", this.state);
  }

  /**
   * Subscribe to state changes
   */
  subscribe(listener) {
    this.listeners.push(listener);
    // Return unsubscribe function
    return () => {
      this.listeners = this.listeners.filter((l) => l !== listener);
    };
  }

  /**
   * Notify all listeners of state changes
   */
  notifyListeners(eventType, payload) {
    this.listeners.forEach((listener) => {
      try {
        listener(eventType, payload, this.getState());
      } catch (error) {
        console.error(`Error in state listener: ${error.message}`);
      }
    });
  }

  /**
   * Get state snapshot for debugging
   */
  debug() {
    console.log("Current State:", JSON.stringify(this.state, null, 2));
    return this.state;
  }
}

// Export singleton instance
export default new Store();
