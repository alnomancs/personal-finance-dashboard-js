/**
 * Formatter Utilities
 * Format dates, currency, and other display values
 */

import CONFIG from "../config/constants.js";

/**
 * Format amount as currency
 */
export function formatCurrency(amount, currency = CONFIG.CURRENCY.DEFAULT) {
  const num = parseFloat(amount || 0);

  const symbols = {
    USD: "$",
    EUR: "€",
    GBP: "£",
    JPY: "¥",
    INR: "₹",
  };

  const symbol = symbols[currency] || "$";
  const formatted = num.toFixed(CONFIG.CURRENCY.DECIMAL_PLACES);

  return `${symbol}${formatted}`;
}

/**
 * Format currency with abbreviated notation (K, M)
 */
export function formatCurrencyShort(
  amount,
  currency = CONFIG.CURRENCY.DEFAULT,
) {
  const num = parseFloat(amount || 0);
  const symbol = getSymbolForCurrency(currency);

  if (num >= 1000000) {
    return `${symbol}${(num / 1000000).toFixed(1)}M`;
  }
  if (num >= 1000) {
    return `${symbol}${(num / 1000).toFixed(1)}K`;
  }

  return formatCurrency(num, currency);
}

/**
 * Get currency symbol
 */
export function getSymbolForCurrency(currency) {
  const symbols = {
    USD: "$",
    EUR: "€",
    GBP: "£",
    JPY: "¥",
    INR: "₹",
  };
  return symbols[currency] || "$";
}

/**
 * Format date as readable string
 */
export function formatDate(dateString, format = "MMM DD, YYYY") {
  const date = new Date(dateString);
  if (isNaN(date.getTime())) return "Invalid date";

  const options = {
    year: "numeric",
    month: "short",
    day: "numeric",
  };

  return new Intl.DateTimeFormat("en-US", options).format(date);
}

/**
 * Format date for display (relative or absolute)
 */
export function formatDateRelative(dateString) {
  const date = new Date(dateString);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  if (diffDays === 0) {
    return "Today";
  } else if (diffDays === 1) {
    return "Yesterday";
  } else if (diffDays < 7) {
    return `${diffDays} days ago`;
  } else if (diffDays < 30) {
    const weeks = Math.floor(diffDays / 7);
    return `${weeks} week${weeks > 1 ? "s" : ""} ago`;
  }

  return formatDate(dateString);
}

/**
 * Format date for input (YYYY-MM-DD)
 */
export function formatDateForInput(date) {
  const d = new Date(date);
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${month}-${day}`;
}

/**
 * Format month string (YYYY-MM to "Month Year")
 */
export function formatMonth(monthString) {
  const [year, month] = monthString.split("-");
  const date = new Date(year, parseInt(month) - 1);

  const options = {
    year: "numeric",
    month: "long",
  };

  return new Intl.DateTimeFormat("en-US", options).format(date);
}

/**
 * Format percentage
 */
export function formatPercentage(value, decimals = 1) {
  return `${parseFloat(value).toFixed(decimals)}%`;
}

/**
 * Format transaction type
 */
export function formatTransactionType(type) {
  return type.charAt(0).toUpperCase() + type.slice(1);
}

/**
 * Get transaction class for styling
 */
export function getTransactionClass(type) {
  return `transaction-${type}`;
}

/**
 * Get transaction badge text
 */
export function getTransactionBadge(type) {
  return type === "income" ? "+ Income" : "- Expense";
}

/**
 * Truncate text
 */
export function truncateText(text, length = 50) {
  if (text.length <= length) return text;
  return text.substring(0, length) + "...";
}

/**
 * Format file size
 */
export function formatFileSize(bytes) {
  if (bytes === 0) return "0 Bytes";

  const k = 1024;
  const sizes = ["Bytes", "KB", "MB", "GB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));

  return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + " " + sizes[i];
}

/**
 * Format number with thousand separators
 */
export function formatNumber(num) {
  return parseFloat(num).toLocaleString("en-US");
}

/**
 * Get color for transaction type
 */
export function getColorForType(type) {
  return type === "income" ? "#10b981" : "#ef4444";
}

/**
 * Get readable amount with sign
 */
export function formatAmountWithSign(amount, type) {
  const formatted = formatCurrency(amount);
  return type === "income" ? `+${formatted}` : `-${formatted}`;
}
