// ✅ Imports must be at the very top
import { useState, useEffect } from "react";
import dunePoster from "./assets/12718840.jpg";
import batmanPoster from "./assets/Batman.JPG";
import spidermanPoster from "./assets/spiderman.jpg"; 

function App() {
  const [movies, setMovies] = useState([]);
  const [query, setQuery] = useState("batman");
  const [currentSlide, setCurrentSlide] = useState(0);

  // Local + remote images
  const recentMovies = [
    {
      id: 1,
      name: "Dune: Part Two",
      backdrop: dunePoster
    },
    {
      id: 2,
      name: "The Batman",
      backdrop: batmanPoster
    },
    {
      id: 3,
      name: "Spider-Man: No Way Home",
      backdrop: spidermanPoster
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % recentMovies.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    fetch(`https://api.tvmaze.com/search/shows?q=${query}`)
      .then(res => res.json())
      .then(data => setMovies(data));
  }, [query]);

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Slideshow */}
      <div className="relative w-full h-96 overflow-hidden">
        <img
          src={recentMovies[currentSlide].backdrop}
          alt={recentMovies[currentSlide].name}
          className="w-full h-full object-cover transition-opacity duration-1000"
        />
        <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <h2 className="text-4xl font-bold">{recentMovies[currentSlide].name}</h2>
        </div>
      </div>

      {/* Header */}
      <header className="p-6 text-center bg-gray-800 shadow-md">
        <h1 className="text-3xl font-bold">🎬 MovieMatrix</h1>
        <input
          type="text"
          placeholder="Search movies..."
          className="mt-4 p-2 rounded-md text-black bg-white"
          onChange={(e) => setQuery(e.target.value)}
        />
      </header>

      {/* Movie Grid */}
      <main className="p-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {movies.map((item) => (
          <div key={item.show.id} className="bg-gray-800 rounded-lg shadow-lg overflow-hidden">
            <img
              src={item.show.image?.medium || "https://via.placeholder.com/210x295"}
              alt={item.show.name}
              className="w-full h-72 object-cover"
            />
            <div className="p-4">
              <h2 className="text-xl font-semibold">{item.show.name}</h2>
              <p className="text-sm text-gray-400">
                {item.show.genres.join(", ") || "No genres"}
              </p>
            </div>
          </div>
        ))}
      </main>
    </div>
  );
}

export default App;
