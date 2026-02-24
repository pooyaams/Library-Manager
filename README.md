# 📚 Library Manager

A modern, responsive **Library Management System** built with React, focused on clean UI, solid state management, and realistic frontend architecture.

This project simulates a real-world library workflow including book inventory tracking, borrowing & returning books, and category-based filtering — all powered by a mock REST API.

---

## 🖼 Preview

![preview.png](public/images/preview.png)

---

## ✨ Features

- 📊 **Dashboard**
  - Total books
  - Borrowed books
  - Available books
- 📚 **All Books Page**
  - Search by title
  - Filter by category
- 🔄 **Borrowed Books Page**
  - View all currently borrowed books
- ➕ **Add New Book**
  - Schema-based form validation
- 🪟 **Book Details Modal**
  - Borrow a book
  - Return a borrowed book
  - Delete a book
- 🌗 **Dark / Light Mode**
- 📱 **Fully Responsive UI**
- 💀 **Skeleton Loading States**
- 🔔 Toast & alert feedback

---

## 🧠 Technical Highlights

- Server-state management using **TanStack React Query**
- Form handling with **React Hook Form + Zod**
- Client-side routing with **React Router v7**
- Mock REST API using **json-server**
- Modular component structure
- Clear separation between UI, logic, and data layer

---

## 🛠 Tech Stack

### Frontend
- React 19
- React Router 7
- TanStack React Query v5
- Tailwind CSS v4
- React Hook Form
- Zod
- Axios

### UI & UX
- Dark / Light Mode
- Skeleton loaders
- SweetAlert2
- React Hot Toast
- React Icons

### Tooling
- Vite
- ESLint
- json-server (mock backend)

---

## 📂 Project Structure

```
src/
│── components/        # Reusable UI components
│── pages/             # Application pages
│── hooks/             # Custom hooks
│── services/          # API & data-fetching logic
│── context/           # Global state (theme, etc.)
│── validators/        # Zod schemas
│── assets/            # Static assets
```

---

## 🚀 Getting Started

### 1. Clone the repository
```bash
git clone https://github.com/your-username/library-manager.git
cd library-manager
```

### 2. Install dependencies
```bash
npm install
```

### 3. Start mock API server
```bash
npm run server
```

### 4. Run development server
```bash
npm run dev
```

---

## 🔮 Possible Improvements

- Authentication & role-based access
- Real backend integration
- Optimistic updates
- Unit & integration testing
- Accessibility improvements (ARIA)

---

## 📌 Notes

This project is **frontend-focused**.  
The backend is mocked intentionally to emphasize UI architecture, state management, and data flow.

---

## 👤 Author

Developed by **Pooya**
