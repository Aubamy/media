
import "../css/navbar.css"

export default function Navbar() {
    return(
        <>
           <nav className="navbar">
                <div className="logo">SocialApp</div>

                <ul className="nav-links">
                    <li><a href="/">Home</a></li>
                    <li><a href="/contact">Contact</a></li>
                    <li><a href="/services">Services</a></li>
                    <li><a href="/about">About</a></li>
                    <li><a href="/signup" className="signup-btn">Signup</a></li>
                </ul>
         </nav>
        </>
    )
}