<div align="center">

# 🏊‍♂️ 42 School Pool Tracker

**The Ultimate Interactive Dashboard for 42 Piscine Students**

[![React](https://img.shields.io/badge/React_19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](#)
[![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)](#)
[![Vite](https://img.shields.io/badge/Vite-B73BFE?style=for-the-badge&logo=vite&logoColor=FFD62E)](#)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](#)

A fast, modern, and highly responsive web application designed to help 42 School students track their Piscine (Pool) progress, manage exercises, and organize their learning journey efficiently.

[Explore Features](#-key-features) • [Installation](#-getting-started) • [Tech Stack](#️-tech-stack)

</div>

---

## 📖 About The Project

Surviving the **42 School Piscine** requires extreme organization and focus. This tracker provides students with a beautifully crafted interface to monitor their daily progress across all modules, including **C** and **Shell** exercises. 

It eliminates the chaos of keeping track of what's completed, what's in progress, and what needs to be done next, allowing students to focus purely on coding.

---

## ✨ Key Features

- 📊 **Smart Progress Tracking:** Automatically calculates your completion percentage for C and Shell exercises.
- 💾 **Local Storage Persistence:** Your progress (Not Started, In Progress, Completed) is safely stored in your browser. No database required!
- 🔍 **Advanced Filtering & Search:** Quickly find exercises by day, level, specific skills, or completion status.
- 📑 **Categorized Hub:** Organized tabs for Lessons, Exercises, Projects, and External Resources.
- 🎨 **Sleek UI/UX:** Dark-themed, immersive interface powered by Tailwind CSS, featuring smooth hover effects and status indicators.
- ⚡ **Blazing Fast:** Built with React 19 and Vite for instant load times and optimal performance.

---

## 🛠️ Tech Stack

* **Core Framework:** [React 19](https://react.dev/)
* **Language:** [TypeScript](https://www.typescriptlang.org/) for robust type safety
* **Build Tool:** [Vite](https://vitejs.dev/)
* **Styling:** [Tailwind CSS](https://tailwindcss.com/) (Custom UI components with `stone`, `teal`, and `cyan` accents)

---

## 📂 Project Structure

```text
42-school-pool/
├── 📄 index.html                 # Application entry point
├── 📁 components/                # Reusable React UI Components
│   ├── 📄 Header.tsx             # Main header with progress bars
│   ├── 📄 Tabs.tsx               # Navigation between categories
│   ├── 📄 FilterBar.tsx          # Search and skill filtering logic
│   ├── 📄 CardGrid.tsx           # Grid layout for items
│   ├── 📄 ExerciseCard.tsx       # Individual exercise display card
│   ├── 📄 DetailModal.tsx        # In-depth view & status updater
│   └── 📄 ResourcesView.tsx      # External learning materials
├── 📁 hooks/                     
│   └── 📄 useLocalStorage.ts     # Custom hook for data persistence
├── 📄 App.tsx                    # Main application logic & state management
├── 📄 constants.ts               # Core data structure & exercises list
├── 📄 types.ts                   # Global TypeScript interfaces
├── 📄 vite.config.ts             # Vite bundler configuration
└── 📄 package.json               # Project dependencies
