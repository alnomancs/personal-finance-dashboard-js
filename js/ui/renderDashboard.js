/**
 * Dashboard Rendering - Balance Summary
 */

import {
  calculateBalance,
  calculateTotalExpenses,
  calculateTotalIncome,
} from "../utils/calculations.js";
import { formatCurrency } from "../utils/formatters.js";

/**
 * Render balance summary cards
 */
export function renderBalanceSummary(state) {
  const transactions = state.transactions || [];
  const settings = state.settings || {};

  // Calculate totals
  const totalIncome = calculateTotalIncome(transactions);
  const totalExpenses = calculateTotalExpenses(transactions);
  const balance = calculateBalance(transactions);

  const currency = settings.currency || "USD";

  // Update balance elements
  const totalBalanceEl = document.getElementById("total-balance");
  const totalIncomeEl = document.getElementById("total-income");
  const totalExpensesEl = document.getElementById("total-expenses");

  if (totalBalanceEl) {
    totalBalanceEl.textContent = formatCurrency(balance, currency);
    totalBalanceEl.style.color = balance >= 0 ? "#10b981" : "#ef4444";
  }

  if (totalIncomeEl) {
    totalIncomeEl.textContent = formatCurrency(totalIncome, currency);
  }

  if (totalExpensesEl) {
    totalExpensesEl.textContent = formatCurrency(totalExpenses, currency);
  }
}

export default { renderBalanceSummary };
