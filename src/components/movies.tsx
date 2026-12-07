import { useMovies } from "../hooks/useMovies"
import styles from "./movies.module.css"
import { MovieItem } from "./movieItem/MovieItem"

export function Movies()
{
    const movies = useMovies()

    return (
    <section className={styles.movies}>
        <h1>Filmes populares</h1>
        <div className={styles.moviesList}>
            {movies.map((movie) => (<MovieItem key={movie.id} movie={movie} />))}
        </div>
    </section>);
}