/**
 * Calculation Utilities
 * Financial calculations and analytics
 */

/**
 * Calculate total income from transactions
 */
export function calculateTotalIncome(transactions) {
  return transactions
    .filter((t) => t.type === "income")
    .reduce((sum, t) => sum + parseFloat(t.amount || 0), 0);
}

/**
 * Calculate total expenses from transactions
 */
export function calculateTotalExpenses(transactions) {
  return transactions
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + parseFloat(t.amount || 0), 0);
}

/**
 * Calculate balance (income - expenses)
 */
export function calculateBalance(transactions) {
  const income = calculateTotalIncome(transactions);
  const expenses = calculateTotalExpenses(transactions);
  return income - expenses;
}

/**
 * Calculate total for specific category
 */
export function calculateCategoryTotal(transactions, category, type = null) {
  return transactions
    .filter(
      (t) => t.category === category && (type === null || t.type === type),
    )
    .reduce((sum, t) => sum + parseFloat(t.amount || 0), 0);
}

/**
 * Calculate totals by category
 */
export function calculateCategoryTotals(transactions, type = "expense") {
  const totals = {};

  transactions
    .filter((t) => t.type === type)
    .forEach((t) => {
      totals[t.category] =
        (totals[t.category] || 0) + parseFloat(t.amount || 0);
    });

  return totals;
}

/**
 * Calculate monthly totals
 */
export function calculateMonthlyTotals(transactions, months = 6) {
  const monthlyData = {};
  const now = new Date();

  // Initialize months
  for (let i = months - 1; i >= 0; i--) {
    const date = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const monthKey = date.toISOString().substring(0, 7);
    monthlyData[monthKey] = { income: 0, expenses: 0 };
  }

  // Aggregate transactions
  transactions.forEach((t) => {
    const monthKey = t.date.substring(0, 7);
    if (monthlyData[monthKey]) {
      if (t.type === "income") {
        monthlyData[monthKey].income += parseFloat(t.amount || 0);
      } else {
        monthlyData[monthKey].expenses += parseFloat(t.amount || 0);
      }
    }
  });

  return monthlyData;
}

/**
 * Calculate budget status
 */
export function calculateBudgetStatus(transactions, budget) {
  const currentMonth = new Date().toISOString().substring(0, 7);
  const categoryExpenses = transactions
    .filter(
      (t) =>
        t.type === "expense" &&
        t.category === budget.category &&
        t.date.substring(0, 7) === currentMonth,
    )
    .reduce((sum, t) => sum + parseFloat(t.amount || 0), 0);

  const limit = parseFloat(budget.limit || 0);
  const percentage = limit > 0 ? (categoryExpenses / limit) * 100 : 0;
  const remaining = Math.max(0, limit - categoryExpenses);
  const isOverBudget = categoryExpenses > limit;

  return {
    spent: categoryExpenses,
    limit,
    percentage,
    remaining,
    isOverBudget,
    isWarning: percentage >= (budget.alertThreshold || 80) && percentage < 100,
  };
}

/**
 * Calculate savings rate
 */
export function calculateSavingsRate(transactions) {
  const income = calculateTotalIncome(transactions);
  if (income === 0) return 0;
  const expenses = calculateTotalExpenses(transactions);
  return ((income - expenses) / income) * 100;
}

/**
 * Calculate average transaction
 */
export function calculateAverageTransaction(transactions, type = null) {
  const filtered = type
    ? transactions.filter((t) => t.type === type)
    : transactions;
  if (filtered.length === 0) return 0;
  const total = filtered.reduce((sum, t) => sum + parseFloat(t.amount || 0), 0);
  return total / filtered.length;
}

/**
 * Get date range transactions
 */
export function getDateRangeTransactions(transactions, startDate, endDate) {
  return transactions.filter((t) => t.date >= startDate && t.date <= endDate);
}

/**
 * Get month transactions
 */
export function getMonthTransactions(transactions, month) {
  return transactions.filter((t) => t.date.substring(0, 7) === month);
}

/**
 * Calculate spending trend (comparing months)
 */
export function calculateSpendingTrend(transactions, months = 3) {
  const monthlyTotals = calculateMonthlyTotals(transactions, months);
  const values = Object.values(monthlyTotals).map((m) => m.expenses);

  if (values.length < 2) return null;

  const recent = values[values.length - 1];
  const previous = values[values.length - 2];

  if (previous === 0) return recent > 0 ? 100 : 0;

  return ((recent - previous) / previous) * 100;
}

/**
 * Get top spending categories
 */
export function getTopCategories(transactions, limit = 5, type = "expense") {
  const totals = calculateCategoryTotals(transactions, type);
  return Object.entries(totals)
    .sort((a, b) => b[1] - a[1])
    .slice(0, limit)
    .map(([category, amount]) => ({ category, amount }));
}
