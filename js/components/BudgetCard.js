/**
 * Budget Card Component
 * Displays budget information with progress bar
 */

import { formatCurrency, formatPercentage } from "../utils/formatters.js";

export class BudgetCard {
  constructor(budget, status = {}, options = {}) {
    this.budget = budget;
    this.status = {
      spent: 0,
      limit: 0,
      percentage: 0,
      remaining: 0,
      isOverBudget: false,
      isWarning: false,
      ...status,
    };
    this.options = {
      onEdit: options.onEdit || (() => {}),
      onDelete: options.onDelete || (() => {}),
      ...options,
    };
  }

  /**
   * Get status color based on budget usage
   */
  getStatusColor() {
    if (this.status.isOverBudget) return "#ef4444";
    if (this.status.isWarning) return "#f59e0b";
    return "#10b981";
  }

  /**
   * Get status text
   */
  getStatusText() {
    if (this.status.isOverBudget) return "Over Budget";
    if (this.status.isWarning) return "Warning";
    return "On Track";
  }

  /**
   * Get status class
   */
  getStatusClass() {
    if (this.status.isOverBudget) return "status-critical";
    if (this.status.isWarning) return "status-warning";
    return "status-ok";
  }

  /**
   * Render budget card
   */
  render() {
    const card = document.createElement("article");
    card.className = `budget-card ${this.getStatusClass()}`;
    card.dataset.budgetId = this.budget.id;

    const percentage = Math.min(this.status.percentage, 100);
    const statusColor = this.getStatusColor();

    card.innerHTML = `
      <div class="budget-header">
        <h3 class="budget-category">${this.budget.categoryLabel || this.budget.category}</h3>
        <div class="budget-status ${this.getStatusClass()}">
          ${this.getStatusText()}
        </div>
      </div>

      <div class="budget-amounts">
        <div class="budget-amount">
          <span class="amount-label">Spent</span>
          <span class="amount-value">${formatCurrency(this.status.spent)}</span>
        </div>
        <div class="budget-amount">
          <span class="amount-label">Limit</span>
          <span class="amount-value">${formatCurrency(this.status.limit)}</span>
        </div>
        <div class="budget-amount">
          <span class="amount-label">Remaining</span>
          <span class="amount-value" style="color: ${this.status.isOverBudget ? "#ef4444" : "#10b981"}">
            ${formatCurrency(Math.abs(this.status.remaining))}
          </span>
        </div>
      </div>

      <div class="budget-progress">
        <div class="progress-bar">
          <div class="progress-fill" style="width: ${percentage}%; background-color: ${statusColor}"></div>
        </div>
        <p class="progress-text">${formatPercentage(this.status.percentage)} of budget used</p>
      </div>

      <div class="budget-actions">
        <button class="budget-edit btn btn-sm" aria-label="Edit budget">✏️ Edit</button>
        <button class="budget-delete btn btn-sm btn-danger" aria-label="Delete budget">🗑️ Delete</button>
      </div>
    `;

    // Attach event listeners
    card.querySelector(".budget-edit")?.addEventListener("click", () => {
      this.options.onEdit(this.budget);
    });

    card.querySelector(".budget-delete")?.addEventListener("click", () => {
      this.options.onDelete(this.budget);
    });

    return card;
  }

  /**
   * Get as DOM element
   */
  getDOMElement() {
    return this.render();
  }
}

export default BudgetCard;
