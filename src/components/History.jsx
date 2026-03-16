export default function History({ history, setSearch }) {
  return (
    <nav>
{/*Lager en nedtrekksliste med en onchange som trigger en funksjon for hvert element
e.target.value blir sendt tilbake til home.jsx */}
      <select onChange={(e) => setSearch(e.target.value)}>
        <option value="">Tidligere søk</option>
{/*.map for løpe gjennom hver tekstreng i history arrayen og lager et option element for tidligere søk
key=i brukes for å gi react en unik identifikator for hvert listeelement */}
        {history.map((h, i) => <option key={i} value={h}>{h}</option>)}
      </select>
    </nav>
  )
}