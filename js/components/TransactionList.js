/**
 * Transaction List Component
 * Displays list of transactions with filtering and actions
 */

import {
  formatAmountWithSign,
  formatDate,
  getColorForType,
  truncateText,
} from "../utils/formatters.js";

export class TransactionList {
  constructor(transactions = [], options = {}) {
    this.transactions = transactions;
    this.options = {
      editable: true,
      deletable: true,
      onEdit: options.onEdit || (() => {}),
      onDelete: options.onDelete || (() => {}),
      ...options,
    };
  }

  /**
   * Update transactions
   */
  setTransactions(transactions) {
    this.transactions = transactions;
  }

  /**
   * Render transaction item
   */
  renderTransaction(transaction) {
    const amount = parseFloat(transaction.amount);
    const formattedAmount = formatAmountWithSign(amount, transaction.type);
    const color = getColorForType(transaction.type);

    const li = document.createElement("li");
    li.className = `transaction-item transaction-${transaction.type}`;
    li.dataset.transactionId = transaction.id;

    li.innerHTML = `
      <div class="transaction-content">
        <div class="transaction-info">
          <div class="transaction-category" style="--category-color: ${color}">
            ${transaction.categoryLabel || transaction.category}
          </div>
          <div class="transaction-meta">
            <p class="transaction-description">${truncateText(transaction.description || "No description", 40)}</p>
            <p class="transaction-date">${formatDate(transaction.date)}</p>
          </div>
        </div>
        <div class="transaction-amount" style="color: ${color}">
          ${formattedAmount}
        </div>
        <div class="transaction-actions">
          ${this.options.editable ? `<button class="transaction-edit" aria-label="Edit transaction">✏️</button>` : ""}
          ${this.options.deletable ? `<button class="transaction-delete" aria-label="Delete transaction">🗑️</button>` : ""}
        </div>
      </div>
    `;

    // Attach event listeners
    if (this.options.editable) {
      li.querySelector(".transaction-edit")?.addEventListener("click", () => {
        this.options.onEdit(transaction);
      });
    }

    if (this.options.deletable) {
      li.querySelector(".transaction-delete")?.addEventListener("click", () => {
        this.options.onDelete(transaction);
      });
    }

    return li;
  }

  /**
   * Render empty state
   */
  renderEmpty() {
    const li = document.createElement("li");
    li.className = "transaction-empty";
    li.innerHTML = `
      <div class="empty-state">
        <p class="empty-state-icon">📝</p>
        <p class="empty-state-text">No transactions yet</p>
      </div>
    `;
    return li;
  }

  /**
   * Render full transaction list
   */
  render() {
    const ul = document.createElement("ul");
    ul.className = "transaction-list-items";

    if (this.transactions.length === 0) {
      ul.appendChild(this.renderEmpty());
    } else {
      this.transactions.forEach((transaction) => {
        ul.appendChild(this.renderTransaction(transaction));
      });
    }

    return ul;
  }

  /**
   * Get as DOM element
   */
  getDOMElement() {
    return this.render();
  }
}

export default TransactionList;
