import { useEffect, useState } from "react";
import { auth, db } from "../firebase";
import { doc, getDoc, updateDoc } from "firebase/firestore";
import ProfileTabs from "../components/ProfileTabs";
import ProfilePhotoUploader from "../components/ProfilePhotoUploader";

export default function Profile() {
    const user = auth.currentUser;

    const [data, setData] = useState(null);
    const [form, setForm] = useState({});
    const [editing, setEditing] = useState(false);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!user) return;

        const loadProfile = async () => {
            try {
                const snap = await getDoc(doc(db, "users", user.uid));
                if (snap.exists()) {
                    const profile = snap.data();
                    setData(profile);
                    setForm(profile);
                }
            } finally {
                setLoading(false);
            }
        };

        loadProfile();
    }, [user]);

    const saveProfile = async () => {
        if (!user) return;

        const updated = {
            about: form.about || "",
            lookingFor: form.lookingFor || "",
            interests: Array.isArray(form.interests) ? form.interests : [],
        };

        await updateDoc(doc(db, "users", user.uid), updated);

        setData(prev => ({ ...prev, ...updated }));
        setEditing(false);
    };

    if (loading) return null;
    if (!data) return <p>No profile data found.</p>;

    return (
        <>
            {/* TOP NAV TABS */}
            <ProfileTabs />

            <section className="profile">
                <div className="profile-card">

                    {/* PHOTO UPLOAD */}
                    <ProfilePhotoUploader
                        photo={data.photo}   {/* ✅ FIXED */}
                        name={data.name}
                    />

                    {/* HEADER */}
                    <div className="profile-header">
                        <h2>Your Profile</h2>

                        {!editing ? (
                            <button
                                onClick={() => setEditing(true)}
                                className="edit-btn"
                            >
                                Edit Profile
                            </button>
                        ) : (
                            <div className="edit-actions">
                                <button onClick={saveProfile} className="save-btn">
                                    Save
                                </button>
                                <button
                                    onClick={() => {
                                        setForm(data);
                                        setEditing(false);
                                    }}
                                    className="cancel-btn"
                                >
                                    Cancel
                                </button>
                            </div>
                        )}
                    </div>

                    {/* BASIC INFO */}
                    <label>Name</label>
                    <input value={data.name || ""} disabled />

                    <label>Gender</label>
                    <input value={data.gender || ""} disabled />

                    <label>Country</label>
                    <input value={data.country || ""} disabled />

                    {/* ABOUT */}
                    <h3>About Me</h3>
                    {editing ? (
                        <textarea
                            value={form.about || ""}
                            placeholder="Describe yourself..."
                            onChange={e =>
                                setForm({ ...form, about: e.target.value })
                            }
                        />
                    ) : (
                        <p className="placeholder-text">
                            {data.about || "Add something about yourself"}
                        </p>
                    )}

                    {/* LOOKING FOR */}
                    <h3>Looking For</h3>
                    {editing ? (
                        <textarea
                            value={form.lookingFor || ""}
                            placeholder="What are you looking for?"
                            onChange={e =>
                                setForm({ ...form, lookingFor: e.target.value })
                            }
                        />
                    ) : (
                        <p className="placeholder-text">
                            {data.lookingFor || "Describe your relationship goals"}
                        </p>
                    )}

                    {/* INTERESTS */}
                    <h3>Interests</h3>
                    {editing ? (
                        <input
                            value={(form.interests || []).join(", ")}
                            placeholder="Music, Travel, Sports"
                            onChange={e =>
                                setForm({
                                    ...form,
                                    interests: e.target.value
                                        .split(",")
                                        .map(i => i.trim())
                                        .filter(Boolean),
                                })
                            }
                        />
                    ) : (
                        <div className="interest-tags">
                            {data.interests?.length ? (
                                data.interests.map((i, idx) => (
                                    <span key={idx} className="tag">{i}</span>
                                ))
                            ) : (
                                <span className="placeholder-text">
                                    No interests added
                                </span>
                            )}
                        </div>
                    )}

                </div>
            </section>
        </>
    );
}
