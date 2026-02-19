/**
 * Charts Rendering Module
 * Render pie and trend charts using Canvas
 */

import { Chart } from "../components/Chart.js";
import CONFIG from "../config/constants.js";
import {
  calculateCategoryTotals,
  calculateMonthlyTotals,
} from "../utils/calculations.js";

/**
 * Render all charts
 */
export function renderCharts(state) {
  const transactions = state.transactions || [];

  if (transactions.length === 0) {
    renderEmptyCharts();
    return;
  }

  renderCategoryChart(transactions);
  renderTrendChart(transactions);
}

/**
 * Render category pie chart
 */
function renderCategoryChart(transactions) {
  const canvas = document.getElementById("category-chart");
  if (!canvas) return;

  // Calculate category totals
  const categoryTotals = calculateCategoryTotals(transactions, "expense");

  if (Object.keys(categoryTotals).length === 0) {
    renderEmptyChart(canvas);
    return;
  }

  // Get top categories
  const topCategories = Object.entries(categoryTotals)
    .sort((a, b) => b[1] - a[1])
    .slice(0, CONFIG.CHARTS.CATEGORY_PIE.MAX_CATEGORIES);

  const categoriesMap = buildCategoriesMap();
  const data = topCategories.map(([, amount]) => amount);
  const labels = topCategories.map(
    ([category]) => categoriesMap[category] || category,
  );

  // Create and render chart
  const chart = new Chart(canvas, {
    type: "pie",
    data,
    labels,
    colors: CONFIG.CHARTS.CATEGORY_PIE.SEGMENT_COLORS,
  });

  chart.render();
}

/**
 * Render monthly trend chart
 */
function renderTrendChart(transactions) {
  const canvas = document.getElementById("trend-chart");
  if (!canvas) return;

  // Calculate monthly totals
  const monthlyData = calculateMonthlyTotals(
    transactions,
    CONFIG.CHARTS.TREND_LINE.MONTHS_DISPLAYED,
  );

  const months = Object.keys(monthlyData).sort();
  const data = months.map((month) => monthlyData[month].expenses);

  if (data.every((v) => v === 0)) {
    renderEmptyChart(canvas);
    return;
  }

  // Format month labels
  const labels = months.map((month) => {
    const [year, m] = month.split("-");
    const date = new Date(year, parseInt(m) - 1);
    return date.toLocaleDateString("en-US", { month: "short" });
  });

  // Create and render chart
  const chart = new Chart(canvas, {
    type: "line",
    data,
    labels,
    colors: [CONFIG.CHARTS.TREND_LINE.LINE_COLOR],
  });

  chart.render();
}

/**
 * Render empty state for all charts
 */
function renderEmptyCharts() {
  const categoryCanvas = document.getElementById("category-chart");
  const trendCanvas = document.getElementById("trend-chart");

  if (categoryCanvas) renderEmptyChart(categoryCanvas);
  if (trendCanvas) renderEmptyChart(trendCanvas);
}

/**
 * Render empty state for a single chart
 */
function renderEmptyChart(canvas) {
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  const rect = canvas.getBoundingClientRect();

  ctx.clearRect(0, 0, rect.width, rect.height);
  ctx.fillStyle = "#f3f4f6";
  ctx.fillRect(0, 0, rect.width, rect.height);

  ctx.fillStyle = "#9ca3af";
  ctx.font = "16px sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("No data to display", rect.width / 2, rect.height / 2);
}

/**
 * Build categories map for display
 */
function buildCategoriesMap() {
  const map = {};

  CONFIG.CATEGORIES.INCOME.forEach((cat) => {
    map[cat.id] = cat.label;
  });

  CONFIG.CATEGORIES.EXPENSE.forEach((cat) => {
    map[cat.id] = cat.label;
  });

  return map;
}

export default { renderCharts };
