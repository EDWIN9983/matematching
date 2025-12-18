import AuthSection from "../components/AuthSection";
import { useAuth } from "../hooks/useAuth";

export default function Home() {
    const { user } = useAuth(); // ✅ reactive auth state

    return (
        <>
            {/* ================= HERO ================= */}
            <div className="hero">
                <div className="hero-content">
                    <h1>Your Journey to Real Love Starts Here</h1>
                    <p>
                        Discover meaningful connections through a premium, safe,
                        love-focused matching experience.
                    </p>
                </div>
            </div>

            {/* ================= SERVICES ================= */}
            <section className="section">
                <h2>Explore Our Services</h2>
                <p className="section-intro">
                    We combine personality insights, AI compatibility and premium security
                    to help you meet the right person.
                </p>

                <div className="service-row">
                    <div
                        className="service-card"
                        style={{ backgroundImage: "url(/images/service_ai_placeholder.jpg)" }}
                    >
                        <div className="service-text">
                            <h3>AI-Powered Matching</h3>
                            <p>Smart suggestions for meaningful relationships.</p>
                        </div>
                    </div>

                    <div
                        className="service-card"
                        style={{
                            backgroundImage: "url(/images/service_verified_placeholder.jpg)",
                        }}
                    >
                        <div className="service-text">
                            <h3>Verified Profiles</h3>
                            <p>Safety first with identity-verified accounts.</p>
                        </div>
                    </div>

                    <div
                        className="service-card"
                        style={{
                            backgroundImage: "url(/images/service_chat_placeholder.jpg)",
                        }}
                    >
                        <div className="service-text">
                            <h3>Private Chat</h3>
                            <p>Encrypted conversations for real connection.</p>
                        </div>
                    </div>

                    <div
                        className="service-card"
                        style={{
                            backgroundImage:
                                "url(/images/service_personality_placeholder.jpg)",
                        }}
                    >
                        <div className="service-text">
                            <h3>Personality Picks</h3>
                            <p>Matches who truly resonate with your vibe.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* ================= AUTH SECTION ================= */}
            {/* Only visible when NOT logged in */}
            {!user && <AuthSection />}

            {/* ================= FOOTER ================= */}
            <footer>
                <div className="footer-social">
                    <img
                        src="https://cdn-icons-png.flaticon.com/512/174/174848.png"
                        alt="Facebook"
                    />
                    <img
                        src="https://cdn-icons-png.flaticon.com/512/174/174855.png"
                        alt="Instagram"
                    />
                    <img
                        src="https://cdn-icons-png.flaticon.com/512/733/733579.png"
                        alt="Twitter"
                    />
                    <img
                        src="https://cdn-icons-png.flaticon.com/512/1384/1384060.png"
                        alt="YouTube"
                    />
                </div>
                <p>Privacy Policy | Cookies | Terms & Conditions</p>
                <p>© 2025 MateMatching</p>
            </footer>
        </>
    );
}
