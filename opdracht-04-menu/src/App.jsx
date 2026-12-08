import './App.css'
import MenuList from './components/MenuList.jsx'

function App() {
  return (
    <main className="menu">
      <div className="menu-title">
        <h1>Our Menu</h1>
        <div className="underline"></div>
      </div>
      <MenuList />
    </main>
  )
}

export default App
