import { Link } from "react-router-dom"
import "./Navbar.css";


const Navbar = () => {
  return (
    <nav>
        <h1><Link to={"/"}>Convidados</Link></h1>
        <h2><Link to={"/aleatoria"}>tela aleatoria</Link></h2>
    </nav>
  )
}

export default Navbar