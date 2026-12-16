import { useNavigate } from 'react-router-dom'

function Animal({ animal }) {
  const navigate = useNavigate()

  return (
    <button className="animal-card" onClick={() => navigate('/animal/' + animal.id)}>
      <img src={animal.imageUrl} alt={animal.name} />
      <div className="card-content">
        <h2>{animal.name}</h2>
        <p>{animal.description}</p>
      </div>
    </button>
  )
}

export default Animal
