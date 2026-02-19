/**
 * Global Configuration & Constants
 * Single source of truth for application defaults
 */

export const CONFIG = {
  // Currency Settings
  CURRENCY: {
    DEFAULT: "USD",
    SYMBOL: "$",
    DECIMAL_PLACES: 2,
  },

  // Category Configuration
  CATEGORIES: {
    INCOME: [
      { id: "salary", label: "Salary", color: "#10b981", icon: "💼" },
      { id: "freelance", label: "Freelance", color: "#06b6d4", icon: "🎯" },
      { id: "investment", label: "Investment", color: "#f59e0b", icon: "📈" },
      { id: "bonus", label: "Bonus", color: "#8b5cf6", icon: "🎁" },
      { id: "other_income", label: "Other", color: "#6b7280", icon: "📝" },
    ],
    EXPENSE: [
      { id: "food", label: "Food & Dining", color: "#ef4444", icon: "🍔" },
      {
        id: "transportation",
        label: "Transportation",
        color: "#f97316",
        icon: "🚗",
      },
      { id: "utilities", label: "Utilities", color: "#eab308", icon: "💡" },
      {
        id: "entertainment",
        label: "Entertainment",
        color: "#ec4899",
        icon: "🎬",
      },
      { id: "healthcare", label: "Healthcare", icon: "🏥" },
      { id: "shopping", label: "Shopping", color: "#06b6d4", icon: "🛍️" },
      { id: "education", label: "Education", color: "#8b5cf6", icon: "📚" },
      { id: "housing", label: "Housing", color: "#64748b", icon: "🏠" },
      {
        id: "subscriptions",
        label: "Subscriptions",
        color: "#14b8a6",
        icon: "🔄",
      },
      { id: "other_expense", label: "Other", color: "#6b7280", icon: "📝" },
    ],
  },

  // Budget Settings
  BUDGETS: {
    DEFAULT_ALERT_THRESHOLD: 80, // Alert when budget reaches 80%
    MIN_LIMIT: 0.01,
    MAX_LIMIT: 999999.99,
  },

  // Date Formats
  DATE_FORMATS: {
    DISPLAY: "MMM DD, YYYY",
    FORM: "YYYY-MM-DD",
    MONTH: "MMMM YYYY",
  },

  // Storage Keys
  STORAGE: {
    STATE: "pfd_state",
    SETTINGS: "pfd_settings",
    THEME: "pfd_theme",
  },

  // UI Constants
  UI: {
    TOAST_DURATION: 3000, // milliseconds
    MODAL_ANIMATION_DURATION: 300,
    DEBOUNCE_DELAY: 300,
    PAGE_SIZE: 20, // Pagination
  },

  // Themes
  THEMES: {
    LIGHT: "light",
    DARK: "dark",
    AUTO: "auto",
  },

  // Default User Settings
  DEFAULT_SETTINGS: {
    currency: "USD",
    theme: "light",
    notifications: true,
    language: "en",
  },

  // Validation Rules
  VALIDATION: {
    AMOUNT: {
      MIN: 0.01,
      MAX: 999999.99,
    },
    DESCRIPTION: {
      MAX_LENGTH: 500,
    },
    PASSWORD: {
      MIN_LENGTH: 4,
    },
  },

  // Chart Configuration
  CHARTS: {
    CATEGORY_PIE: {
      MAX_CATEGORIES: 6,
      SEGMENT_COLORS: [
        "#ef4444",
        "#f97316",
        "#eab308",
        "#84cc16",
        "#22c55e",
        "#10b981",
        "#14b8a6",
        "#06b6d4",
        "#0ea5e9",
        "#3b82f6",
        "#6366f1",
        "#8b5cf6",
      ],
    },
    TREND_LINE: {
      MONTHS_DISPLAYED: 6,
      LINE_COLOR: "#3b82f6",
      FILL_COLOR: "rgba(59, 130, 246, 0.1)",
    },
  },

  // Monthly Trend Analysis
  TREND: {
    MONTHS_TO_ANALYZE: 6,
    MIN_DATA_POINTS: 2,
  },

  // Transaction Limits
  TRANSACTION: {
    MAX_PER_PAGE: 50,
    BULK_EDIT_LIMIT: 100,
  },

  // Error Messages
  ERRORS: {
    INVALID_AMOUNT: "Please enter a valid amount",
    INVALID_DATE: "Please select a valid date",
    REQUIRED_FIELD: "This field is required",
    CATEGORY_EXISTS: "This budget category already exists",
    INSUFFICIENT_DATA: "Not enough data to display chart",
  },

  // Success Messages
  SUCCESS: {
    TRANSACTION_ADDED: "Transaction added successfully",
    TRANSACTION_UPDATED: "Transaction updated successfully",
    TRANSACTION_DELETED: "Transaction deleted successfully",
    BUDGET_ADDED: "Budget created successfully",
    BUDGET_UPDATED: "Budget updated successfully",
    BUDGET_DELETED: "Budget deleted successfully",
    SETTINGS_SAVED: "Settings saved successfully",
    DATA_EXPORTED: "Data exported successfully",
  },
};

export default CONFIG;
