import { useState } from "react";
import { doc, updateDoc } from "firebase/firestore";
import { db } from "../firebase";
import { useAuth } from "../hooks/useAuth";
import { useNavigate } from "react-router-dom";

export default function OnboardingStep1() {
    const { user } = useAuth();
    const navigate = useNavigate();

    const [gender, setGender] = useState("");
    const [dob, setDob] = useState("");
    const [country, setCountry] = useState("");
    const [error, setError] = useState("");

    const isAdult = (date) => {
        const today = new Date();
        const birth = new Date(date);
        let age = today.getFullYear() - birth.getFullYear();
        const m = today.getMonth() - birth.getMonth();
        if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) age--;
        return age >= 18;
    };

    const save = async (e) => {
        e.preventDefault();
        if (!user) return;

        if (!isAdult(dob)) {
            setError("You must be at least 18 years old.");
            return;
        }

        try {
            await updateDoc(doc(db, "users", user.uid), {
                gender,
                dob,
                country,
                profileStep1Completed: true,
                onboardingStep: 1,
                profileCompleted: false,
            });

            navigate("/onboarding/step-2", { replace: true });
        } catch {
            setError("Could not save your information. Please try again.");
        }
    };

    return (
        <div className="page">
            <h2>Complete your profile</h2>
            <p>This helps us show better matches.</p>

            <form className="form" onSubmit={save}>
                <label>
                    Gender
                    <select value={gender} onChange={(e) => setGender(e.target.value)} required>
                        <option value="">Select…</option>
                        <option value="male">Male</option>
                        <option value="female">Female</option>
                        <option value="other">Other</option>
                    </select>
                </label>

                <label>
                    Date of Birth
                    <input type="date" value={dob} onChange={(e) => setDob(e.target.value)} required />
                </label>

                <label>
                    Country / Resident
                    <select value={country} onChange={(e) => setCountry(e.target.value)} required>
                        <option value="">Select country…</option>
                        <option>Turkey</option>
                        <option>Germany</option>
                        <option>France</option>
                        <option>United Kingdom</option>
                        <option>United States</option>
                        <option>India</option>
                        <option>Japan</option>
                    </select>
                </label>

                {error && <p className="form-error">{error}</p>}

                <button className="submit" type="submit">
                    Continue →
                </button>
            </form>
        </div>
    );
}
