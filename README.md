# Employee Management System

A robust and intuitive Employee Management System built with **React** and **Vite**, featuring a dual-dashboard interface for Administrators and Employees. This application allows for efficient task delegation, tracking, and management within an organization.

## 🚀 Features

### For Administrators
- **Comprehensive Dashboard**: View an overview of all employees and their respective task statuses.
- **Task Creation**: Easily create and assign tasks to specific employees with titles, descriptions, dates, and categories.
- **Real-time Tracking**: Monitor the progress of tasks (New, Active, Completed, Failed) across the entire workforce.

### For Employees
- **Personalized Dashboard**: A dedicated space to view assigned tasks and track personal performance metrics.
- **Task Lifecycle Management**: Employees can interact with tasks:
  - **Accept**: Mark a new task as active.
  - **Complete**: Finalize active tasks.
  - **Fail**: Report tasks that couldn't be completed.
- **Summary Statistics**: Quick access to the count of active, new, completed, and failed tasks.

## 🛠️ Tech Stack

- **Frontend**: [React 19](https://react.dev/)
- **Build Tool**: [Vite](https://vitejs.dev/)
- **Styling**: [Tailwind CSS 4](https://tailwindcss.com/)
- **State Management**: React Context API (AuthContext)
- **Storage**: Browser LocalStorage (for data persistence and initial seed data)

## 📦 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) (latest LTS recommended)
- npm or yarn

### Installation

1. **Clone the repository**:
   ```bash
   git clone <repository-url>
   cd employee-management-system
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm run dev
   ```

## 🔐 Credentials for Testing

### Admin
- **Email**: `admin@me.com`
- **Password**: `123`

### Employee
- **Email**: `employee1@example.com` (to `employee5@example.com`)
- **Password**: `123`

## 📁 Project Structure

- `src/components`: Reusable UI components for dashboards and task management.
- `src/context`: Authentication context for managing user state.
- `src/utils`: LocalStorage utilities and seed data.
- `src/App.jsx`: Main application logic and routing.
