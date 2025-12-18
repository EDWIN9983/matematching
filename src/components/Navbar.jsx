import { signOut } from "firebase/auth";
import { auth } from "../firebase";
import { useAuth } from "../hooks/useAuth";
import { useNavigate } from "react-router-dom";

export default function Navbar() {
    const { user, loading } = useAuth();
    const navigate = useNavigate();

    if (loading) return null;

    const goAuth = () => {
        document
            .getElementById("auth-section")
            ?.scrollIntoView({ behavior: "smooth" });
    };

    const handleLogout = async () => {
        await signOut(auth);
        navigate("/", { replace: true });
    };

    return (
        <header className="header">
            <div className="logo-wrap">
                <div className="logo">MateMatching</div>
                <div className="logo-sub">by GuletTrip</div>
            </div>

            <div className="nav-right">
                <select className="lang-select">
                    <option>English</option>
                    <option>Spanish</option>
                    <option>French</option>
                    <option>German</option>
                    <option>Arabic</option>
                    <option>Portuguese</option>
                    <option>Hindi</option>
                    <option>Bengali</option>
                    <option>Turkish</option>
                    <option>Russian</option>
                    <option>Japanese</option>
                    <option>Chinese</option>
                </select>

                {user && (
                    <>
                        <div className="notification">
                            🔔 <span className="notif-badge">3</span>
                        </div>

                        <button className="nav-btn outline" onClick={handleLogout}>
                            Logout
                        </button>
                    </>
                )}

                {!user && (
                    <>
                        <button className="nav-btn outline" onClick={goAuth}>
                            Login
                        </button>
                        <button className="nav-btn primary" onClick={goAuth}>
                            Sign up
                        </button>
                    </>
                )}
            </div>
        </header>
    );
}
