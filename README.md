# Movie Application

A modern, responsive movie discovery application built with React Native and Expo. This application allows users to browse popular movies, search for specific titles, save favorites, and view detailed information about each movie.

## Features

- **Home Screen**: Browse the latest and most popular movies
- **Search Functionality**: Find movies by title, genre, or keywords
- **Movie Details**: View comprehensive information about selected movies
- **User Profiles**: Personalized experience with user accounts
- **Saved Movies**: Bookmark your favorite movies for later
- **Modern UI**: Sleek, intuitive interface with smooth animations

## Tech Stack

- React Native
- Expo Router for navigation
- TypeScript for type safety
- TMDB API for movie data
- Tailwind CSS (via NativeWind) for styling

## Installation

### Prerequisites

- Node.js (v14 or later)
- npm or yarn
- Expo CLI
- iOS Simulator or Android Emulator (optional for mobile testing)

### Setup Instructions

1. Clone the repository:
   ```bash
   git clone https://github.com/RoshanTiwari07/Movie-Application.git
   cd Movie-Application

2. Install dependencies:
   npm install
   # or
   yarn install   

3. Create a .env file in the root directory with your TMDB API key:
   EXPO_PUBLIC_MOVIE_DB_API_KEY=your_tmdb_api_key_here
     To get an API key, register at https://www.themoviedb.org/settings/api

4. Start the development server:
   npx expo start

5. Run on your preferred platform:
   Press i for iOS simulator
   Press a for Android emulator
   Scan the QR code with Expo Go app on your physical device

Project Structure:

Movie_app/
├── app/                   # Main application screens
│   ├── (tabs)/           # Tab-based navigation screens
│   │   ├── index.tsx     # Home screen
│   │   ├── search.tsx    # Search screen
│   │   ├── saved.tsx     # Saved movies screen
│   │   ├── profile.tsx   # User profile screen
│   │   └── _layout.tsx   # Tab navigation layout
│   └── movies/           # Movie detail screens
│       └── [id].tsx      # Dynamic route for movie details
├── assets/               # Images, fonts, and static resources
├── components/           # Reusable UI components
├── constants/            # App constants and theme settings
├── services/             # API services and data fetching logic
└── types/                # TypeScript type definitions


API Integration
This application uses The Movie Database (TMDB) API to fetch movie data. Key endpoints used:

/discover/movie - Browse popular movies
/search/movie - Search for specific movies
/movie/{id} - Get detailed information about a specific movie

Contributing
Fork the repository
Create your feature branch: git checkout -b feature/amazing-feature
Commit your changes: git commit -m 'Add some amazing feature'
Push to the branch: git push origin feature/amazing-feature
Open a Pull Request
License
This project is licensed under the MIT License - see the LICENSE file for details.

Contact
Roshan Tiwari - roshan9tiwari@gmail.com

Project Link: https://github.com/RoshanTiwari07/Movie-Application ``````