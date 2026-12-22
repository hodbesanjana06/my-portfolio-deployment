
import { useState } from "react";
import emailjs from "@emailjs/browser";

import {
    FiMail,
    FiGithub,
    FiLinkedin,
    FiSend
} from "react-icons/fi";

import "../styles/Contact.css";

function Contact() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        title: "",
        message: ""
    });

    const [loading, setLoading] = useState(false);
    const [status, setStatus] = useState("");

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setLoading(true);
        setStatus("");

        try {
            await emailjs.send(
                import.meta.env.VITE_EMAILJS_SERVICE_ID,
                import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
                {
                    name: formData.name,
                    email: formData.email,
                    title: formData.title,
                    message: formData.message
                },
                import.meta.env.VITE_EMAILJS_PUBLIC_KEY
            );

            setStatus("success");
            setFormData({
                name: "",
                email: "",
                title: "",
                message: ""
            });

        } catch (error) {
            console.error("Email sending failed:", error);
            setStatus("error");

        } finally {
            setLoading(false);
        }
    };

    return (
        <section className="contact-section" id="contact">

            <div className="contact-heading">
                <span className="section-label">
                    05 / GET IN TOUCH
                </span>

                <h2>
                    LET'S <span>CONNECT.</span>
                </h2>
            </div>

            <div className="contact-container">

                {/* Contact Form */}

                <div className="contact-form-card">

                    <form
                        className="contact-form"
                        onSubmit={handleSubmit}
                    >

                        <div className="form-row">

                            <div className="form-group">
                                <label>Your Name</label>

                                <input
                                    type="text"
                                    name="name"
                                    placeholder="Your Name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label>Your Email</label>

                                <input
                                    type="email"
                                    name="email"
                                    placeholder="example@gmail.com"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                        </div>

                        <div className="form-group">
                            <label>Subject</label>

                            <input
                                type="text"
                                name="title"
                                placeholder="Project Inquiry"
                                value={formData.title}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label>Your Message</label>

                            <textarea
                                name="message"
                                placeholder="Tell me about your project or inquiry..."
                                rows="5"
                                value={formData.message}
                                onChange={handleChange}
                                required
                            ></textarea>
                        </div>

                        <button
                            type="submit"
                            className="send-button"
                            disabled={loading}
                        >
                            {loading ? "Sending..." : "Send Message"}

                            <FiSend />
                        </button>

                        {status === "success" && (
                            <p className="form-success">
                                Message sent successfully! I'll get back to you soon.
                            </p>
                        )}

                        {status === "error" && (
                            <p className="form-error">
                                Something went wrong. Please try again.
                            </p>
                        )}

                    </form>

                </div>

                {/* Contact Information */}

                <div className="contact-info-card">

                    <h3>Let's Talk</h3>

                    <p>
                        Have a project idea or an opportunity?
                        Feel free to reach out. I'd love to hear from you!
                    </p>

                    <div className="contact-info-item">

                        <div className="contact-info-icon">
                            <FiMail />
                        </div>

                        <div>
                            <span>Email</span>
                            <a href="mailto:hodbesanjana@gmail.com">hodbesanjana@gmail.com</a>
                        </div>

                    </div>

                    <div className="contact-info-item">

                        <div className="contact-info-icon">
                            <FiGithub />
                        </div>

                        <div>
                            <span>GitHub</span>
                            <a
                                href="https://github.com/hodbesanjana06"
                                target="_blank"
                                rel="noreferrer"
                            >
                                hodbesanjana06
                            </a>
                        </div>

                    </div>

                    <div className="social-divider"></div>

                    <h4 className="social-heading">
                        FIND ME ON
                    </h4>

                    <div className="contact-socials">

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
<<<<<<< HEAD
                            target="_blank"
                            rel="noreferrer"
=======
>>>>>>> 4bfd26bb9bf6b756764eb5a5960f2fd6e36f6235
                            aria-label="LinkedIn"
                        >
                            <FiLinkedin />
                        </a>

                    </div>

                </div>

            </div>

        </section>
    );
}

export default Contact;
