import MovieCard from "./MovieCard"

//lager ny liste der duplikater fjernes ved å sjekke om filmens imdbid allerede er i arrayen fra før av.
export default function MovieResults({ movies }) {
  const uniqueMovies = movies?.filter((movie, index, self) =>
//Logikk som sikrer at hver unik ID blir med i den nye listen
    index === self.findIndex((m) => m.imdbID === movie.imdbID)
  )

  return (
    <section>
{/*Ternary operator som sjekker om det finnes filmer i listen før den prøver å vise dem */}
      {uniqueMovies?.length > 0 ? (
        <ul className="movie-list">
          {/*Bruker .map for å sjekke hver unike film i listen og genererer innhold for hver av dem */}
          {uniqueMovies.map((m) => (
//Laster et MoviCard for hverfilm (nøkkel) som settes til imdbID for at react skal se hvert unike element
            <MovieCard key={m.imdbID} movie={m} />
          ))}
        </ul>
//bestemmer hva som skal bli sett, når listen er tom
      ) : (
      //Feilmelding
        <p>Ingen resultater funnet!</p>
      )}
    </section>
  )
}