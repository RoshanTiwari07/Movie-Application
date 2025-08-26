# 🎬 Movie Application

A **modern, responsive movie discovery application** built with **React Native** and **Expo**.  
This app allows users to browse popular movies, search by title/genre, view detailed information, and save favorites — all with a sleek, intuitive interface.

---

## ✨ Features

- 🏠 **Home Screen** – Browse the latest and most popular movies  
- 🔍 **Search** – Find movies by title, genre, or keywords  
- 🎥 **Movie Details** – Get comprehensive info about selected movies  
- 👤 **User Profiles** – Personalized experience with user accounts  
- 💾 **Saved Movies** – Bookmark your favorites for later  
- 🎨 **Modern UI** – Smooth animations & responsive design  

---

## 🛠️ Tech Stack

- ⚛️ [React Native](https://reactnative.dev/)  
- 🚀 [Expo Router](https://expo.github.io/router/docs) (Navigation)  
- 🟦 [TypeScript](https://www.typescriptlang.org/) (Type Safety)  
- 🎬 [TMDB API](https://www.themoviedb.org/documentation/api) (Movie Data)  
- 🎨 [NativeWind (Tailwind CSS)](https://www.nativewind.dev/) for Styling  

---

## 📦 Installation & Setup

### ✅ Prerequisites
- [Node.js](https://nodejs.org/) (v14 or later)  
- npm or yarn  
- [Expo CLI](https://docs.expo.dev/get-started/installation/)  
- iOS Simulator / Android Emulator (optional for testing)  

### ⚙️ Steps

1. **Clone the repository**
   ```bash
   git clone https://github.com/RoshanTiwari07/Movie-Application.git
   cd Movie-Application

2. Install dependencies
   ```
   npm install
   ```

4. Configure Environment Variables

   ``` Create a .env file in the root directory and add your TMDB API key:
     EXPO_PUBLIC_MOVIE_DB_API_KEY=your_tmdb_api_key_here
   ```

5. Start the development server:
   ```
   npx expo start
   ```
6. Run on your preferred platform

   Press i → Launch iOS Simulator

   Press a → Launch Android Emulator

   Scan QR Code in Expo Go App (for physical device testing)
   


## 📂 Project Structure

```plaintext
Movie_app/
├── app/                # Main application screens
│   ├── (tabs)/         # Tab-based navigation screens
│   │   ├── index.tsx   # Home screen
│   │   ├── search.tsx  # Search screen
│   │   ├── saved.tsx   # Saved movies screen
│   │   ├── profile.tsx # User profile screen
│   │   └── _layout.tsx # Tab navigation layout
│   └── movies/
│       └── [id].tsx    # Dynamic route for movie details
│
├── assets/             # Images, fonts, static resources
├── components/         # Reusable UI components
├── constants/          # App constants & theme settings
├── services/           # API services & data fetching logic
└── types/              # TypeScript type definitions
```


🔗 API Integration

   This app uses the TMDB API for fetching movie data.

Key Endpoints:

   /discover/movie → Browse popular movies

   /search/movie → Search for specific movies

   /movie/{id} → Get detailed movie info

🤝 Contributing

1. Fork the repository

2. Create your feature branch:
```
git checkout -b feature/amazing-feature
```

3. Commit changes:
```
git commit -m "Add some amazing feature"
```

4. Push to branch:
```
git push origin feature/amazing-feature
```
5. Open a Pull Request


📧 Contact

  👤 Roshan Tiwari
  📩 Email: roshan9tiwari@gmail.com

  🔗 Project Link: Movie-Application


---

