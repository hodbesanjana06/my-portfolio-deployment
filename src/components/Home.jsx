<<<<<<< HEAD
=======

>>>>>>> 4bfd26bb9bf6b756764eb5a5960f2fd6e36f6235
import {
    FiGithub,
    FiLinkedin,
    FiMail,
    FiArrowRight
} from "react-icons/fi";

import "../styles/Home.css";

function Home() {
    return (
        <section className="home-section" id="home">

            {/* Top brand */}
            <header className="top-brand">
                <div className="brand-logo">&lt;/&gt;</div>
                <span className="brand-name">SANJANA.DEV</span>
            </header>

            <div className="home-layout">

                {/* Left content */}
                <div className="home-content">

                    <div className="availability">
                        <span className="status-line"></span>
                        <span>SYSTEM STATUS: AVAILABLE FOR OPPORTUNITIES</span>
                        <span className="status-end"></span>
                    </div>

<<<<<<< HEAD
                    {/* Animated name */}
                    <h1 className="home-name">
                        <span className="name-solid">
                            SANJANA
                        </span>

                        <span className="name-outline">
                            HODBE.
                        </span>
                    </h1>
=======
                    
<h1 className="home-name">
    <span className="name-solid">
        {"SANJANA".split("").map((letter, index) => (
            <span
                className="animated-letter"
                key={`first-${index}`}
                style={{ "--i": index }}
            >
                {letter}
            </span>
        ))}
    </span>

    <span className="name-outline">
        {"HODBE.".split("").map((letter, index) => (
            <span
                className="animated-letter"
                key={`last-${index}`}
                style={{ "--i": index + 7 }}
            >
                {letter}
            </span>
        ))}
    </span>
</h1>

>>>>>>> 4bfd26bb9bf6b756764eb5a5960f2fd6e36f6235

                    <div className="orange-underline"></div>

                    <h2 className="home-role">
                        // FRONTEND_DEVELOPER
                    </h2>

                    <p className="home-description">
<<<<<<< HEAD
                        Building responsive websites using React and modern
                        technologies. Turning ideas into simple, attractive,
                        and user-friendly web experiences.
                    </p>

                    {/* Main buttons */}
=======
                       Building responsive websites using React and modern technologies. Turning ideas into simple, attractive, and user-friendly web experiences.
                    </p>

>>>>>>> 4bfd26bb9bf6b756764eb5a5960f2fd6e36f6235
                    <div className="home-actions">
                        <a href="#projects" className="primary-btn">
                            EXPLORE MY WORK
                            <FiArrowRight />
                        </a>
<<<<<<< HEAD

                        <a
                            href="/Sanjana_Hodbe_Resume.pdf"
                            download
                            className="secondary-btn"
                        >
                            DOWNLOAD RESUME
                        </a>
                    </div>

                    {/* Social icons - original icons and links */}
=======
                    </div>

>>>>>>> 4bfd26bb9bf6b756764eb5a5960f2fd6e36f6235
                    <div className="home-socials">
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

                        <a
                            href="mailto:hodbesanjana@gmail.com"
                            aria-label="Email"
                        >
                            <FiMail />
                        </a>
                    </div>
                </div>

                {/* Right code editor */}
                <div className="code-card-wrapper">
                    <div className="code-card">

                        <div className="code-topbar">
                            <div className="code-dots">
                                <span></span>
                                <span></span>
                                <span></span>
                            </div>

                            <span className="code-terminal">
                                root@sanjana-dev:~
                            </span>
                        </div>

                        <div className="code-tabs">
                            <span className="tab-active">Developer.jsx</span>
                            <span>Skills.ts</span>
                            <span>Projects.json</span>
                        </div>

                        <div className="code-body">
                            <div className="code-line">
                                <span className="line-number">01</span>
<<<<<<< HEAD
                                <span className="code-purple">const</span>{" "}
=======
                                <span className="code-purple">
                                    const
                                </span>{" "}
>>>>>>> 4bfd26bb9bf6b756764eb5a5960f2fd6e36f6235
                                developer = {"{"}
                            </div>

                            <div className="code-line">
                                <span className="line-number">02</span>
                                &nbsp;&nbsp;name:{" "}
                                <span className="code-yellow">
                                    "Sanjana Hodbe"
                                </span>,
                            </div>

                            <div className="code-line">
                                <span className="line-number">03</span>
                                &nbsp;&nbsp;role:{" "}
                                <span className="code-yellow">
                                    "Frontend Developer"
                                </span>,
                            </div>

                            <div className="code-line">
                                <span className="line-number">04</span>
                                &nbsp;&nbsp;stack: [
                                <span className="code-yellow">
                                    "React", "JavaScript"
                                </span>
                                ],
                            </div>

                            <div className="code-line">
                                <span className="line-number">05</span>
                                &nbsp;&nbsp;passion:{" "}
                                <span className="code-yellow">
                                    "Building for the web"
                                </span>,
                            </div>

                            <div className="code-line">
                                <span className="line-number">06</span>
                                &nbsp;&nbsp;status:{" "}
                                <span className="code-green">
                                    "Always learning"
                                </span>
                            </div>

                            <div className="code-line">
                                <span className="line-number">07</span>
                                {"}"};
                            </div>

                            <br />

                            <div className="code-line">
                                <span className="line-number">08</span>
                                <span className="code-orange">
                                    export default
                                </span>{" "}
                                developer;
                            </div>
                        </div>

                        <div className="code-footer">
                            <span>● SYSTEM READY</span>
                            <span>JSX</span>
                        </div>
                    </div>

                    <div className="floating-label">
                        <span className="live-dot"></span>
                        BUILDING SOMETHING NEW
                    </div>
                </div>

            </div>

            <div className="home-bottom-label">
                <span>PORTFOLIO / 2026</span>
                <span>DESIGNED & BUILT WITH PASSION</span>
            </div>

        </section>
    );
}

<<<<<<< HEAD
export default Home;
=======
export default Home;
>>>>>>> 4bfd26bb9bf6b756764eb5a5960f2fd6e36f6235
