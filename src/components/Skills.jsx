
import {
    useState
} from "react";

import {
    SiHtml5,
    SiCss,
    SiJavascript,
    SiPython,
    SiReact,
    SiBootstrap,
    SiDjango,
    SiGit,
    SiGithub
} from "react-icons/si";

import {
    FiDatabase,
    FiCode,
    FiLink
} from "react-icons/fi";

import "../styles/Skills.css";

function Skills() {

    const skills = [
        { name: "HTML", icon: <SiHtml5 />,  percent: 75 },
        { name: "CSS", icon: <SiCss />,  percent: 65 },
        { name: "JavaScript", icon: <SiJavascript />, percent: 75 },
        { name: "React", icon: <SiReact />,  percent: 75 },
        { name: "Bootstrap", icon: <SiBootstrap />, percent: 45 },
        { name: "Python", icon: <SiPython />, percent: 65 },
        { name: "Django", icon: <SiDjango />, percent: 40 },
        { name: "Git", icon: <SiGit />, percent: 55 },
        { name: "GitHub", icon: <SiGithub />,  percent: 65 },
        { name: "Data Structures", icon: <FiDatabase />,  percent: 55 },
        { name: "Web Development", icon: <FiCode />, percent: 70 },
        { name: "API Integration", icon: <FiLink />,  percent: 60 }
    ];

    const [flippedCards, setFlippedCards] = useState([]);

    const handleFlip = (index) => {
        setFlippedCards(prev =>
            prev.includes(index)
                ? prev.filter(item => item !== index)
                : [...prev, index]
        );
    };

    return (
        <section className="skills-section" id="skills">

            <div className="skills-heading">
                <span className="section-label">
                    02 / WHAT I KNOW
                </span>

                <h2>
                    TECHNICAL <span>SKILLS.</span>
                </h2>

                <p>
                    Technologies and tools I work with.
                </p>
            </div>

            <div className="skills-container">

                {/* About Me */}
                <div className="skills-about" id="about">

                    <span className="skills-card-label">
                        01 / ABOUT ME
                    </span>

                    <h3>
                        Building the Web, <span>One Skill</span> at a Time.
                    </h3>

                    <p>
                        Hi, I'm Sanjana Hodbe, a BCA graduate (2024)
                        and Frontend Developer from Maharashtra.
                        I have skills in React, JavaScript, HTML,
                        and CSS.
                    </p>

                    <p>
                        After graduation, I worked in a non-technical
                        role, where I gained good communication and
                        time management skills. Later, I focused on
                        frontend development and built projects like
                        a Vehicle Service Booking System, Resume
                        Builder, and GitHub Profile Analyzer.
                    </p>

                    <p>
                        I'm now looking for a Junior Frontend
                        Developer opportunity to learn, contribute,
                        and grow.
                    </p>

                    <div className="about-role">
                        <span className="role-dot"></span>
                        FRONTEND DEVELOPER
                    </div>

                </div>

                {/* Technologies */}
                <div className="skills-tech">

                    <span className="skills-card-label">
                        02 / MY TECHNOLOGIES
                    </span>

                    <div className="skills-grid">

                        {skills.map((skill, index) => (
                            <button
                                type="button"
                                className={`skill-box ${flippedCards.includes(index) ? "is-flipped" : ""}`}
                                key={skill.name}
                                onClick={() => handleFlip(index)}
                                aria-label={`${skill.name}, ${skill.level}, ${skill.percent}%. Click to flip card.`}
                                aria-pressed={flippedCards.includes(index)}
                            >

                                <div className="skill-card-inner">

                                    {/* Front Side */}
                                    <div className="skill-card-front">

                                        <div className="skill-icon">
                                            {skill.icon}
                                        </div>

                                        <span>{skill.name}</span>

                                    </div>

                                    {/* Back Side */}
                                    <div className="skill-card-back">

                                        <h4>{skill.name}</h4>

                                        <span className="skill-level">
                                            {skill.level}
                                        </span>

                                        <div className="skill-progress">
                                            <div
                                                className="skill-progress-fill"
                                                style={{
                                                    "--skill-percent": `${skill.percent}%`
                                                }}
                                            ></div>
                                        </div>

                                        <span className="skill-percent">
                                            {skill.percent}%
                                        </span>

                                    </div>

                                </div>

                            </button>
                        ))}

                    </div>

                    <p className="skills-note">
                        SQLite — Basic Knowledge
                    </p>

                </div>

            </div>

        </section>
    );
}

export default Skills;
