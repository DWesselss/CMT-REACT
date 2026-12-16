import { useParams, useNavigate } from 'react-router-dom'
import animals from '../animals'

function DetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const animal = animals.find(animal => animal.id === Number(id))

  if (!animal) {
    return (
      <main className="detail-card">
        <h1>Dier niet gevonden</h1>
        <button className="back-button" onClick={() => navigate('/')}>Terug</button>
      </main>
    )
  }

  return (
    <main className="detail-card">
      <img src={animal.imageUrl} alt={animal.name} />
      <h1>{animal.name}</h1>
      <p><strong>Soort:</strong> {animal.species}</p>
      <p><strong>Leefgebied:</strong> {animal.habitat}</p>
      <p><strong>Dieet:</strong> {animal.diet}</p>
      <p><strong>Beschrijving:</strong> {animal.description} {animal.details}</p>
      <button className="back-button" onClick={() => navigate('/')}>Terug</button>
    </main>
  )
}

export default DetailPage
