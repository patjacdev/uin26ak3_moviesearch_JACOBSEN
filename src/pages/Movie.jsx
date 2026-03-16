import { useParams, Link } from "react-router-dom"
import { useEffect, useState } from "react"

//Definerer og eksporterer komponenten slik at jeg kan bruke den.
export default function Movie() {
    //Henter ut filmnavn (slug) direkte fra en url ved destrukturering
    const { movie } = useParams()
//lager en tilstandsvariabel for å lagre filminfo/detaljer fra API'et og starter den i null
    const [movieData, setMovieData] = useState(null)
    //Henter min API-nøkkel fra .env for sikker tilgang til OMDb
    const apiKey = import.meta.env.VITE_APP_API_KEY
//funksjon som auto-kjører koden inni når siden lastes eller hvis filmnavnet eller nøkkelen endres
    useEffect(() => {
    //Definerer asynkron funksjon for å hente data uten å fryse resten av applikasjonen
        const fetchDetails = async () => {
        //konverterer svaret fra API-et til et JSON-objekt som JavaScript kan arbeide med.
            const resp = await fetch(`https://www.omdbapi.com/?apikey=${apiKey}&t=${movie}`)
            const data = await resp.json()
        //Tilstanden blir oppdatert med ny data slik at react laster informasjonen på skjermen
            setMovieData(data)
        }
        fetchDetails()
    }, [movie, apiKey])

    return (
        <article className="movie-detail-page">
            <header>
                <h1>{movie}</h1>
            </header>
{/* Logisk sjekk som sjekker at infoen under base vises hvis API-et faktisk har returnet data*/}
            {movieData && (
                <section className="movie-info">
                    <figure>
                        <img src={movieData.Poster} alt={movieData.Title} />
                    </figure>
                    <aside>
                        <p><strong>Regissør:</strong> {movieData.Director}</p>
                        <p><strong>Handling:</strong> {movieData.Plot}</p>
                        <p><strong>Rating:</strong> {movieData.imdbRating}</p>
                    </aside>
                </section>
            )}
            <nav>
                <Link to="/">Tilbake til søk</Link>
            </nav>
        </article>
    )
}