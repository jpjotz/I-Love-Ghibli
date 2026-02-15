import { useEffect, useState } from "react";
import { ArrowPathIcon } from "@heroicons/react/24/outline";

const Home = () => {
  const [films, setFilms] = useState([]);

  useEffect(() => {
    fetch("https://ghibliapi.vercel.app/films")
      .then((res) => res.json())
      .then((data) => setFilms(data));
  }, []);

  return (
    <div className="bg-black w-full min-h-screen text-white flex flex-col gap-5 pt-10 items-center">
      <h1 className="text-center font-bold text-lg md:text-2xl">
        Welcome to I Love Ghibli
      </h1>

      <h2 className="md:text-2xl text-center font-bold text-lg">
        Your favorite Studio Ghibli Wiki!
      </h2>

      {films.length === 0 ? (
        <p className="flex justify-center text-white text-center mt-10 text-lg">Loading... {<ArrowPathIcon class="ml-2 h-6 w-6 text-gray-500 animate-spin" />}</p>
      ) : (
        <div className="w-full overflow-hidden mt-10">
          <div
            className="flex animate-scroll whitespace-nowrap"
            style={{ animationDuration: "10s" }}
          >
            {[...films, ...films].map((film, index) => (
              <img
                key={index}
                src={film.image}
                alt={film.title}
                className="w-48 sm:w-40 h-40 object-cover mx-2 rounded-lg"
              />
            ))}
          </div>
        </div>
      )}

      {/* CSS do carrossel */}
      <style>
        {`
          @keyframes scroll {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
          .animate-scroll {
            animation-name: scroll;
            animation-timing-function: linear;
            animation-iteration-count: infinite;
          }
        `}
      </style>
    </div>
  );
};

export default Home;
