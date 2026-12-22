
import { FiGithub, FiLinkedin } from "react-icons/fi";
import "../styles/Footer.css";

function Footer() {
    return (
        <footer className="footer-section">

            <div className="footer-container">

                <div className="footer-brand">
                    <h3>
                        <span>SANJANA</span>.DEV
                    </h3>
                    <p>Frontend Developer</p>
                </div>

                <div className="footer-socials">

                    <a
                        href="https://github.com/hodbesanjana06"
                        target="_blank"
                        rel="noreferrer"
                        aria-label="GitHub"
                    >
                        <FiGithub />
                    </a>

                    <a
                        href="https://www.linkedin.com/in/sanjana-hodbe/"
                        target="_blank"
                        rel="noreferrer"
                        aria-label="LinkedIn"
                    >
                        <FiLinkedin />
                    </a>

                </div>

            </div>

            <div className="footer-bottom">
                <p>
<<<<<<< HEAD
                    © {new Date().getFullYear()} Sanjana Hodbe.
=======
                    © {new Date().getFullYear()} Sanjana.
>>>>>>> 4bfd26bb9bf6b756764eb5a5960f2fd6e36f6235
                    All rights reserved.
                </p>
            </div>

        </footer>
    );
}

export default Footer;
