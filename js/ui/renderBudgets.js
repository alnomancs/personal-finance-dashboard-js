/**
 * Budgets Rendering Module
 */

import BudgetCard from "../components/BudgetCard.js";
import CONFIG from "../config/constants.js";
import { calculateBudgetStatus } from "../utils/calculations.js";

/**
 * Render budgets list
 */
export function renderBudgets(state, options = {}) {
  const container = document.getElementById("budgets-list");
  if (!container) return;

  const budgets = state.budgets || [];
  const transactions = state.transactions || [];

  // Add category labels and calculate status for each budget
  const categoriesMap = buildCategoriesMap();

  const budgetsWithStatus = budgets.map((budget) => {
    const status = calculateBudgetStatus(transactions, budget);
    return {
      ...budget,
      categoryLabel: categoriesMap[budget.category] || budget.category,
      status,
    };
  });

  // Clear container
  container.innerHTML = "";

  if (budgetsWithStatus.length === 0) {
    // Render empty state
    const empty = document.createElement("div");
    empty.className = "budgets-empty";
    empty.innerHTML = `
      <div class="empty-state">
        <p class="empty-state-icon">📊</p>
        <p class="empty-state-text">No budgets created yet</p>
        <p class="empty-state-subtext">Create a budget to track your spending</p>
      </div>
    `;
    container.appendChild(empty);
  } else {
    // Render budget cards
    budgetsWithStatus.forEach((budget) => {
      const card = new BudgetCard(budget, budget.status, {
        onEdit: options.onEdit || (() => {}),
        onDelete: options.onDelete || (() => {}),
      });

      container.appendChild(card.getDOMElement());
    });
  }

  // Update budget category filter
  updateBudgetCategoryFilter(budgets);
}

/**
 * Update budget category options in form
 */
function updateBudgetCategoryFilter(budgets) {
  const select = document.getElementById("budget-category");
  if (!select) return;

  const categoriesMap = buildCategoriesMap();
  const expenseCategories = CONFIG.CATEGORIES.EXPENSE;
  const existingBudgetCategories = budgets.map((b) => b.category);

  // Clear and rebuild options
  select.innerHTML = '<option value="">Select Category</option>';

  expenseCategories.forEach((cat) => {
    // Only show categories that don't already have budgets
    if (!existingBudgetCategories.includes(cat.id)) {
      const option = document.createElement("option");
      option.value = cat.id;
      option.textContent = `${cat.icon} ${cat.label}`;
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

export default { renderBudgets };
