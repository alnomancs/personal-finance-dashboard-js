/**
 * Toast Notification System
 * Non-blocking user feedback
 */

import CONFIG from "../config/constants.js";

/**
 * Show toast notification
 */
export function showToast(
  message,
  type = "info",
  duration = CONFIG.UI.TOAST_DURATION,
) {
  const container = document.getElementById("toast-container");
  if (!container) return;

  const toast = document.createElement("div");
  toast.className = `toast toast-${type}`;
  toast.setAttribute("role", "alert");

  const icons = {
    success: "✓",
    error: "✕",
    warning: "⚠",
    info: "ℹ",
  };

  toast.innerHTML = `
    <span class="toast-icon">${icons[type] || icons.info}</span>
    <span class="toast-message">${message}</span>
    <button class="toast-close" aria-label="Close notification">&times;</button>
  `;

  container.appendChild(toast);

  // Close button
  toast.querySelector(".toast-close")?.addEventListener("click", () => {
    removeToast(toast);
  });

  // Auto-remove after duration
  const timeout = setTimeout(() => {
    removeToast(toast);
  }, duration);

  // Stop timer on hover
  toast.addEventListener("mouseenter", () => clearTimeout(timeout));
  toast.addEventListener("mouseleave", () => {
    const newTimeout = setTimeout(() => {
      removeToast(toast);
    }, duration);
  });

  return toast;
}

/**
 * Remove toast notification
 */
function removeToast(toast) {
  toast.classList.add("toast-removing");

  setTimeout(() => {
    toast.remove();
  }, 300);
}

/**
 * Clear all toasts
 */
export function clearAllToasts() {
  const container = document.getElementById("toast-container");
  container?.querySelectorAll(".toast").forEach((toast) => {
    removeToast(toast);
  });
}

export default { showToast, clearAllToasts };
