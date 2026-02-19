/**
 * Dashboard Rendering Module
 * Orchestrates all UI rendering
 */

import { renderBudgets } from "./renderBudgets.js";
import { renderCharts } from "./renderCharts.js";
import { renderBalanceSummary } from "./renderDashboard.js";
import { renderTransactions } from "./renderTransactions.js";

/**
 * Render entire dashboard
 */
export function renderDashboard(state) {
  // Render balance summary
  renderBalanceSummary(state);

  // Render charts
  renderCharts(state);

  // Render transactions
  renderTransactions(state);

  // Render budgets
  renderBudgets(state);
}

/**
 * Partial render - only update specific sections
 */
export function partialRender(section, state) {
  switch (section) {
    case "balance":
      renderBalanceSummary(state);
      break;
    case "charts":
      renderCharts(state);
      break;
    case "transactions":
      renderTransactions(state);
      break;
    case "budgets":
      renderBudgets(state);
      break;
    default:
      renderDashboard(state);
  }
}

export default { renderDashboard, partialRender };
