
import {
    SiHtml5,
    SiCss,
    SiJavascript,
    SiPython,
    SiReact,
    SiBootstrap,
    SiDjango,
    SiSelenium,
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
                <span className="section-label">02 / WHAT I KNOW</span>
                <h2>TECHNICAL <span>SKILLS.</span></h2>
                <p>Technologies and tools I work with.</p>
            </div>

            <div className="skills-container">

                <div className="skills-about">
                    <span className="skills-card-label">01 / ABOUT ME</span>

                    <h3>Building the Web, <span>One Skill</span> at a Time.</h3>

                    <p>
                        I'm a Frontend Developer passionate about
                        creating modern, responsive, and user-friendly
                        websites.
                    </p>

                    <p>
                        I enjoy turning ideas into interactive web
                        experiences using HTML, CSS, JavaScript,
                        and React.
                    </p>

                    <div className="about-role">
                        <span className="role-dot"></span>
                        FRONTEND DEVELOPER
                    </div>
                </div>

                <div className="skills-tech">
                    <span className="skills-card-label">02 / MY TECHNOLOGIES</span>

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
