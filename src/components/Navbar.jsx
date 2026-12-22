
import { useState } from "react";
import {
    FiHome,
<<<<<<< HEAD
    FiUser,
=======
>>>>>>> 4bfd26bb9bf6b756764eb5a5960f2fd6e36f6235
    FiZap,
    FiFolder,
    FiBookOpen,
    FiMail
} from "react-icons/fi";

import "../styles/Navbar.css";

function Navbar() {
    const [active, setActive] = useState("Home");

    const navLinks = [
        { name: "Home", icon: <FiHome />, link: "#home" },
<<<<<<< HEAD
        // { name: "About", icon: <FiUser />, link: "#about" },
=======
>>>>>>> 4bfd26bb9bf6b756764eb5a5960f2fd6e36f6235
        { name: "Skills", icon: <FiZap />, link: "#skills" },
        { name: "Projects", icon: <FiFolder />, link: "#projects" },
        { name: "Education", icon: <FiBookOpen />, link: "#education" },
        { name: "Contact", icon: <FiMail />, link: "#contact" }
    ];

    return (
        <nav className="bottom-navbar">
            {navLinks.map((item) => (
                <a
                    key={item.name}
                    href={item.link}
                    className={`nav-item ${
                        active === item.name ? "active" : ""
                    }`}
                    onClick={() => setActive(item.name)}
                >
                    <span className="nav-icon">{item.icon}</span>
                    <span className="nav-name">{item.name}</span>
                </a>
            ))}
        </nav>
    );
}

export default Navbar;
