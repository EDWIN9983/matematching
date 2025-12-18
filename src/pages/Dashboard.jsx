import { auth } from "../firebase";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
    const user = auth.currentUser;
    const navigate = useNavigate();

    return (
        <div className="dashboard">
            <div className="dashboard-card">
                <h1>Welcome, {user?.displayName || "Member"} 👋</h1>

                <p>Your account is now active.</p>

                <div className="dashboard-actions">
                    <button
                        className="primary-btn"
                        onClick={() => navigate("/profile")}
                    >
                        View profile
                    </button>
                </div>

                <p className="dashboard-hint">
                    Profiles with photos get up to 5× more matches.
                </p>
            </div>
        </div>
    );
}
