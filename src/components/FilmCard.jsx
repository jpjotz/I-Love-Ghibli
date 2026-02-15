import { Link } from "react-router-dom";

const FilmCard = ({ filmId, filmTitle, filmImage, titleTranslations }) => {
    return (
        <Link to={`/films/${filmId}`}>
            <div className="dark:bg-gray-100 group text-center border p-0 rounded-xl shadow bg-white text-black cursor-pointer w-75 md:w-full">
                <img src={filmImage} alt={filmTitle} className="rounded-t-lg mx-auto mb-1 w-full object-cover flex-1" />
                <p className="font-bold text-center py-1">{titleTranslations[filmTitle] || filmTitle}</p>
            </div>
        </Link>
    );
}

export default FilmCard