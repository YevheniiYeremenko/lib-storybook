# React Component Library Assessment

This project is a small React component library built with Vite, TypeScript, and Storybook. It includes three reusable UI components: Input, Toast, and SidebarMenu, each with multiple states and configurations.

## Setup Instructions

### Prerequisites

- Node.js (version 18 or later)
- npm

### Installation

1. Clone this repository:
   ```bash
   git clone <repository-url>
   cd my-lib
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run Storybook to view the components:
   ```bash
   npm run storybook
   ```
   This will start the Storybook development server at `http://localhost:9001`.

4. Build the library (optional):
   ```bash
   npm run build-storybook
   ```

## Component Overview

### 1. Input Component

A smart input component supporting multiple types with additional features.

**Features:**
- Supports `text`, `password`, and `number` types
- Password visibility toggle
- Clearable input with X button
- Number input with increment/decrement buttons

**Screenshots:**

Text input:
![Input Text](assets/screenshots/Text.png)

Text input with clearable:
![Input Text With Clearable](assets/screenshots/Text%20With%20Clearable.png)

Password input:
![Input Password](assets/screenshots/Password.png)

Password input with clearable:
![Input Password With Clearable](assets/screenshots/Password%20With%20Clearable.png)

Number input:
![Input Number](assets/screenshots/Number.png)

Number input with clearable:
![Input Number With Clearable](assets/screenshots/Number%20With%20Clearable.png)

### 2. Toast Component

A notification toast component that appears at the bottom right with auto-dismiss and transitions.

**Features:**
- Types: `success`, `error`, `warning`, `info`
- Auto-dismiss with configurable duration
- Manual close button (optional)
- Fade transition animation
- Fixed positioning at bottom right

**Screenshots:**

Info toast:
![Toast Info](assets/screenshots/Info.png)

Success toast:
![Toast Success](assets/screenshots/Success.png)

### 3. SidebarMenu Component

A nested sidebar navigation menu with sliding animation.

**Features:**
- Slides in from the right
- Expandable nested submenus
- Closes on background click
- Supports hierarchical navigation items

**Screenshots:**

Sidebar open (default):
![Sidebar Default](assets/screenshots/Default.png)

## Development Guidelines

This project follows:
- **TypeScript** for type safety
- **Functional components** with hooks
- **ESLint + Prettier** (config available) for consistent formatting
- **CSS Modules** for scoped styling
- **Storybook** for component documentation and visual testing

## How to Review

The components focus on:
- Modularity and reusability
- Proper TypeScript typing
- Accessibility considerations (included in Storybook)
- Creative yet practical UI implementations
- Clean, readable code structure

All components are fully implemented with multiple story variants to demonstrate different props and states.
