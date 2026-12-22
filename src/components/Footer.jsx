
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
                    © {new Date().getFullYear()} Sanjana Hodbe.
                    © {new Date().getFullYear()} Sanjana.
                    All rights reserved.
                </p>
            </div>

        </footer>
    );
}

export default Footer;
