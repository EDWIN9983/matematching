import { NavLink } from "react-router-dom";

export default function ProfileTabs() {
    return (
        <div className="profile-tabs">
            <NavLink
                to="/profile"
                className={({ isActive }) => (isActive ? "active" : "")}
            >
                Profile
            </NavLink>

            <NavLink
                to="/matches"
                className={({ isActive }) => (isActive ? "active" : "")}
            >
                Matches
            </NavLink>

            <NavLink
                to="/likes"
                className={({ isActive }) => (isActive ? "active" : "")}
            >
                Likes
            </NavLink>

            <NavLink
                to="/messages"
                className={({ isActive }) => (isActive ? "active" : "")}
            >
                Messages
            </NavLink>
        </div>
    );
}
