
import { useState } from "react";
import {
    FiGithub,
    FiArrowUpRight,
    FiChevronDown,
    FiChevronUp
} from "react-icons/fi";

import resumeImg from "../assets/resume.png";
import memoryImg from "../assets/memory-card.png";
import wordImg from "../assets/word-hunting.png";
import vehicleImg from "../assets/vehicle-service.png";
import githubImg from "../assets/github-analyzer.png";
import tailor from "../assets/tailor.png";

import "../styles/Projects.css";

const projects = [
    {
        id: 1,
<<<<<<< HEAD
        name: "Vehicle Service Booking",
        category: "WEB APPLICATION",
        description:
            "A React-based vehicle service booking application with vehicle and garage selection, appointment booking, user profile, and WhatsApp booking confirmation.",
        features: [
            "Vehicle and garage selection",
            "Appointment booking workflow",
            "WhatsApp booking confirmation"
        ],
        technologies: ["React", "JavaScript", "CSS"],
        image: vehicleImg,
        live: "", // TODO: paste the Vercel live-demo URL here after deploying
        github: "https://github.com/hodbesanjana06/vehicle-service-booking-system",
        featured: true

    },
    {
        id: 2,
=======
>>>>>>> 4bfd26bb9bf6b756764eb5a5960f2fd6e36f6235
        name: "Smart Resume Builder",
        category: "FEATURED PROJECT",
        description:
            "A React-based resume builder that allows users to create professional resumes with an organized form and live preview.",
        features: [
            "Live resume preview",
            "Multiple resume sections",
            "Resume templates and customization"
        ],
        technologies: ["React", "JavaScript", "Bootstrap", "CSS"],
        image: resumeImg,
<<<<<<< HEAD
        live: "", // TODO: paste the Vercel live-demo URL here after deploying
        github: "https://github.com/hodbesanjana06/resume-builder",
    },
    
    {
        id: 3,
        name: "GitHub Profile Analyzer",
        category: "JAVASCRIPT PROJECT",
        description:
            "A web app that fetches and displays GitHub profile information using the GitHub API, with a resume generator built from profile data.",
        features: [
            "GitHub API integration",
            "Profile information display",
            "Resume generation from profile data"
        ],
        technologies: ["JavaScript", "REST API", "CSS"],
        image: githubImg,
        live: "", // TODO: paste the Vercel live-demo URL here after deploying
        github: "https://github.com/hodbesanjana06/github-profile-analyzer"
    },
    {
        id: 4,
=======
        github: "https://github.com/hodbesanjana06/resume-builder",
        featured: true
    },
    {
        id: 2,
>>>>>>> 4bfd26bb9bf6b756764eb5a5960f2fd6e36f6235
        name: "Memory Match",
        category: "REACT PROJECT",
        description:
            "An interactive memory card game where players match pairs of cards while testing their memory.",
        features: [
            "Three difficulty levels",
            "Interactive card matching",
            "Game welcome screen"
        ],
        technologies: ["React", "JavaScript", "CSS"],
        image: memoryImg,
<<<<<<< HEAD
        live: "", // TODO: paste the Vercel live-demo URL here after deploying
        github: "https://github.com/hodbesanjana06/Memory-card-game"
    },
=======
        github: "https://github.com/hodbesanjana06/Memory-card-game"
    },
    {
        id: 3,
        name: "Word Hunting Game",
        category: "REACT PROJECT",
        description:
            "An interactive word hunting game developed using React, focusing on word discovery and user interaction.",
        features: [
            "Interactive gameplay",
            "Word hunting activity",
            "Responsive interface"
        ],
        technologies: ["React", "JavaScript", "CSS"],
        image: wordImg,
        github: "https://github.com/hodbesanjana06/Word-hunter-game-"
    },
    {
        id: 4,
        name: "Vehicle Service Booking",
        category: "WEB APPLICATION",
        description:
            "A React-based vehicle service booking application designed to provide a convenient booking experience.",
        features: [
            "Vehicle service interface",
            "Booking-focused workflow"
        ],
        technologies: ["React", "JavaScript", "CSS"],
        image: vehicleImg,
        github: "https://github.com/hodbesanjana06/vehicle-service-booking-system"
    },
>>>>>>> 4bfd26bb9bf6b756764eb5a5960f2fd6e36f6235
    
    {
        id: 5,
        name: "Tailor Management System",
        category: "WEB APPLICATION",
        description:
<<<<<<< HEAD
            "A web-based tailoring management system to manage customer details, orders and payments, built with Python, Django and SQLite.",
        features: [
            "Customer and order management",
            "Payment tracking",
            "Django and SQLite backend"
        ],
        technologies: ["Python", "Django", "SQLite"],
        image :tailor,
        live: "", // TODO: paste the Vercel live-demo URL here after deploying
=======
            "A web application developed using Python and Django for a tailor management workflow.",
        features: [
            "Django-based application",
            "Organized application workflow"
        ],
        technologies: ["Python", "Django"],
        image :tailor,
>>>>>>> 4bfd26bb9bf6b756764eb5a5960f2fd6e36f6235
        github: "https://github.com/hodbesanjana06/Tailor-Management-System"
    },
    {
        id: 6,
        name: "Sketch Art Studio",
        category: "CREATIVE TOOL",
        description:
            "A browser-based drawing application built with React and HTML Canvas for creating digital artwork.",
        features: [
            "Canvas drawing",
            "Brush and eraser tools",
            "Upload and download artwork"
        ],
        technologies: ["React", "JavaScript", "HTML Canvas", "CSS"],
<<<<<<< HEAD
        live: "", // TODO: paste the Vercel live-demo URL here after deploying
        github: "https://github.com/hodbesanjana06/sketch-art-studio"
    },
    {
        id: 7,
        name: "Word Hunting Game",
        category: "REACT PROJECT",
        description:
            "An interactive word hunting game developed using React, focusing on word discovery and user interaction.",
        features: [
            "Interactive gameplay",
            "Word hunting activity",
            "Responsive interface"
        ],
        technologies: ["React", "JavaScript", "CSS"],
        image: wordImg,
        live: "", // TODO: paste the Vercel live-demo URL here after deploying
        github: "https://github.com/hodbesanjana06/Word-hunter-game-"
=======
        github: "https://github.com/hodbesanjana06/sketch-art-studio"
    },
    
    {
        id: 7,
        name: "GitHub Profile Analyzer",
        category: "JAVASCRIPT PROJECT",
        description:
            "A JavaScript project focused on analyzing and displaying GitHub profile information.",
        features: [
            "GitHub profile analysis",
            "Profile information display"
        ],
        technologies: ["JavaScript"],
        image: githubImg,
        github: "https://github.com/hodbesanjana06/github-profile-analyzer"
>>>>>>> 4bfd26bb9bf6b756764eb5a5960f2fd6e36f6235
    }
];

function ProjectImage({ project }) {
    return (
        <div className="project-image">
            {project.image ? (
                <img
                    src={project.image}
                    alt={`${project.name} screenshot`}
                />
            ) : (
                <div className="project-image-placeholder">
                    <span>PROJECT PREVIEW</span>
                    <p>{project.name}</p>
                </div>
            )}

            <span className="project-image-number">
                0{project.id}
            </span>
        </div>
    );
}

function ProjectCard({ project }) {
    return (
        <article
            className={`project-card ${
                project.featured ? "featured-project" : ""
            }`}
        >
            <ProjectImage project={project} />

            <div className="project-content">
                <span className="project-category">
                    {project.category}
                </span>

                <h3>{project.name}</h3>

                <p className="project-description">
                    {project.description}
                </p>

                <div className="project-features">
                    {project.features.map((feature, index) => (
                        <span key={index}>
                            <span className="feature-dot"></span>
                            {feature}
                        </span>
                    ))}
                </div>

                <div className="project-technologies">
                    {project.technologies.map((tech) => (
                        <span key={tech}>{tech}</span>
                    ))}
                </div>

                <div className="project-card-footer">
<<<<<<< HEAD
                    {project.live && (
                        <a
                            href={project.live}
                            target="_blank"
                            rel="noreferrer"
                            className="project-live-link"
                        >
                            Live Demo
                            <FiArrowUpRight />
                        </a>
                    )}

=======
>>>>>>> 4bfd26bb9bf6b756764eb5a5960f2fd6e36f6235
                    <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        className="project-github-link"
                    >
                        <FiGithub />
                        GitHub Repository
                        <FiArrowUpRight />
                    </a>
                </div>
            </div>
        </article>
    );
}

function Projects() {
    const [showAll, setShowAll] = useState(false);

    const visibleProjects = showAll
        ? projects
        : projects.slice(0, 4);

    return (
        <section className="projects-section" id="projects">
            <div className="projects-container">

                <div className="projects-heading">
                    <span className="section-label">
                        03 / WHAT I'VE BUILT
                    </span>

                    <h2>
                        PRO<span>JECTS</span>
                    </h2>

                    <p>
                        A collection of projects where I turn ideas
                        into interactive web experiences.
                    </p>
                </div>

                <div className="projects-grid">
                    {visibleProjects.map((project) => (
                        <ProjectCard
                            key={project.id}
                            project={project}
                        />
                    ))}
                </div>

                <div className="projects-more">
                    <button
                        className="view-projects-btn"
                        onClick={() => setShowAll(!showAll)}
                    >
                        {showAll ? "Show Less" : "View More Projects"}

                        {showAll ? (
                            <FiChevronUp />
                        ) : (
                            <FiChevronDown />
                        )}
                    </button>
                </div>

<<<<<<< HEAD
=======
                <div className="projects-bottom-note">
                    <span></span>
                    MORE PROJECTS COMING SOON
                    <span></span>
                </div>
>>>>>>> 4bfd26bb9bf6b756764eb5a5960f2fd6e36f6235

            </div>
        </section>
    );
}

export default Projects;
