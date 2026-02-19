/**
 * Modal Component
 * Generic reusable modal dialog
 */

export class Modal {
  constructor(elementId, options = {}) {
    this.modal = document.getElementById(elementId);
    this.overlay = this.modal?.querySelector(".modal-overlay");
    this.closeButtons = this.modal?.querySelectorAll(
      ".modal-close, .modal-close-btn",
    );

    this.options = {
      onOpen: options.onOpen || (() => {}),
      onClose: options.onClose || (() => {}),
      closeOnOverlay: options.closeOnOverlay !== false,
      closeOnEscape: options.closeOnEscape !== false,
      ...options,
    };

    this.setupEventListeners();
  }

  /**
   * Setup event listeners
   */
  setupEventListeners() {
    if (!this.modal) return;

    // Close button listeners
    this.closeButtons.forEach((btn) => {
      btn.addEventListener("click", () => this.close());
    });

    // Overlay click to close
    if (this.options.closeOnOverlay) {
      this.overlay?.addEventListener("click", () => this.close());
    }

    // Escape key to close
    if (this.options.closeOnEscape) {
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && this.isOpen()) {
          this.close();
        }
      });
    }

    // Prevent overlay click from closing when clicking modal content
    this.modal
      ?.querySelector(".modal-content")
      ?.addEventListener("click", (e) => {
        e.stopPropagation();
      });
  }

  /**
   * Open modal
   */
  open() {
    if (!this.modal) {
      console.warn("Modal element not found");
      return;
    }

    this.modal.setAttribute("aria-hidden", "false");
    this.modal.style.display = "flex";

    // Trigger animation
    setTimeout(() => {
      this.modal.classList.add("modal-open");
    }, 10);

    // Prevent body scroll
    document.body.style.overflow = "hidden";

    this.options.onOpen();
  }

  /**
   * Close modal
   */
  close() {
    if (!this.modal) return;

    this.modal.classList.remove("modal-open");

    setTimeout(() => {
      this.modal.setAttribute("aria-hidden", "true");
      this.modal.style.display = "none";
      document.body.style.overflow = "";
      this.options.onClose();
    }, 300);
  }

  /**
   * Toggle modal
   */
  toggle() {
    if (this.isOpen()) {
      this.close();
    } else {
      this.open();
    }
  }

  /**
   * Check if modal is open
   */
  isOpen() {
    return this.modal?.getAttribute("aria-hidden") === "false";
  }

  /**
   * Set modal content
   */
  setContent(content) {
    const contentArea = this.modal?.querySelector(".modal-content");
    if (contentArea) {
      contentArea.innerHTML = content;
    }
  }

  /**
   * Get form data from modal
   */
  getFormData(formSelector = "form") {
    const form = this.modal?.querySelector(formSelector);
    if (!form) return {};

    const formData = new FormData(form);
    return Object.fromEntries(formData);
  }

  /**
   * Clear form in modal
   */
  clearForm(formSelector = "form") {
    const form = this.modal?.querySelector(formSelector);
    if (form) {
      form.reset();
    }
  }

  /**
   * Set form values
   */
  setFormValues(values, formSelector = "form") {
    const form = this.modal?.querySelector(formSelector);
    if (!form) return;

    Object.keys(values).forEach((key) => {
      const input = form.querySelector(`[name="${key}"]`);
      if (input) {
        input.value = values[key];
      }
    });
  }

  /**
   * Show error message in modal
   */
  showError(message, fieldName = null) {
    if (fieldName) {
      const input = this.modal?.querySelector(`[name="${fieldName}"]`);
      if (input) {
        input.classList.add("error");
        const errorDiv = document.createElement("div");
        errorDiv.className = "form-error";
        errorDiv.textContent = message;
        input.after(errorDiv);
      }
    } else {
      const errorDiv = document.createElement("div");
      errorDiv.className = "modal-error";
      errorDiv.textContent = message;
      this.modal?.querySelector(".modal-content")?.prepend(errorDiv);
    }
  }

  /**
   * Clear errors
   */
  clearErrors() {
    this.modal?.querySelectorAll(".error").forEach((el) => {
      el.classList.remove("error");
    });
    this.modal?.querySelectorAll(".form-error, .modal-error").forEach((el) => {
      el.remove();
    });
  }

  /**
   * Disable submit button
   */
  disableSubmit() {
    const btn = this.modal?.querySelector('[type="submit"]');
    if (btn) {
      btn.disabled = true;
      btn.classList.add("btn-loading");
    }
  }

  /**
   * Enable submit button
   */
  enableSubmit() {
    const btn = this.modal?.querySelector('[type="submit"]');
    if (btn) {
      btn.disabled = false;
      btn.classList.remove("btn-loading");
    }
  }
}

export default Modal;
