import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { titleTranslations } from '../services/translations';
import FilmCard from "../components/FilmCard";
import { ArrowPathIcon } from "@heroicons/react/24/outline";

const Films = () => {
    const [films, setFilms] = useState([]);

    const location = useLocation();
    const query = new URLSearchParams(location.search);
    const searchQuery = query.get("search") || "";

    useEffect(() => {
        fetch("https://ghibliapi.vercel.app/films")
            .then((response) => response.json())
            .then((data) => setFilms(data));
    }, []);

    const filteredFilms = films.filter(film => {
        const originalTitle = film.title.toLowerCase();
        const translatedTitle = (titleTranslations[film.title] || film.title).toLowerCase();
        const query = searchQuery.toLowerCase();

        return translatedTitle.includes(query) || originalTitle.includes(query);
    });

    return (
        <div className="p-5 bg-black min-h-screen">
            <h1 className="text-center font-bold mb-5 text-2xl text-white">Films Page</h1>

            {films.length === 0 ? (<p className="flex justify-center text-white text-center mt-10">Loading... {<ArrowPathIcon class="ml-2 h-6 w-6 text-gray-500 animate-spin" />} </p>) : (
                <div className="flex justify-center">
                    <div className="w-full justify-items-center grid md:ml-10 grid-cols-1 sm:w-350 sm:grid-cols-2 md:grid-cols-3 md:w-150 lg:grid-cols-5 lg:w-400 gap-5">
                        {filteredFilms.map((film) => (
                            <FilmCard filmId={film.id} filmImage={film.image} filmTitle={film.title} titleTranslations={titleTranslations} />
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};


export default Films;
