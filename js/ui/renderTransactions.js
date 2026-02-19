/**
 * Transactions Rendering Module - DATA FLOW TRACKING
 * TRACKING: Triggered by partialRender() → renderTransactions() → DOM update
 * Also: store.subscribe() listener → renderTransactions() on state changes
 */

import TransactionList from "../components/TransactionList.js";
import CONFIG from "../config/constants.js";

/**
 * Render transactions list
 * TRACKING: Renders whenever transactions, filters, or state changes
 * Called from: handlers.js partialRender() after ADD/UPDATE/DELETE operations
 */
export function renderTransactions(state, options = {}) {
  console.log(
    "[TRACKING] ⬆ renderTransactions() - UPDATE UI (transactions section)",
  );
  const container = document.getElementById("transactions-list");
  if (!container) return;

  const transactions = state.transactions || [];
  const filters = state.filters || {};

  // Get filtered transactions
  let filtered = transactions;

  if (filters.category) {
    filtered = filtered.filter((t) => t.category === filters.category);
  }
  if (filters.type) {
    filtered = filtered.filter((t) => t.type === filters.type);
  }
  if (filters.month) {
    filtered = filtered.filter((t) => t.date.substring(0, 7) === filters.month);
  }

  // Sort by date (newest first)
  filtered = filtered.sort((a, b) => new Date(b.date) - new Date(a.date));

  // Add category labels
  const categoriesMap = buildCategoriesMap();
  filtered = filtered.map((t) => ({
    ...t,
    categoryLabel: categoriesMap[t.category] || t.category,
  }));

  // Create transaction list component
  const transactionList = new TransactionList(filtered, {
    editable: options.editable !== false,
    deletable: options.deletable !== false,
    onEdit: options.onEdit || (() => {}),
    onDelete: options.onDelete || (() => {}),
  });

  // Clear and render
  container.innerHTML = "";
  container.appendChild(transactionList.getDOMElement());

  // Update filter dropdowns
  updateCategoryFilter(transactions);
  updateMonthFilter(transactions);
}

/**
 * Update category filter options
 */
function updateCategoryFilter(transactions) {
  const select = document.getElementById("filter-category");
  if (!select || !transactions) return;

  const categories = new Set();
  transactions.forEach((t) => {
    if (t && t.category) {
      categories.add(t.category);
    }
  });

  // Keep existing options but update
  const currentValue = select.value;

  // Only add if not already present
  Array.from(categories || []).forEach((cat) => {
    if (!Array.from(select.options || []).find((opt) => opt.value === cat)) {
      const option = document.createElement("option");
      option.value = cat;
      const label = buildCategoriesMap()[cat] || cat;
      option.textContent = label;
      select.appendChild(option);
    }
  });
}

/**
 * Update month filter options
 */
function updateMonthFilter(transactions) {
  const select = document.getElementById("filter-month");
  if (!select || !transactions) return;

  const months = new Set();
  transactions.forEach((t) => {
    if (t && t.date) {
      months.add(t.date.substring(0, 7));
    }
  });

  Array.from(months || [])
    .sort()
    .reverse()
    .forEach((month) => {
      if (
        !Array.from(select.options || []).find((opt) => opt.value === month)
      ) {
        const option = document.createElement("option");
        option.value = month;
        const [year, m] = month.split("-");
        const date = new Date(year, parseInt(m) - 1);
        option.textContent = date.toLocaleDateString("en-US", {
          year: "numeric",
          month: "long",
        });
        select.appendChild(option);
      }
    });
}

/**
 * Build categories map for display
 */
function buildCategoriesMap() {
  const map = {};

  CONFIG.CATEGORIES.INCOME.forEach((cat) => {
    map[cat.id] = `${cat.icon} ${cat.label}`;
  });

  CONFIG.CATEGORIES.EXPENSE.forEach((cat) => {
    map[cat.id] = `${cat.icon} ${cat.label}`;
  });

  return map;
}

export default { renderTransactions };
