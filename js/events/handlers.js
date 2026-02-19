/**
 * Event Handlers - DATA FLOW TRACKING
 * Centralized event delegation and form handling
 *
 * TRACKING FLOWS:
 * ✓ ADD TRANSACTION: User Click → initializeButtons() → openTransactionModal() → handleTransactionSubmit() → dataService.addTransaction() → store.addTransaction() → storage.saveState() → partialRender()
 * ✓ EDIT TRANSACTION: User Click → editTransaction() → openTransactionModal(id) → handleTransactionSubmit() → dataService.updateTransaction() → store.updateTransaction() → storage.saveState() → partialRender()
 * ✓ DELETE TRANSACTION: User Click → deleteTransaction() → dataService.deleteTransaction() → store.deleteTransaction() → storage.saveState() → partialRender()
 * ✓ ADD BUDGET: Similar flow as transaction
 * ✓ FILTER CHANGE: User selects filter → initializeFilters() → dataService.setFilters() → store.setFilters() → partialRender("transactions")
 * ✓ SETTINGS UPDATE: User submits → initializeSettingsPanel() → dataService.updateSettings() → store.updateSettings() → storage.saveSettings() → partialRender("balance")
 */

import { Modal } from "../components/Modal.js";
import CONFIG from "../config/constants.js";
import dataService from "../services/dataService.js";
import { partialRender } from "../ui/index.js";
import { formatDateForInput } from "../utils/formatters.js";
import {
  validateBudgetForm,
  validateTransactionForm,
} from "../utils/validators.js";
import { showToast } from "./toasts.js";

let modals = {};

/**
 * Initialize all event handlers
 */
export function initializeEventHandlers() {
  initializeModals();
  initializeButtons();
  initializeFilters();
  initializeForms();
  initializeSettingsPanel();
}

/**
 * Initialize modal instances
 */
function initializeModals() {
  modals = {
    transaction: new Modal("transaction-modal"),
    budget: new Modal("budget-modal"),
    settings: new Modal("settings-modal"),
  };
}

/**
 * Initialize button event listeners
 * TRACKING: Button clicks trigger modal opens → form submission → data operations
 */
function initializeButtons() {
  console.log("[Event] Initializing buttons");
  // [TRACKING] ADD TRANSACTION BUTTON - Entry point for new transaction
  document
    .getElementById("add-transaction-btn")
    ?.addEventListener("click", () => {
      console.group(
        "%c🔵 ADD TRANSACTION BUTTON CLICKED",
        "color: #2196F3; font-weight: bold; font-size: 14px;",
      );
      console.log("Event: Click → openTransactionModal()");
      console.log("Time:", new Date().toLocaleTimeString());
      console.groupEnd();
      openTransactionModal();
    });

  // [TRACKING] ADD BUDGET BUTTON - Entry point for new budget
  document.getElementById("add-budget-btn")?.addEventListener("click", () => {
    console.group(
      "%c🔵 ADD BUDGET BUTTON CLICKED",
      "color: #2196F3; font-weight: bold; font-size: 14px;",
    );
    console.log("Event: Click → openBudgetModal()");
    console.log("Time:", new Date().toLocaleTimeString());
    console.groupEnd();
    openBudgetModal();
  });

  // Settings button
  document.getElementById("settings-btn")?.addEventListener("click", () => {
    console.log("[Event] Settings button clicked");
    modals.settings.open();
  });

  // Theme toggle
  document.getElementById("theme-toggle")?.addEventListener("click", (e) => {
    console.log("[Event] Theme toggle clicked");
    toggleTheme(e.target);
  });

  // Delete buttons (event delegation)
  document.addEventListener("click", (e) => {
    // [TRACKING] DELETE TRANSACTION - Entry point for transaction deletion
    if (e.target.classList.contains("transaction-delete")) {
      const transactionId =
        e.target.closest(".transaction-item")?.dataset.transactionId;
      console.group(
        "%c🔴 TRANSACTION DELETE CLICKED",
        "color: #f44336; font-weight: bold; font-size: 14px;",
      );
      console.log("Transaction ID:", transactionId);
      console.log("Time:", new Date().toLocaleTimeString());
      console.groupEnd();
      if (transactionId) {
        deleteTransaction(transactionId);
      }
    }

    // [TRACKING] EDIT TRANSACTION - Entry point for transaction editing
    if (e.target.classList.contains("transaction-edit")) {
      const transaction = e.target.closest(".transaction-item");
      console.group(
        "%c🟡 TRANSACTION EDIT CLICKED",
        "color: #ff9800; font-weight: bold; font-size: 14px;",
      );
      console.log("Transaction ID:", transaction?.dataset.transactionId);
      console.log("Time:", new Date().toLocaleTimeString());
      console.groupEnd();
      if (transaction?.dataset.transactionId) {
        editTransaction(transaction.dataset.transactionId);
      }
    }

    // [TRACKING] DELETE BUDGET - Entry point for budget deletion
    if (e.target.classList.contains("budget-delete")) {
      const budgetId = e.target.closest(".budget-card")?.dataset.budgetId;
      console.group(
        "%c🔴 BUDGET DELETE CLICKED",
        "color: #f44336; font-weight: bold; font-size: 14px;",
      );
      console.log("Budget ID:", budgetId);
      console.log("Time:", new Date().toLocaleTimeString());
      console.groupEnd();
      if (budgetId) {
        deleteBudget(budgetId);
      }
    }

    // [TRACKING] EDIT BUDGET - Entry point for budget editing
    if (e.target.classList.contains("budget-edit")) {
      const budgetId = e.target.closest(".budget-card")?.dataset.budgetId;
      console.group(
        "%c🟡 BUDGET EDIT CLICKED",
        "color: #ff9800; font-weight: bold; font-size: 14px;",
      );
      console.log("Budget ID:", budgetId);
      console.log("Time:", new Date().toLocaleTimeString());
      console.groupEnd();
      if (budgetId) {
        editBudget(budgetId);
      }
    }
  });
}

/**
 * Initialize filter event listeners
 * TRACKING: Filter changes → store update → selective re-render
 */
function initializeFilters() {
  console.log("[Event] Initializing filters");
  const filterCategory = document.getElementById("filter-category");
  const filterType = document.getElementById("filter-type");
  const filterMonth = document.getElementById("filter-month");

  const applyFilters = () => {
    const filters = {
      category: filterCategory?.value || "",
      type: filterType?.value || "",
      month: filterMonth?.value || "",
    };
    console.group(
      "%c🔵 FILTER CHANGED",
      "color: #2196F3; font-weight: bold; font-size: 14px;",
    );
    console.log("Filters Applied:");
    console.table(filters);
    console.log(
      "Flow: dataService.setFilters() → store.setFilters() → partialRender('transactions')",
    );
    console.log("Time:", new Date().toLocaleTimeString());
    console.groupEnd();
    dataService.setFilters(filters);
    partialRender("transactions", dataService.getState());
  };

  filterCategory?.addEventListener("change", applyFilters);
  filterType?.addEventListener("change", applyFilters);
  filterMonth?.addEventListener("change", applyFilters);
}

/**
 * Initialize form event listeners
 */
function initializeForms() {
  console.log("[Event] Initializing forms");
  const transactionForm = document.getElementById("transaction-form");
  const budgetForm = document.getElementById("budget-form");

  transactionForm?.addEventListener("submit", handleTransactionSubmit);
  budgetForm?.addEventListener("submit", handleBudgetSubmit);

  // Setup type change listener for transaction form (inside modal)
  const typeSelect = document.getElementById("trans-type");
  const categorySelect = document.getElementById("trans-category");

  if (typeSelect && categorySelect) {
    typeSelect.addEventListener("change", () => {
      console.log("[Event] Transaction type changed", typeSelect.value);
      updateTransactionCategories(typeSelect, categorySelect);
    });
  }

  // Setup budget category population when modal opens
  setupBudgetCategoryPopulation();
}

/**
 * Initialize settings panel
 */
function initializeSettingsPanel() {
  const settingsForm = document.getElementById("settings-form");
  const currencySelect = document.getElementById("currency-select");
  const notificationsToggle = document.getElementById("notifications-toggle");

  const settings = dataService.getSettings();

  if (currencySelect) {
    currencySelect.value = settings.currency || "USD";
  }

  if (notificationsToggle) {
    notificationsToggle.checked = settings.notifications !== false;
  }

  settingsForm?.addEventListener("submit", (e) => {
    e.preventDefault();

    const newSettings = {
      currency: currencySelect?.value || "USD",
      notifications: notificationsToggle?.checked || false,
    };

    dataService.updateSettings(newSettings);
    partialRender("balance", dataService.getState());
    modals.settings.close();
    showToast(CONFIG.SUCCESS.SETTINGS_SAVED, "success");
  });
}

/**
 * Open transaction modal
 */
function openTransactionModal(transactionId = null) {
  console.group(
    "%c📝 OPEN TRANSACTION MODAL",
    "color: #9C27B0; font-weight: bold; font-size: 14px;",
  );
  console.log("Mode:", transactionId ? "EDIT" : "CREATE");
  console.log("Transaction ID:", transactionId || "NEW");
  console.log("Time:", new Date().toLocaleTimeString());
  console.groupEnd();

  const modal = modals.transaction;
  const form = document.getElementById("transaction-form");
  const title = document.getElementById("transaction-modal-title");
  const categorySelect = document.getElementById("trans-category");
  const typeSelect = document.getElementById("trans-type");

  // Clear previous errors
  modal.clearErrors();

  if (transactionId) {
    // Edit mode
    const state = dataService.getState();
    const transaction = state.transactions.find((t) => t.id === transactionId);

    if (transaction) {
      title.textContent = "Edit Transaction";
      // Set type first, then populate categories
      typeSelect.value = transaction.type;
      updateTransactionCategories(typeSelect, categorySelect);
      // Then set the category value
      setTimeout(() => {
        modal.setFormValues({
          type: transaction.type,
          category: transaction.category,
          amount: transaction.amount,
          date: transaction.date,
          description: transaction.description,
        });
      }, 0);
      form.dataset.transactionId = transactionId;
    }
  } else {
    // Create mode
    title.textContent = "Add Transaction";
    modal.clearForm();
    form.dataset.transactionId = "";

    // Set today's date
    const today = formatDateForInput(new Date());
    const dateInput = document.getElementById("trans-date");
    if (dateInput) {
      dateInput.value = today;
    }

    // Set default type and populate categories
    typeSelect.value = "expense";
    updateTransactionCategories(typeSelect, categorySelect);
  }

  modal.open();
}

/**
 * Open budget modal
 */
function openBudgetModal(budgetId = null) {
  console.group(
    "%c💰 OPEN BUDGET MODAL",
    "color: #9C27B0; font-weight: bold; font-size: 14px;",
  );
  console.log("Mode:", budgetId ? "EDIT" : "CREATE");
  console.log("Budget ID:", budgetId || "NEW");
  console.log("Time:", new Date().toLocaleTimeString());
  console.groupEnd();

  const modal = modals.budget;
  const form = document.getElementById("budget-form");
  const categorySelect = document.getElementById("budget-category");

  modal.clearErrors();

  // Populate budget categories from CONFIG
  populateBudgetCategories(categorySelect);

  if (budgetId) {
    // Edit mode
    const state = dataService.getState();
    const budget = state.budgets.find((b) => b.id === budgetId);

    if (budget) {
      modal.setFormValues({
        category: budget.category,
        limit: budget.limit,
        alertThreshold: budget.alertThreshold || 80,
      });
      form.dataset.budgetId = budgetId;
    }
  } else {
    // Create mode
    modal.clearForm();
    form.dataset.budgetId = "";
  }

  modal.open();
}

/**
 * Handle transaction form submission
 * TRACKING: Form submission → validation → CREATE/UPDATE in dataService → store mutation → storage save → render update
 */
function handleTransactionSubmit(e) {
  console.group(
    "%c📤 TRANSACTION FORM SUBMITTED",
    "color: #4CAF50; font-weight: bold; font-size: 14px;",
  );
  console.log("Time:", new Date().toLocaleTimeString());
  e.preventDefault();

  const form = e.target;
  const formData = {
    type: document.getElementById("trans-type").value,
    category: document.getElementById("trans-category").value,
    amount: document.getElementById("trans-amount").value,
    date: document.getElementById("trans-date").value,
    description: document.getElementById("trans-description").value,
  };

  console.log("Form Data Collected:");
  console.table(formData);

  // Validate
  const validation = validateTransactionForm(formData);
  if (!validation.valid) {
    console.error("❌ Form validation FAILED:");
    console.table(validation.errors);
    console.groupEnd();
    modals.transaction.showError(
      "Please fix the errors below",
      Object.keys(validation.errors)[0],
    );
    return;
  }

  console.log(
    "%c✅ Form validation PASSED",
    "color: #4CAF50; font-weight: bold;",
  );
  console.groupEnd();
  try {
    const transactionId = form.dataset.transactionId;

    if (transactionId) {
      // [TRACKING] UPDATE PATH
      console.group(
        "%c⬇ UPDATE MODE",
        "color: #FF6B6B; font-weight: bold; font-size: 12px;",
      );
      console.log("ID:", transactionId);
      console.log(
        "Flow: dataService.updateTransaction() → store.updateTransaction() → storage.saveState()",
      );
      console.groupEnd();
      dataService.updateTransaction(transactionId, formData);
      showToast(CONFIG.SUCCESS.TRANSACTION_UPDATED, "success");
    } else {
      // [TRACKING] CREATE PATH
      console.group(
        "%c⬇ CREATE MODE",
        "color: #4CAF50; font-weight: bold; font-size: 12px;",
      );
      console.log("Mode: New Transaction");
      console.log(
        "Flow: dataService.addTransaction() → store.addTransaction() → storage.saveState()",
      );
      console.groupEnd();
      dataService.addTransaction(formData);
      showToast(CONFIG.SUCCESS.TRANSACTION_ADDED, "success");
    }

    modals.transaction.close();
    console.group(
      "%c⬆ TRIGGERING UI RE-RENDERS",
      "color: #2196F3; font-weight: bold; font-size: 12px;",
    );
    console.log("Sections: balance, transactions, charts, budgets");
    console.groupEnd();
    partialRender("balance", dataService.getState());
    partialRender("transactions", dataService.getState());
    partialRender("charts", dataService.getState());
    partialRender("budgets", dataService.getState());
    console.log(
      "%c✅ TRANSACTION COMPLETE",
      "color: #4CAF50; font-weight: bold; font-size: 14px;",
    );
  } catch (error) {
    console.error(
      "%c❌ TRANSACTION ERROR: " + error.message,
      "color: #f44336; font-weight: bold; font-size: 12px;",
    );
    modals.transaction.showError(error.message);
  }
}

/**
 * Handle budget form submission
 * TRACKING: Form submission → validation → CREATE/UPDATE in dataService → store mutation → storage save → render update
 */
function handleBudgetSubmit(e) {
  console.group(
    "%c📤 BUDGET FORM SUBMITTED",
    "color: #4CAF50; font-weight: bold; font-size: 14px;",
  );
  console.log("Time:", new Date().toLocaleTimeString());
  e.preventDefault();

  const form = e.target;
  const formData = {
    category: document.getElementById("budget-category").value,
    limit: document.getElementById("budget-limit").value,
    alertThreshold: document.getElementById("budget-alert").value,
  };

  console.log("Form Data Collected:");
  console.table(formData);

  // Validate
  const validation = validateBudgetForm(formData);
  if (!validation.valid) {
    console.error("❌ Form validation FAILED:");
    console.table(validation.errors);
    console.groupEnd();
    modals.budget.showError(
      "Please fix the errors below",
      Object.keys(validation.errors)[0],
    );
    return;
  }

  console.log(
    "%c✅ Form validation PASSED",
    "color: #4CAF50; font-weight: bold;",
  );
  console.groupEnd();
  try {
    const budgetId = form.dataset.budgetId;

    if (budgetId) {
      // [TRACKING] UPDATE PATH
      console.group(
        "%c⬇ UPDATE MODE",
        "color: #FF6B6B; font-weight: bold; font-size: 12px;",
      );
      console.log("ID:", budgetId);
      console.log(
        "Flow: dataService.updateBudget() → store.updateBudget() → storage.saveState()",
      );
      console.groupEnd();
      dataService.updateBudget(budgetId, formData);
      showToast(CONFIG.SUCCESS.BUDGET_UPDATED, "success");
    } else {
      // [TRACKING] CREATE PATH
      console.group(
        "%c⬇ CREATE MODE",
        "color: #4CAF50; font-weight: bold; font-size: 12px;",
      );
      console.log("Mode: New Budget");
      console.log(
        "Flow: dataService.addBudget() → store.addBudget() → storage.saveState()",
      );
      console.groupEnd();
      dataService.addBudget(formData);
      showToast(CONFIG.SUCCESS.BUDGET_ADDED, "success");
    }

    modals.budget.close();
    console.group(
      "%c⬆ TRIGGERING UI RE-RENDER",
      "color: #2196F3; font-weight: bold; font-size: 12px;",
    );
    console.log("Section: budgets");
    console.groupEnd();
    partialRender("budgets", dataService.getState());
    console.log(
      "%c✅ BUDGET COMPLETE",
      "color: #4CAF50; font-weight: bold; font-size: 14px;",
    );
  } catch (error) {
    console.error(
      "%c❌ BUDGET ERROR: " + error.message,
      "color: #f44336; font-weight: bold; font-size: 12px;",
    );
    modals.budget.showError(error.message);
  }
}

/**
 * Delete transaction
 * TRACKING: Button click → confirmation → dataService.deleteTransaction() → store.deleteTransaction() → storage.saveState() → multi-section re-render
 */
function deleteTransaction(transactionId) {
  console.group(
    "%c🔴 DELETE TRANSACTION",
    "color: #f44336; font-weight: bold; font-size: 14px;",
  );
  console.log("Transaction ID:", transactionId);
  console.log("Status: Awaiting user confirmation...");
  console.groupEnd();

  if (confirm("Are you sure you want to delete this transaction?")) {
    try {
      console.group(
        "%c✅ DELETION CONFIRMED",
        "color: #f44336; font-weight: bold; font-size: 12px;",
      );
      console.log("ID:", transactionId);
      console.log(
        "Flow: dataService.deleteTransaction() → store.deleteTransaction() → storage.saveState()",
      );
      console.groupEnd();
      dataService.deleteTransaction(transactionId);
      showToast(CONFIG.SUCCESS.TRANSACTION_DELETED, "success");
      console.group(
        "%c⬆ TRIGGERING UI RE-RENDERS",
        "color: #2196F3; font-weight: bold; font-size: 12px;",
      );
      console.log("Sections: balance, transactions, charts, budgets");
      console.groupEnd();
      partialRender("balance", dataService.getState());
      partialRender("transactions", dataService.getState());
      partialRender("charts", dataService.getState());
      partialRender("budgets", dataService.getState());
      console.log(
        "%c✅ TRANSACTION DELETION COMPLETE",
        "color: #4CAF50; font-weight: bold; font-size: 14px;",
      );
    } catch (error) {
      console.error(
        "%c❌ DELETE ERROR: " + error.message,
        "color: #f44336; font-weight: bold; font-size: 12px;",
      );
      showToast(error.message, "error");
    }
  } else {
    console.log(
      "%c⚠️ Deletion cancelled by user",
      "color: #ff9800; font-weight: bold;",
    );
  }
}

/**
 * Edit transaction
 */
function editTransaction(transactionId) {
  console.log("[Event] Editing transaction", transactionId);
  openTransactionModal(transactionId);
}

/**
 * Delete budget
 * TRACKING: Button click → confirmation → dataService.deleteBudget() → store.deleteBudget() → storage.saveState() → section re-render
 */
function deleteBudget(budgetId) {
  console.group(
    "%c🔴 DELETE BUDGET",
    "color: #f44336; font-weight: bold; font-size: 14px;",
  );
  console.log("Budget ID:", budgetId);
  console.log("Status: Awaiting user confirmation...");
  console.groupEnd();

  if (confirm("Are you sure you want to delete this budget?")) {
    try {
      console.group(
        "%c✅ DELETION CONFIRMED",
        "color: #f44336; font-weight: bold; font-size: 12px;",
      );
      console.log("ID:", budgetId);
      console.log(
        "Flow: dataService.deleteBudget() → store.deleteBudget() → storage.saveState()",
      );
      console.groupEnd();
      dataService.deleteBudget(budgetId);
      showToast(CONFIG.SUCCESS.BUDGET_DELETED, "success");
      console.group(
        "%c⬆ TRIGGERING UI RE-RENDER",
        "color: #2196F3; font-weight: bold; font-size: 12px;",
      );
      console.log("Section: budgets");
      console.groupEnd();
      partialRender("budgets", dataService.getState());
      console.log(
        "%c✅ BUDGET DELETION COMPLETE",
        "color: #4CAF50; font-weight: bold; font-size: 14px;",
      );
    } catch (error) {
      console.error(
        "%c❌ DELETE ERROR: " + error.message,
        "color: #f44336; font-weight: bold; font-size: 12px;",
      );
      showToast(error.message, "error");
    }
  } else {
    console.log(
      "%c⚠️ Deletion cancelled by user",
      "color: #ff9800; font-weight: bold;",
    );
  }
}

/**
 * Edit budget
 */
function editBudget(budgetId) {
  console.log("[Event] Editing budget", budgetId);
  openBudgetModal(budgetId);
}

/**
 * Update transaction categories when type changes
 */
function updateTransactionCategories(typeSelect, categorySelect) {
  const type = typeSelect.value;
  categorySelect.innerHTML = '<option value="">Select Category</option>';

  const categories =
    type === "income" ? CONFIG.CATEGORIES.INCOME : CONFIG.CATEGORIES.EXPENSE;

  categories.forEach((cat) => {
    const option = document.createElement("option");
    option.value = cat.id;
    option.textContent = `${cat.icon} ${cat.label}`;
    categorySelect.appendChild(option);
  });
}

/**
 * Populate budget categories
 */
function populateBudgetCategories(categorySelect) {
  categorySelect.innerHTML = '<option value="">Select Category</option>';

  CONFIG.CATEGORIES.EXPENSE.forEach((cat) => {
    const option = document.createElement("option");
    option.value = cat.id;
    option.textContent = `${cat.icon} ${cat.label}`;
    categorySelect.appendChild(option);
  });
}

/**
 * Setup budget category population when modal opens
 */
function setupBudgetCategoryPopulation() {
  const budgetModal = document.getElementById("budget-modal");
  if (budgetModal) {
    budgetModal.addEventListener("click", (e) => {
      if (e.target.classList.contains("modal-overlay")) {
        // Modal closed
      }
    });
  }
}

/**
 * Populate category select options (legacy - kept for reference)
 */
function populateCategorySelects() {
  const typeSelect = document.querySelector("#transaction-modal [name='type']");
  const categorySelect = document.querySelector(
    "#transaction-modal [name='category']",
  );

  if (typeSelect && categorySelect) {
    typeSelect.addEventListener("change", () => {
      updateTransactionCategories(typeSelect, categorySelect);
    });
  }
}

/**
 * Toggle theme
 */
function toggleTheme(button) {
  const state = dataService.getState();
  const currentTheme = state.ui?.theme || CONFIG.THEMES.LIGHT;
  const newTheme =
    currentTheme === CONFIG.THEMES.LIGHT
      ? CONFIG.THEMES.DARK
      : CONFIG.THEMES.LIGHT;

  dataService.updateTheme(newTheme);
  document.documentElement.setAttribute("data-theme", newTheme);

  button.textContent = newTheme === CONFIG.THEMES.LIGHT ? "🌙" : "☀️";
}

export default {
  initializeEventHandlers,
  openTransactionModal,
  openBudgetModal,
};
