# DataFlow Analytics Dashboard

# Project Overview

DataFlow Analytics Dashboard is a modern web-based analytics interface that provides a clear, high-level view of system usage and performance through a structured, card-based layout. It displays key metrics such as total and active users, unique logins, workflow queries, response times, firewall API calls, and query distribution by source, all visualized using interactive charts and progress indicators. The dashboard includes time-range filtering and manual refresh controls, allowing users to quickly analyze trends, identify spikes, and monitor performance over time.

## 📦 Tech Stack

Vue – Frontend framework
TypeScript – Static typing
PrimeVue – UI component library
PrimeFlex – Responsive utility classes
Highcharts – Charting library

# 🛠️ Installation & Setup

### Prerequisites

- Node.js 16+ and npm

### Install Dependencies

```bash
npm install
```

### Run Development Server

```bash
npm run dev
```

The app will open at `http://localhost:3000`

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

# Key decisions and trade-offs

1. PrimeVue + PrimeFlex for UI

# Decision:

Used PrimeVue components along with PrimeFlex utility classes.

# Reason:

This speeds up development, ensures consistent UI/UX, and provides built-in accessibility and responsive behavior.

# Trade-off:

Less granular control compared to fully custom CSS, and some dependency on framework-specific styling conventions.

2. Vue 3 Composition API with <script setup>

# Decision:

Adopted the Composition API and <script setup> syntax throughout the project.

# Reason:

Improves readability, reduces boilerplate, and makes the codebase easier to scale and maintain.

# Trade-off:

Slightly higher learning curve for developers unfamiliar with Composition API patterns.

3. No Global State Management

# Decision:

Avoided using Pinia or Vuex.

# Reason:

The application scope is limited, and local component state was sufficient for managing dashboard data.

# Trade-off:

If the app grows or requires shared state across multiple views, introducing a state management library would become necessary.
