import { Link, Outlet } from 'react-router'
import Layout from '../components/Layout'

const Navigation = () => {
  return (
    <>
      <header className="header">
        <nav>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </nav>
      </header>
      <Layout>
        <Outlet />
      </Layout>
    </>
  )
}

export default Navigation
