import styles from "./MovieItem.module.css";
import { Link } from "react-router-dom";

export function MovieItem({ movie }: { movie: any }) {
    return (
        <div className={styles.movie}>
            {movie.poster_path && (
                <img src={`https://image.tmdb.org/t/p/w200${movie.poster_path}`} alt={movie.title} />
            )}
            <h3>{movie.title}</h3>
            <p>
                <Link className={styles.detailsBtn} to={`/movie/${movie.id}`}>Ver detalhes</Link>
            </p>
        </div>
    );
}
