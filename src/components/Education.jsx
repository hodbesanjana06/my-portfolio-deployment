
import {
    FiMapPin,
    FiBookOpen,
    FiCalendar
} from "react-icons/fi";

import "../styles/Education.css";

function Education() {

    const courses = [
        "Data Structures and Algorithms",
        "Database Management Systems",
        "Web Development",
        "Object-Oriented Programming",
        "Computer Networks",
        "Operating System"
    ];

    return (
        <section className="education-section" id="education">

            <div className="education-heading">

                <span className="section-label">
                    04 / MY BACKGROUND
                </span>

                <h2>
                    EDUCATION<span>.</span>
                </h2>

                <p>
                    My academic background and qualification.
                </p>

            </div>

            <div className="education-timeline">

                <div className="timeline-line">
                    <span className="timeline-dot"></span>
                </div>

                <div className="education-card">

                    <div className="education-top">

                        <span className="education-tag">
                            UNDERGRADUATE DEGREE
                        </span>

                        <span className="education-year">
                            2021 — 2024
                        </span>

                    </div>

                    <div className="education-content">

                        <div className="education-icon">
                            <FiBookOpen />
                        </div>

                        <div className="education-info">

                            <h3>
                                Bachelor of Computer Applications (BCA)
                            </h3>

                            <h4>
                                Savitribai Phule Pune University (SPPU)
                            </h4>

                            <div className="education-location">
                                <FiMapPin />
                                <span>
                                    Pune, Maharashtra - India
                                </span>
                            </div>

                        </div>

                    </div>

                    <p className="education-description">
                        Completed a comprehensive undergraduate program
                        in computer applications, focusing on software
                        development, web technologies, data structures,
                        databases, and core computer science principles.
                    </p>

                    <div className="education-courses">

                        <h5>KEY COURSES</h5>

                        <div className="course-list">

                            {courses.map((course, index) => (
                                <span
                                    className="course-item"
                                    key={index}
                                >
                                    {course}
                                </span>
                            ))}

                        </div>

                    </div>

                    <div className="education-footer">
                        <FiCalendar />
                        <span>2021 - 2024</span>
                    </div>

                </div>

            </div>

        </section>
    );
}

export default Education;
