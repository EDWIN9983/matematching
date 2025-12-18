import { useNavigate } from "react-router-dom";
import { auth } from "../firebase";

export default function DashboardWelcome() {
    const navigate = useNavigate();
    const user = auth.currentUser;

    return (
        <div className="dashboard-card">
            <h1>Welcome, {user?.displayName || "Member"} 👋</h1>

            <p>
                Your account is now active. You’re one step closer to meaningful connections.
            </p>

            <div className="dashboard-actions">
                <button
                    className="primary-btn"
                    onClick={() => navigate("/onboarding")}
                >
                    Complete profile
                </button>

                <button
                    className="secondary-btn"
                    onClick={() => navigate("/dashboard")}
                >
                    Browse matches
                </button>
            </div>

            <p className="dashboard-hint">
                Profiles with photos and detailed info receive up to 5× more matches.
            </p>
        </div>
    );
}
