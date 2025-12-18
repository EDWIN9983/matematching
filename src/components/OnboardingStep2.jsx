import { useState } from "react";
import { auth, db } from "../firebase";
import { doc, updateDoc, serverTimestamp } from "firebase/firestore";
import { useNavigate } from "react-router-dom";

export default function OnboardingStep2() {
    const navigate = useNavigate();
    const user = auth.currentUser;

    const [relationship, setRelationship] = useState("");
    const [lifestyle, setLifestyle] = useState("");
    const [religion, setReligion] = useState("");
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!user) return;

        if (!relationship || !lifestyle) {
            setError("Please complete all required fields.");
            return;
        }

        try {
            setSaving(true);

            await updateDoc(doc(db, "users", user.uid), {
                relationship,
                lifestyle,
                religion,

                profileStep2Completed: true,
                photoUploaded: false,
                onboardingStep: 2,
                profileCompleted: false,

                updatedAt: serverTimestamp(),
            });

            navigate("/dashboard", { replace: true });
        } catch {
            setError("Could not save your profile. Please try again.");
        } finally {
            setSaving(false);
        }
    };

    return (
        <section className="onboarding">
            <div className="onboarding-card">
                <h2>More about you</h2>
                <p>This helps us find better matches.</p>

                <form onSubmit={handleSubmit}>
                    <label>
                        What are you looking for?
                        <select value={relationship} onChange={(e) => setRelationship(e.target.value)} required>
                            <option value="">Select</option>
                            <option value="serious">Serious relationship</option>
                            <option value="marriage">Marriage</option>
                            <option value="friendship">Friendship</option>
                            <option value="not_sure">Not sure yet</option>
                        </select>
                    </label>

                    <label>
                        Lifestyle
                        <select value={lifestyle} onChange={(e) => setLifestyle(e.target.value)} required>
                            <option value="">Select</option>
                            <option value="active">Active</option>
                            <option value="balanced">Balanced</option>
                            <option value="calm">Calm</option>
                        </select>
                    </label>

                    <label>
                        Religion (optional)
                        <select value={religion} onChange={(e) => setReligion(e.target.value)}>
                            <option value="">Prefer not to say</option>
                            <option value="christian">Christian</option>
                            <option value="muslim">Muslim</option>
                            <option value="jewish">Jewish</option>
                            <option value="buddhist">Buddhist</option>
                            <option value="hindu">Hindu</option>
                            <option value="other">Other</option>
                        </select>
                    </label>

                    {error && <p className="form-error">{error}</p>}

                    <button type="submit" className="primary-btn" disabled={saving}>
                        {saving ? "Saving..." : "Finish →"}
                    </button>
                </form>
            </div>
        </section>
    );
}
