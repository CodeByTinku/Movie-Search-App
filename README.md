![Movie Search App Banner](./public/movie_search_banner.png)

# 🎬 Movie Search App

<div align="center">

  **A stunning, responsive movie discovery platform built with modern web technologies.**
  
  [![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://reactjs.org/)
  [![Redux](https://img.shields.io/badge/Redux-593D88?style=for-the-badge&logo=redux&logoColor=white)](https://redux.toolkit.js.org/)
  [![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
  [![Vite](https://img.shields.io/badge/Vite-B73BFE?style=for-the-badge&logo=vite&logoColor=FFD62E)](https://vitejs.dev/)

</div>

---

## ✨ Features

🔍 **Instant Search**  
Find movies instantly by title with results fetched from the OMDB API.

🔥 **Popular Movies**  
Discover trending and popular movies right on the home page.

📄 **Detailed Insights**  
Click on any movie to reveal deep details: Plot, Cast, Director, Awards, and Ratings.

🌗 **Dark & Light Mode**  
Switch between a sleek Dark Mode and a clean Light Mode with a single click. Preference is saved automatically!

❤️ **Watchlist / Favorites**  
Save your favorite movies with a single heart click! Add/remove from any movie card or the detail page. Your watchlist is **persisted in `localStorage`** — it survives browser refreshes. A badge on the Navbar always shows how many movies you've saved.

📱 **Fully Responsive**  
Optimized for all devices - from large desktops to mobile phones.

⚡ **State of the Art**  
Powered by **Redux Toolkit** and **Async Thunks** for seamless data fetching and state management.

---

## 🛠️ Tech Stack

| Category | Technology | Description |
| :--- | :--- | :--- |
| **Frontend Framework** | ⚛️ React (Vite) | Fast, component-based UI |
| **State Management** | 🔄 Redux Toolkit | Predictable state container |
| **Styling** | 🎨 Tailwind CSS | Utility-first CSS framework |
| **Routing** | 🛣️ React Router DOM | Client-side routing |
| **API Integration** | 📡 Axios | Promise based HTTP client |
| **Icons** | 🎭 Lucide React | Beautiful & consistent icons |

---

## 🚀 Getting Started

Follow these steps to run the project locally:

### 1️⃣ Clone the Repository
```bash
git clone <your-repo-url>
cd movie-search-app
```

### 2️⃣ Install Dependencies
```bash
npm install
```

### 3️⃣ Run Development Server
```bash
npm run dev
```

### 4️⃣ Explore!
Open your browser and navigate to:
`http://localhost:5173`

---

## 📸 Screenshots

![image can't loading!](<Screenshot 2026-02-05 094948.png>)

---

## 📂 Project Structure

```bash
src/
├── 📂 app               # Redux store configuration
├── 📂 components        # Reusable UI components (Navbar, Cards, etc.)
├── 📂 features
│   ├── 📂 movies        # Movie search & details Redux slice
│   ├── 📂 theme         # Dark/Light mode slice
│   └── 📂 watchlist     # ❤️ Watchlist slice (localStorage persistence)
├── 📂 pages             # Application pages (Home, MovieDetails, WatchlistPage)
└── 📂 services          # API configuration & endpoints
```

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

<div align="center">
  <sub>Built with ❤️ by Tinku Shekhar Das</sub>
</div>
