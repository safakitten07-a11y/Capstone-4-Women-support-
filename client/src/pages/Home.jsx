
import { Link } from "react-router-dom";

function Home() {
    return (
        <div className="home-page">

            <section className="hero-section">
                <div className="hero-content">

                    <p className="hero-tag">
                        WOMEN SUPPORT & AWARENESS
                    </p>

                    <h1>
                        Empowering Women,
                        <span> Building a Better Future</span>
                    </h1>

                    <p className="hero-description">
                        Discover helpful resources, government schemes,
                        women's rights information and support services
                        all in one place.
                    </p>

                    <Link to="/resources" className="hero-button">
                        Explore Resources →
                    </Link>

                </div>

                <div className="hero-image">
                    <div className="hero-circle">
                        <div className="hero-icon">🌸</div>
                        <h2>Knowledge is Power</h2>
                        <p>Awareness • Support • Empowerment</p>
                    </div>
                </div>
            </section>

            <section className="about-section">

                <p className="section-tag">OUR PURPOSE</p>

                <h2>Every Woman Deserves Support</h2>

                <p>
                    Our portal helps women access important information
                    about their rights, available schemes, helplines
                    and support organizations.
                </p>

            </section>

            <section className="category-section">

                <p className="section-tag">EXPLORE</p>

                <h2>What You Can Find Here</h2>

                <div className="category-grid">

                    <Link
                        to="/resources?category=Women's%20Rights"
                        className="category-card"
                    >
                        <div className="category-icon">⚖️</div>

                        <h3>Women's Rights</h3>

                        <p>
                            Learn about women's rights and legal awareness.
                        </p>

                        <span className="category-link">
                            Explore Resources →
                        </span>
                    </Link>

                    <Link
                        to="/resources?category=Government%20Schemes"
                        className="category-card"
                    >
                        <div className="category-icon">📋</div>

                        <h3>Government Schemes</h3>

                        <p>
                            Explore government schemes and benefits.
                        </p>

                        <span className="category-link">
                            Explore Resources →
                        </span>
                    </Link>

                    <Link
                        to="/resources?category=Helplines"
                        className="category-card"
                    >
                        <div className="category-icon">📞</div>

                        <h3>Helplines</h3>

                        <p>
                            Find important helpline contact information.
                        </p>

                        <span className="category-link">
                            Explore Resources →
                        </span>
                    </Link>

                    <Link
                        to="/resources?category=Support%20Organizations"
                        className="category-card"
                    >
                        <div className="category-icon">🤝</div>

                        <h3>Support Organizations</h3>

                        <p>
                            Discover organizations offering support.
                        </p>

                        <span className="category-link">
                            Explore Resources →
                        </span>
                    </Link>

                </div>

            </section>

            <section className="bottom-section">

                <h2>Know Your Rights. Find Your Support.</h2>

                <p>
                    Explore the available resources and stay informed.
                </p>

                <Link to="/resources" className="hero-button">
                    View All Resources
                </Link>

            </section>

        </div>
    );
}

export default Home;
