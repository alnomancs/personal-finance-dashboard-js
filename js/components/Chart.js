/**
 * Chart Component
 * Canvas-based charts (no external library)
 */

export class Chart {
  constructor(canvasElement, options = {}) {
    this.canvas = canvasElement;
    this.ctx = this.canvas.getContext("2d");
    this.options = {
      type: "pie", // pie, doughnut, bar, line
      data: [],
      labels: [],
      colors: [
        "#3b82f6",
        "#ef4444",
        "#10b981",
        "#f59e0b",
        "#8b5cf6",
        "#ec4899",
      ],
      ...options,
    };

    this.setupCanvas();
  }

  /**
   * Setup canvas
   */
  setupCanvas() {
    // Handle DPI scaling for crisp rendering
    const rect = this.canvas.getBoundingClientRect();
    const dpi = window.devicePixelRatio || 1;

    this.canvas.width = rect.width * dpi;
    this.canvas.height = rect.height * dpi;

    this.ctx.scale(dpi, dpi);

    this.width = rect.width;
    this.height = rect.height;
  }

  /**
   * Render pie chart
   */
  renderPieChart() {
    if (this.options.data.length === 0) {
      this.renderEmpty();
      return;
    }

    const total = this.options.data.reduce((sum, val) => sum + val, 0);
    const centerX = this.width / 2;
    const centerY = this.height / 2;
    const radius = Math.min(this.width, this.height) / 2.5;

    let currentAngle = -Math.PI / 2;

    this.options.data.forEach((value, index) => {
      const sliceAngle = (value / total) * 2 * Math.PI;
      const endAngle = currentAngle + sliceAngle;

      // Draw slice
      this.ctx.fillStyle =
        this.options.colors[index % this.options.colors.length];
      this.ctx.beginPath();
      this.ctx.arc(centerX, centerY, radius, currentAngle, endAngle);
      this.ctx.lineTo(centerX, centerY);
      this.ctx.fill();

      // Draw label
      const labelAngle = currentAngle + sliceAngle / 2;
      const labelX = centerX + Math.cos(labelAngle) * (radius * 0.65);
      const labelY = centerY + Math.sin(labelAngle) * (radius * 0.65);

      const percentage = ((value / total) * 100).toFixed(0);
      this.ctx.fillStyle = "#fff";
      this.ctx.font = "bold 12px sans-serif";
      this.ctx.textAlign = "center";
      this.ctx.textBaseline = "middle";

      if (percentage > 5) {
        // Only show percentage if slice is large enough
        this.ctx.fillText(`${percentage}%`, labelX, labelY);
      }

      currentAngle = endAngle;
    });

    // Draw legend
    this.drawLegend();
  }

  /**
   * Render bar chart
   */
  renderBarChart() {
    if (this.options.data.length === 0) {
      this.renderEmpty();
      return;
    }

    const padding = 40;
    const availableWidth = this.width - padding * 2;
    const availableHeight = this.height - padding * 2;
    const barWidth = (availableWidth / this.options.data.length) * 0.8;
    const barGap = (availableWidth / this.options.data.length) * 0.2;

    const maxValue = Math.max(...this.options.data);
    const scale = availableHeight / maxValue;

    // Draw axes
    this.ctx.strokeStyle = "#ddd";
    this.ctx.lineWidth = 1;
    this.ctx.beginPath();
    this.ctx.moveTo(padding, this.height - padding);
    this.ctx.lineTo(this.width - padding, this.height - padding);
    this.ctx.stroke();

    this.ctx.beginPath();
    this.ctx.moveTo(padding, padding);
    this.ctx.lineTo(padding, this.height - padding);
    this.ctx.stroke();

    // Draw bars
    this.options.data.forEach((value, index) => {
      const x = padding + index * (barWidth + barGap) + barGap / 2;
      const barHeight = value * scale;
      const y = this.height - padding - barHeight;

      this.ctx.fillStyle =
        this.options.colors[index % this.options.colors.length];
      this.ctx.fillRect(x, y, barWidth, barHeight);

      // Draw label
      this.ctx.fillStyle = "#666";
      this.ctx.font = "12px sans-serif";
      this.ctx.textAlign = "center";
      this.ctx.fillText(
        this.options.labels[index] || "",
        x + barWidth / 2,
        this.height - padding + 20,
      );
    });
  }

  /**
   * Render line chart
   */
  renderLineChart() {
    if (this.options.data.length === 0) {
      this.renderEmpty();
      return;
    }

    const padding = 40;
    const availableWidth = this.width - padding * 2;
    const availableHeight = this.height - padding * 2;

    const maxValue = Math.max(...this.options.data);
    const pointSpacing = availableWidth / (this.options.data.length - 1 || 1);

    // Draw grid
    this.ctx.strokeStyle = "#f0f0f0";
    this.ctx.lineWidth = 1;
    for (let i = 0; i <= 5; i++) {
      const y = padding + (availableHeight / 5) * i;
      this.ctx.beginPath();
      this.ctx.moveTo(padding, y);
      this.ctx.lineTo(this.width - padding, y);
      this.ctx.stroke();
    }

    // Draw line
    this.ctx.strokeStyle = "#3b82f6";
    this.ctx.lineWidth = 2;
    this.ctx.beginPath();

    this.options.data.forEach((value, index) => {
      const x = padding + index * pointSpacing;
      const y = this.height - padding - (value / maxValue) * availableHeight;

      if (index === 0) {
        this.ctx.moveTo(x, y);
      } else {
        this.ctx.lineTo(x, y);
      }
    });

    this.ctx.stroke();

    // Draw points
    this.ctx.fillStyle = "#3b82f6";
    this.options.data.forEach((value, index) => {
      const x = padding + index * pointSpacing;
      const y = this.height - padding - (value / maxValue) * availableHeight;

      this.ctx.beginPath();
      this.ctx.arc(x, y, 4, 0, 2 * Math.PI);
      this.ctx.fill();
    });

    // Draw labels
    this.ctx.fillStyle = "#666";
    this.ctx.font = "12px sans-serif";
    this.ctx.textAlign = "center";
    this.options.labels.forEach((label, index) => {
      const x = padding + index * pointSpacing;
      this.ctx.fillText(label, x, this.height - padding + 20);
    });
  }

  /**
   * Draw legend
   */
  drawLegend() {
    const legendX = this.width - 200;
    const legendY = 20;
    const itemHeight = 20;

    this.options.labels.forEach((label, index) => {
      const y = legendY + index * itemHeight;

      // Color box
      this.ctx.fillStyle =
        this.options.colors[index % this.options.colors.length];
      this.ctx.fillRect(legendX, y, 12, 12);

      // Label
      this.ctx.fillStyle = "#333";
      this.ctx.font = "12px sans-serif";
      this.ctx.textAlign = "left";
      this.ctx.fillText(label, legendX + 18, y + 10);
    });
  }

  /**
   * Render empty state
   */
  renderEmpty() {
    this.ctx.fillStyle = "#f3f4f6";
    this.ctx.fillRect(0, 0, this.width, this.height);

    this.ctx.fillStyle = "#9ca3af";
    this.ctx.font = "16px sans-serif";
    this.ctx.textAlign = "center";
    this.ctx.textBaseline = "middle";
    this.ctx.fillText("No data to display", this.width / 2, this.height / 2);
  }

  /**
   * Clear canvas
   */
  clear() {
    this.ctx.clearRect(0, 0, this.width, this.height);
  }

  /**
   * Render chart
   */
  render() {
    this.clear();

    switch (this.options.type) {
      case "pie":
        this.renderPieChart();
        break;
      case "bar":
        this.renderBarChart();
        break;
      case "line":
        this.renderLineChart();
        break;
      default:
        this.renderEmpty();
    }
  }

  /**
   * Update chart data
   */
  update(data, labels) {
    this.options.data = data;
    this.options.labels = labels;
    this.render();
  }
}

export default Chart;
