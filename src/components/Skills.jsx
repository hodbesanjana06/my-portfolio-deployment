
import {
    SiHtml5,
    SiCss,
    SiJavascript,
    SiPython,
    SiReact,
    SiBootstrap,
    SiDjango,
    SiSqlite,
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
        { name: "HTML", icon: <SiHtml5 /> },
        { name: "CSS", icon: <SiCss /> },
        { name: "JavaScript", icon: <SiJavascript /> },
        { name: "React", icon: <SiReact /> },
        { name: "Bootstrap", icon: <SiBootstrap /> },
        { name: "Python", icon: <SiPython /> },
        { name: "Django", icon: <SiDjango /> },
        { name: "SQLite", icon: <SiSqlite /> },
        { name: "Git", icon: <SiGit /> },
        { name: "GitHub", icon: <SiGithub /> },
        { name: "Data Structures", icon: <FiDatabase /> },
        { name: "Web Development", icon: <FiCode /> },
        { name: "API Integration", icon: <FiLink /> }
    ];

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
                            <div className="skill-box" key={index}>

                                <div className="skill-icon">
                                    {skill.icon}
                                </div>

                                <span>{skill.name}</span>

                            </div>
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
