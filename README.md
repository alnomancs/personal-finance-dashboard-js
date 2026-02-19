# Personal Finance Dashboard

A production-grade **Personal Finance Dashboard** built with **Vanilla JavaScript** (no frameworks, no external chart libraries). Complete state management, persistent storage, and modular architecture.

## ✨ Features

### Core Features

- ✅ **Transaction Management** - Add, edit, delete transactions
- ✅ **Budget Tracking** - Create and monitor budgets by category
- ✅ **Financial Analytics** - Pie charts and trend analysis
- ✅ **Category Filtering** - Filter transactions by type, category, and month
- ✅ **Persistent Storage** - Auto-save to localStorage
- ✅ **Responsive Design** - Works on desktop, tablet, and mobile
- ✅ **Dark Mode** - Toggle between light and dark themes

### Architecture

- ✅ **Modular Design** - Clean separation of concerns
- ✅ **State Management** - Single source of truth pattern
- ✅ **Event Delegation** - Efficient event handling
- ✅ **Reactive Rendering** - Smart partial re-renders
- ✅ **Canvas Charts** - Native implementation (no dependencies)
- ✅ **Form Validation** - Comprehensive input validation
- ✅ **Error Handling** - Graceful error management

## 🗂️ Project Structure

```
personal-finance-dashboard/
│
├── index.html                    # Semantic HTML structure
│
├── assets/
│   └── icons/                    # Icon assets
│
├── css/
│   ├── base.css                 # Reset, variables, globals
│   ├── layout.css               # Grid, flexbox, spacing
│   ├── components.css           # Cards, buttons, modals
│   └── themes.css               # Light/dark mode
│
├── js/
│   ├── app.js                   # Application bootstrap
│   │
│   ├── config/
│   │   └── constants.js         # Config & defaults
│   │
│   ├── state/
│   │   └── store.js             # State management
│   │
│   ├── services/
│   │   ├── storage.js           # localStorage wrapper
│   │   └── dataService.js       # CRUD & sync
│   │
│   ├── utils/
│   │   ├── calculations.js      # Financial math
│   │   ├── formatters.js        # Display formatting
│   │   └── validators.js        # Input validation
│   │
│   ├── components/
│   │   ├── TransactionList.js   # Transaction component
│   │   ├── BudgetCard.js        # Budget component
│   │   ├── Chart.js             # Canvas charts
│   │   └── Modal.js             # Generic modal
│   │
│   ├── ui/
│   │   ├── index.js             # Render orchestrator
│   │   ├── renderDashboard.js   # Balance summary
│   │   ├── renderTransactions.js # Transaction list
│   │   ├── renderBudgets.js     # Budget cards
│   │   └── renderCharts.js      # Charts
│   │
│   └── events/
│       ├── handlers.js          # Event delegation
│       └── toasts.js            # Notifications
│
└── README.md                     # This file
```

## 🚀 Getting Started

### Installation

1. Clone or download the project:

```bash
git clone https://github.com/yourusername/personal-finance-dashboard.git
cd personal-finance-dashboard
```

2. Open `index.html` in a modern web browser:

```bash
# Option 1: Direct open
open index.html

# Option 2: Using a local server (recommended)
python3 -m http.server 8000
# Then visit http://localhost:8000
```

**Note:** The application requires a modern browser with ES6 module support:

- Chrome/Edge 61+
- Firefox 67+
- Safari 10.1+

### Using a Local Server

For development with modules, a local server is recommended:

```bash
# Python
python3 -m http.server 8000

# Node.js
npx http-server

# PHP
php -S localhost:8000
```

## 💡 Usage

### Adding a Transaction

1. Click **"+ Add Transaction"** button
2. Select transaction type (Income/Expense)
3. Choose category from dropdown
4. Enter amount and date
5. Add optional description
6. Click **"Save Transaction"**

### Creating a Budget

1. Click **"+ Add Budget"** button
2. Select category (expense categories only)
3. Set monthly limit
4. Configure alert threshold (default: 80%)
5. Click **"Save Budget"**

### Filtering Transactions

Use the filter controls to view:

- **By Category** - Select specific category
- **By Type** - Income or Expense only
- **By Month** - Historical data

### Theme Toggle

Click the moon/sun icon (🌙/☀️) in header to switch themes

### Settings

Click the settings icon (⚙️) to:

- Change currency
- Toggle notifications
- Manage preferences

## 🏗️ Architecture & Design Patterns

### State Management (Store)

Single source of truth using observer pattern:

```javascript
// Mutations only happen through store methods
store.addTransaction(transactionData);
store.addBudget(budgetData);
store.updateSettings(newSettings);

// Subscribe to changes
store.subscribe((eventType, payload, state) => {
  // React to state changes
});
```

### Data Flow

```
User Action
    ↓
Event Handler
    ↓
Data Service (CRUD)
    ↓
Store (State Mutation)
    ↓
Auto-persist (localStorage)
    ↓
State Subscription
    ↓
Partial Re-render (UI Update)
```

### Component System

Reusable, data-driven components:

```javascript
// Components receive data, not state
const list = new TransactionList(transactions, {
  editable: true,
  onEdit: handleEdit,
  onDelete: handleDelete,
});

// Return DOM elements
element.appendChild(list.getDOMElement());
```

### Separation of Concerns

- **Store** - Pure state mutations only
- **Services** - CRUD & persistence logic
- **Components** - Reusable UI elements
- **Utils** - Calculations, formatting, validation
- **UI** - Rendering orchestration
- **Events** - Event delegation & handling

## 🎨 Theming

### Light/Dark Mode

Automatic theme switching with CSS variables:

- Light theme optimized for daytime use
- Dark theme reduces eye strain
- Smooth transitions between themes
- Respects system preferences (auto mode)

### Customization

Edit CSS variables in `css/base.css`:

```css
:root {
  --color-primary: #3b82f6;
  --color-success: #10b981;
  --color-danger: #ef4444;
  /* ...more variables */
}
```

## 📊 Charts

### Expense by Category (Pie Chart)

- Shows top 6 expense categories
- Automatically calculated from transactions
- Color-coded segments
- Legend display

### Monthly Trend (Line Chart)

- Displays last 6 months of expenses
- Smooth line visualization
- Grid background
- Month labels

### Canvas Implementation

Charts are rendered directly to canvas (no external libraries):

```javascript
const chart = new Chart(canvas, {
  type: "pie",
  data: [100, 200, 150],
  labels: ["Food", "Transport", "Utilities"],
  colors: ["#ef4444", "#f97316", "#eab308"],
});

chart.render();
```

## 💾 Data Persistence

### LocalStorage

- Automatically saves on every state change
- 500ms debounce to optimize performance
- Graceful fallback to in-memory storage if unavailable
- Data is serialized as JSON

### Storage Keys

```javascript
pfd_state; // Main application state
pfd_settings; // User settings
pfd_theme; // Theme preference
```

### Export/Import

```javascript
// Export all data
const exported = dataService.exportData();

// Import data
dataService.importData(exported);
```

## 🔍 Validation

### Form Validation

- **Amount** - Must be between $0.01 and $999,999.99
- **Date** - Cannot be in future
- **Category** - Must be valid category
- **Description** - Max 500 characters

### Error Handling

All validation errors are displayed in modals with specific field highlighting.

## ⌨️ Keyboard Support

- **Escape** - Close modals
- **Enter** - Submit forms
- **Tab** - Navigate form inputs
- **Tab + Focus** - Keyboard navigation for all interactive elements

## 📱 Responsive Design

### Breakpoints

- **Mobile** - < 480px
- **Tablet** - 480px - 1024px
- **Desktop** - 1024px+

Mobile-first approach with progressive enhancement.

## 🎯 Performance

### Optimization Techniques

- **Partial Re-renders** - Only update changed sections
- **Event Delegation** - Single listener instead of many
- **Debounced Persistence** - 500ms debounce on saves
- **CSS Containment** - Limit recalculation scope
- **DPI-Aware Canvas** - Crisp charts on all devices

### Browser DevTools

Enable in console:

```javascript
// View current state
store.debug();

// View storage info
dataService.getStorageInfo();
```

## 🛠️ Development

### File Organization

```
config/     → Configuration & defaults
state/      → State management
services/   → Data & persistence
utils/      → Helpers & utilities
components/ → Reusable UI components
ui/         → Rendering logic
events/     → Event handlers
```

### Adding New Features

#### 1. Add to Constants

```javascript
// config/constants.js
CATEGORIES: {
  EXPENSE: [{ id: "new_cat", label: "New Category", icon: "📌" }];
}
```

#### 2. Add Store Method

```javascript
// state/store.js
newFeature(data) {
  // Mutation logic
  this.notifyListeners('feature:added', newData);
}
```

#### 3. Add Data Service

```javascript
// services/dataService.js
featureOperation(data) {
  const result = store.newFeature(data);
  this.persistState();
  return result;
}
```

#### 4. Add Event Handler

```javascript
// events/handlers.js
document.addEventListener("click", (e) => {
  if (e.target.matches(".feature-btn")) {
    handleFeatureClick();
  }
});
```

#### 5. Add Rendering

```javascript
// ui/renderFeature.js
export function renderFeature(state) {
  const container = document.getElementById("feature");
  // Render logic
}
```

## 🐛 Troubleshooting

### Modules not loading?

- Use a local server (not `file://` protocol)
- Check browser console for CORS errors
- Verify file paths are correct

### Data not persisting?

- Check localStorage is enabled
- Verify browser quota not exceeded
- Check console for storage errors

### Charts not rendering?

- Ensure canvas elements exist in HTML
- Check transactions data is populated
- Verify Chart class is imported

## 📋 Browser Support

| Browser | Version | Support          |
| ------- | ------- | ---------------- |
| Chrome  | 61+     | ✅ Full          |
| Firefox | 67+     | ✅ Full          |
| Safari  | 10.1+   | ✅ Full          |
| Edge    | 79+     | ✅ Full          |
| IE 11   | -       | ❌ Not supported |

## 📄 License

MIT License - Feel free to use this project for personal or commercial purposes.

## 🤝 Contributing

Contributions welcome! Please:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📞 Support

For issues, questions, or suggestions:

- Open an issue on GitHub
- Check existing documentation
- Review code comments

## 🎓 Learning Resources

This project demonstrates:

- **ES6 Modules** - Import/export patterns
- **State Management** - Single source of truth
- **Event Delegation** - Efficient DOM event handling
- **Canvas API** - Drawing charts without libraries
- **LocalStorage API** - Browser persistence
- **Component Pattern** - Reusable, data-driven components
- **Responsive Design** - Mobile-first CSS
- **Form Validation** - Input validation patterns
- **Error Handling** - Graceful error management

## 🚀 Roadmap

Potential future enhancements:

- [ ] Recurring transactions
- [ ] Budget insights (spending trends, projections)
- [ ] Data export (CSV, PDF)
- [ ] Savings goals
- [ ] PIN lock for security
- [ ] Multi-currency support
- [ ] Custom categories
- [ ] Advanced filtering
- [ ] Transaction notes/attachments
- [ ] Analytics dashboard

## 🎉 Credits

Built as a production-grade example of vanilla JavaScript architecture, demonstrating best practices for:

- Frontend state management
- Component-based design
- Data persistence
- User interface patterns
- Performance optimization

---

**Version:** 1.0.0  
**Last Updated:** January 2026  
**Built with:** Vanilla JavaScript, HTML5, CSS3

Enjoy managing your finances! 💰
