import React, { useState } from "react";
import "./App.css";

function App() {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div
      className={
        darkMode
          ? "dark bg-gray-900 text-white min-h-screen"
          : "bg-gradient-to-br from-purple-100 to-blue-100 text-gray-900 min-h-screen"
      }
    >
      <div className="p-6 flex flex-col items-center">
        <h1 className="text-3xl font-bold mb-6">React Flashcards App</h1>
        <button
          className="absolute top-6 right-6 px-4 py-2 rounded bg-gray-300 dark:bg-gray-700"
          onClick={() => setDarkMode(!darkMode)}
        >
          {darkMode ? "Light Mode" : "Dark Mode"}
        </button>

        {/* Your content here */}
        <p className="mt-4">Welcome to the Flashcard App!</p>
      </div>
    </div>
  );
}

export default App;