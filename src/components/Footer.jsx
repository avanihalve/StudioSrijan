import { Link } from "react-router-dom";
import "./footer.css";

export default function Footer() {
    return (
        <footer className="footer">
            <div className="footer-container">

                {/* Logo / Brand */}
                <div className="footer-brand">
                    <h2>Srijan Studio</h2>
                    <p>
                        Designing elegant interiors that blend beauty,
                        comfort and functionality.
                    </p>
                </div>

                {/* Quick Links */}
                <div className="footer-links">
                    <h3>Quick Links</h3>
                    <Link to="/">Home</Link>
                    <Link to="/about">About</Link>
                    <Link to="/contact">Contact</Link>
                </div>

                {/* Contact Info */}
                <div className="footer-contact">
                    <h3>Contact</h3>
                    <p>13, Pragati Nagar front of Water Tank near Rajendra Nagar INDORE (Madhya Pradesh)</p>
                    <p>Email: studiosrijan23@yahoo.com </p>
                    <p>Phone: +91 93402-20384</p>
                </div>

            </div>

            {/* Bottom Bar */}
            <div className="footer-bottom">
                <p>© 2026 Studio Srijan | All Rights Reserved</p>
            </div>
        </footer>
    );
}
