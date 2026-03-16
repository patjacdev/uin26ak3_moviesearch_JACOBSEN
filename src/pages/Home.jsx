import { useEffect, useState } from "react"
import History from "../components/History"
import MovieResults from "../components/MovieResults"

export default function Home() {
//Lager en tilstandsvariabel for søkestrengen, som viser en tom tekststreng for å vise placeholderen i feltet.
  const [search, setSearch] = useState('')
  const [movies, setMovies] = useState([])
//Historikk-state som henter og finner ut av lagrede søk fra nettleserens LOCALSTORAGE.
  const [history, setHistory] = useState(JSON.parse(localStorage.getItem("search")) || [])
  
  const apiKey = import.meta.env.VITE_APP_API_KEY
//Lager en asynkron funksjon som tar imot en søkestreng og sender forespørsler til API-et.
  const fetchMovies = async (q) => {
//en sjekk på om søkeordet har minst tre tegn før den går videre!
    if (q.length < 3) return
    const res = await fetch(`https://www.omdbapi.com/?s=${q}&apikey=${apiKey}`)
    const data = await res.json()
    if (data.Search) {
//Lagrer 10 første filmer fra resultatet i moviesstaten
      setMovies(data.Search.slice(0, 10))
//Legger til det nye søkeordet i historikken men kun vis det ikke er "james bond", og bruker spread operator for å sikre unike verdier
      if (q !== 'James Bond') setHistory(p => Array.from(new Set([q, ...p])))
    }
  }

  useEffect(() => { fetchMovies('James Bond') }, [])
//automatisk søk etter 10 james bond filmer med en gang siden lastes opp.
  useEffect(() => { localStorage.setItem("search", JSON.stringify(history)) }, [history])

  return (
    <section> 
{/* Skjema som håndterer innsending og bruker preventdefault() for å hindre at siden lastes på nytt ved søk*/}
      <form onSubmit={(e) => { e.preventDefault(); fetchMovies(search) }}>
        <input type="search" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Søk etter film..." />
        <button type="submit">Søk</button>
        {history.length > 0 && <History history={history} setSearch={setSearch} />}
      </form>
      <MovieResults movies={movies} />
    </section>
  )
}
