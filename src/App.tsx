import { NavLink, Route, Routes } from 'react-router-dom'
import GaragePage from './pages/GaragePage'
import WinnersPage from './pages/WinnersPage'
import './App.css'

const App = () => (
  <div className="app">
    <header className="app__header">
      <div className="app__brand">Async Race</div>
      <nav className="app__nav">
        <NavLink
          to="/"
          end
          className={({ isActive }) => (isActive ? 'app__link app__link--active' : 'app__link')}
        >
          Garage
        </NavLink>
        <NavLink
          to="/winners"
          className={({ isActive }) => (isActive ? 'app__link app__link--active' : 'app__link')}
        >
          Winners
        </NavLink>
      </nav>
    </header>
    <main className="app__main">
      <Routes>
        <Route path="/" element={<GaragePage />} />
        <Route path="/winners" element={<WinnersPage />} />
      </Routes>
    </main>
  </div>
)

export default App
