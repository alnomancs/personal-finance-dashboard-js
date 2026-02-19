/**
 * Application Bootstrap
 * Entry point for the entire application
 */

import CONFIG from "./config/constants.js";
import { initializeEventHandlers } from "./events/handlers.js";
import dataService from "./services/dataService.js";
import { partialRender, renderDashboard } from "./ui/index.js";

/**
 * Initialize application
 */
async function initialize() {
  try {
    console.log("🚀 Initializing Personal Finance Dashboard...");

    // Step 1: Initialize data service (load from storage)
    console.log("📦 Loading data from storage...");
    await dataService.initialize();

    // Step 2: Setup auto-persistence
    dataService.setupAutoPersist();

    // Step 3: Initialize event handlers
    console.log("🎯 Setting up event listeners...");
    initializeEventHandlers();

    // Step 4: Load and set theme
    const state = dataService.getState();
    const theme = state.ui?.theme || CONFIG.THEMES.LIGHT;
    applyTheme(theme);

    // Step 5: Render dashboard
    console.log("🎨 Rendering dashboard...");
    renderDashboard(state);

    // Step 6: Subscribe to state changes
    setupStateSubscription();

    console.log("✅ Application initialized successfully");
  } catch (error) {
    console.error("❌ Initialization failed:", error);
    handleInitializationError(error);
  }
}

/**
 * Setup state subscription for reactive updates
 */
function setupStateSubscription() {
  dataService.subscribe((eventType, payload, state) => {
    console.log(`📊 State changed: ${eventType}`);

    // Determine which sections to re-render based on event type
    switch (eventType) {
      case "transaction:added":
      case "transaction:updated":
      case "transaction:deleted":
        partialRender("balance", state);
        partialRender("transactions", state);
        partialRender("charts", state);
        partialRender("budgets", state);
        break;

      case "budget:added":
      case "budget:updated":
      case "budget:deleted":
        partialRender("budgets", state);
        break;

      case "filters:updated":
      case "filters:cleared":
        partialRender("transactions", state);
        break;

      case "ui:updated":
        // Handle UI changes
        if (state.ui?.theme) {
          applyTheme(state.ui.theme);
        }
        break;

      case "settings:updated":
        // Re-render balance with new currency
        partialRender("balance", state);
        break;

      default:
        // Full render for unknown events
        renderDashboard(state);
    }
  });
}

/**
 * Apply theme to document
 */
function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);

  const button = document.getElementById("theme-toggle");
  if (button) {
    button.textContent = theme === CONFIG.THEMES.LIGHT ? "🌙" : "☀️";
  }
}

/**
 * Handle initialization errors
 */
function handleInitializationError(error) {
  const container = document.getElementById("app");
  if (container) {
    container.innerHTML = `
      <div class="error-container">
        <div class="error-content">
          <h1>⚠️ Error</h1>
          <p>Failed to initialize the application:</p>
          <p style="color: #ef4444; font-family: monospace;">${error.message}</p>
          <button onclick="location.reload()">Try Again</button>
        </div>
      </div>
    `;
  }
}

/**
 * Handle unhandled errors
 */
window.addEventListener("error", (e) => {
  console.error("Unhandled error:", e.error);
});

window.addEventListener("unhandledrejection", (e) => {
  console.error("Unhandled promise rejection:", e.reason);
});

// Start application when DOM is ready
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initialize);
} else {
  initialize();
}

export { initialize };
