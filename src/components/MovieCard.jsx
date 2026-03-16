import { Link } from "react-router-dom"
import notFoundImg from "../assets/notfound.jpg"

export default function MovieCard({ movie }) {
//Bruker ternary operator for å sjekke om API'et har et bilde, hvis ikke viser jeg noimgagefound
  const poster = movie.Poster !== "N/A" ? movie.Poster : notFoundImg

  return (
    <li>
    {/*Markere for CSS styling */}
      <article className="movie-card">
        <figure>
          <img 
            src={poster} 
            alt={`Plakat for ${movie.Title}`} 
/*Tvinger nettleseren til å vise noimagefound dersom API bildet er ødelagt/corrupt */
            onError={(e) => (e.target.src = notFoundImg)} 
          />
        </figure>
        <h3>{movie.Title}</h3>
        <p>{movie.Year}</p>
{/*Dynamisk lenke til filmenes "les mer"-side ved å bruke tittelen som en "slug" i url'en */}
        <Link to={`/${movie.Title}`}>Les mer</Link>
      </article>
    </li>
  )
}