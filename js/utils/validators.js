/**
 * Validation Utilities
 * Input validation and error checking
 */

import CONFIG from "../config/constants.js";

/**
 * Validate transaction amount
 */
export function validateAmount(amount) {
  const num = parseFloat(amount);

  if (isNaN(num)) {
    return { valid: false, error: CONFIG.ERRORS.INVALID_AMOUNT };
  }

  if (num < CONFIG.VALIDATION.AMOUNT.MIN) {
    return {
      valid: false,
      error: `Amount must be at least $${CONFIG.VALIDATION.AMOUNT.MIN}`,
    };
  }

  if (num > CONFIG.VALIDATION.AMOUNT.MAX) {
    return {
      valid: false,
      error: `Amount cannot exceed $${CONFIG.VALIDATION.AMOUNT.MAX}`,
    };
  }

  return { valid: true };
}

/**
 * Validate transaction date
 */
export function validateDate(dateString) {
  const date = new Date(dateString);

  if (isNaN(date.getTime())) {
    return { valid: false, error: CONFIG.ERRORS.INVALID_DATE };
  }

  // Date cannot be in the future
  if (date > new Date()) {
    return { valid: false, error: "Date cannot be in the future" };
  }

  return { valid: true };
}

/**
 * Validate required field
 */
export function validateRequired(value) {
  if (!value || value.toString().trim() === "") {
    return { valid: false, error: CONFIG.ERRORS.REQUIRED_FIELD };
  }

  return { valid: true };
}

/**
 * Validate transaction form data
 */
export function validateTransactionForm(formData) {
  const errors = {};

  // Validate type
  const typeValidation = validateRequired(formData.type);
  if (!typeValidation.valid) {
    errors.type = typeValidation.error;
  } else if (!["income", "expense"].includes(formData.type)) {
    errors.type = "Invalid transaction type";
  }

  // Validate category
  const categoryValidation = validateRequired(formData.category);
  if (!categoryValidation.valid) {
    errors.category = categoryValidation.error;
  }

  // Validate amount
  const amountValidation = validateAmount(formData.amount);
  if (!amountValidation.valid) {
    errors.amount = amountValidation.error;
  }

  // Validate date
  const dateValidation = validateDate(formData.date);
  if (!dateValidation.valid) {
    errors.date = dateValidation.error;
  }

  // Validate description if provided
  if (
    formData.description &&
    formData.description.length > CONFIG.VALIDATION.DESCRIPTION.MAX_LENGTH
  ) {
    errors.description = `Description cannot exceed ${CONFIG.VALIDATION.DESCRIPTION.MAX_LENGTH} characters`;
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

/**
 * Validate budget form data
 */
export function validateBudgetForm(formData) {
  const errors = {};

  // Validate category
  const categoryValidation = validateRequired(formData.category);
  if (!categoryValidation.valid) {
    errors.category = categoryValidation.error;
  }

  // Validate limit
  const limitValidation = validateAmount(formData.limit);
  if (!limitValidation.valid) {
    errors.limit = limitValidation.error;
  }

  // Validate alert threshold
  const alertThreshold = parseInt(formData.alertThreshold || 80);
  if (isNaN(alertThreshold) || alertThreshold < 1 || alertThreshold > 100) {
    errors.alertThreshold = "Alert threshold must be between 1 and 100";
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

/**
 * Validate email format
 */
export function validateEmail(email) {
  const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return pattern.test(email);
}

/**
 * Validate password strength
 */
export function validatePassword(password) {
  if (password.length < CONFIG.VALIDATION.PASSWORD.MIN_LENGTH) {
    return {
      valid: false,
      error: `Password must be at least ${CONFIG.VALIDATION.PASSWORD.MIN_LENGTH} characters`,
    };
  }

  return { valid: true };
}

/**
 * Validate category
 */
export function validateCategory(category, categories) {
  if (!category) {
    return { valid: false, error: "Category is required" };
  }

  const valid = categories.some((c) => c.id === category);
  if (!valid) {
    return { valid: false, error: "Invalid category" };
  }

  return { valid: true };
}

/**
 * Sanitize text input
 */
export function sanitizeInput(input) {
  if (typeof input !== "string") return input;

  return input
    .trim()
    .replace(/[<>]/g, "") // Remove angle brackets
    .substring(0, CONFIG.VALIDATION.DESCRIPTION.MAX_LENGTH);
}

/**
 * Validate transaction doesn't duplicate
 */
export function checkDuplicateTransaction(
  transactions,
  transactionData,
  excludeId = null,
) {
  return transactions.some(
    (t) =>
      t.id !== excludeId &&
      t.type === transactionData.type &&
      t.category === transactionData.category &&
      t.amount === parseFloat(transactionData.amount) &&
      t.date === transactionData.date,
  );
}

/**
 * Check if date is valid
 */
export function isValidDate(dateString) {
  const date = new Date(dateString);
  return date instanceof Date && !isNaN(date.getTime());
}

/**
 * Check if number is valid
 */
export function isValidNumber(value) {
  const num = parseFloat(value);
  return !isNaN(num) && isFinite(num);
}

/**
 * Get validation summary
 */
export function getValidationSummary(errors) {
  return Object.entries(errors)
    .map(([field, message]) => `${field}: ${message}`)
    .join("\n");
}
