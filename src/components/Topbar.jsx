import { Link, NavLink } from 'react-router-dom'

export default function Topbar() {
  return (
    <header className="topbar">
      <div className="container topbar-inner">
        <Link to="/" className="topbar-home" aria-label="Retour à l’accueil">
          Accueil
        </Link>
        <nav className="topbar-nav" aria-label="Marques">
          <NavLink to="/groopac" className="nav-groopac">GROOPAC</NavLink>
          <NavLink to="/fabrikafer" className="nav-fabrikafer">FABRIKAFER</NavLink>
        </nav>
      </div>
    </header>
  )
}
