import { useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router-dom"
import { titleTranslations } from "../services/translations";
import { ArrowPathIcon } from "@heroicons/react/24/outline";

const FilmDetails = () => {
    const [film, setFilm] = useState(null);
    const [loading, setLoading] = useState(true);
    const { id } = useParams();
    const navigate = useNavigate();

    useEffect(() => {
        fetch(`https://ghibliapi.vercel.app/films/${id}`)
            .then(response => response.json())
            .then(data => {
                setFilm(data);
                setLoading(false);
            })
            .catch(error => console.log(error));
    }, [id]);

    if (loading) return <p className="flex pt-2 justify-center min-h-screen bg-black text-white text-center">Loading Content... {<ArrowPathIcon class="ml-2 h-6 w-6 text-gray-500 animate-spin" />}</p>
    if (!film || !film.id) return <p className="min-h-screen bg-black text-white text-center">Film not Found</p>

    return (
        <div className='relative flex flex-col justify-center items-center bg-blend-overlay bg-black/70 py-10 bg-cover bg-center min-h-full text-white' style={{backgroundImage: `url(${film.movie_banner})`}}>
            <button className="absolute cursor-pointer top-4 left-5 font-bold text-lg md:left-8 lg:text-xl active:text-blue-500 hover:text-blue-500 transition-colors duration-200 ease-out select-none hover:ring-1 active:ring-1 ring-blue-500 p-1 rounded-md" onClick={() => navigate(-1)}>← Back</button>

            <img className="w-1/2 lg:w-50 rounded-lg mt-5" src={film.image} alt={film.title} />
            <h1 className="font-bold text-lg">{titleTranslations[film.title] || film.title}</h1>
            <h2><strong>Original Title: </strong>{film.original_title_romanised} <strong>||</strong> {film.original_title}</h2>
            <h2 className="mb-10"><strong>Year: </strong> {film.release_date}</h2>
            <p className="text-lg"><strong>Director: </strong>{film.director}</p>
            <p className="text-lg"><strong>Producer: </strong>{film.producer}</p>
            
            <div className="w-100 text-center">
                <p><strong>Description</strong>: {film.description}</p>
            </div>
        </div>
    );
}

export default FilmDetails;