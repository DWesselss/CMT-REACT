import animals from '../animals'
import Animal from '../components/Animal'

function HomePage() {
  return (
    <main className="home">
      <h1>Zoo App</h1>
      <div className="animal-grid">
        {animals.map(animal => (
          <Animal key={animal.id} animal={animal} />
        ))}
      </div>
    </main>
  )
}

export default HomePage
