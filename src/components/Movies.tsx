import { useEffect, useState } from "react";
import initialMovies from "../data/movies.json";

export interface MovieProps {
    id: number;
    title: string;
}

const Movies = () => {
    const [movies, setMovies] = useState<MovieProps[]>(initialMovies);
    const [title, setTitle] = useState<string>("");

    const addMovie = (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (title.trim().length < 1) return;

        setMovies((prev) => [
            ...prev,
            {
                id: prev.length + 1,
                title: title.trim(),
            },
        ]);

        setTitle("");
    };

    const deleteMovie = (id: number) => {
        setMovies((prev) => prev.filter((movie) => movie.id !== id));
    };

    useEffect(() => {
        document.title = `Movies (${movies.length})`;
    }, [movies]);

    return (
        <div className="max-w-md mx-auto p-6">
            <h1 className="text-2xl font-bold mb-4 text-center">Movie Watchlist</h1>

            <ul className="space-y-2 mb-6">
                {movies.map((movie) => (
                    <li
                        key={movie.id}
                        className="flex justify-between items-center border rounded px-4 py-2"
                    >
                        <span>
                            {movie.id}. {movie.title}
                        </span>
                        <button
                            type="button"
                            onClick={() => deleteMovie(movie.id)}
                            className="text-red-600 hover:underline text-sm cursor-pointer"
                        >
                            Delete
                        </button>
                    </li>
                ))}
            </ul>

            <form onSubmit={addMovie} className="flex gap-2">
                <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Add a movie..."
                    className="flex-1 border rounded px-3 py-2"
                />
                <button
                    type="submit"
                    className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 cursor-pointer"
                >
                    Add
                </button>
            </form>
        </div>
    );
};

export default Movies;