import { signInWithPopup } from "firebase/auth";
import { doc, getDoc, setDoc, serverTimestamp } from "firebase/firestore";
import { auth, googleProvider, db } from "../firebase";
import { useNavigate } from "react-router-dom";

export default function AuthSection() {
    const navigate = useNavigate();

    const handleGoogleLogin = async () => {
        try {
            const result = await signInWithPopup(auth, googleProvider);
            const user = result.user;

            const ref = doc(db, "users", user.uid);
            const snap = await getDoc(ref);

            if (!snap.exists()) {
                await setDoc(ref, {
                    uid: user.uid,
                    name: user.displayName || "",
                    email: user.email || "",
                    photo: user.photoURL || "",
                    provider: "google",

                    profileStep1Completed: false,
                    profileStep2Completed: false,
                    photoUploaded: false,

                    createdAt: serverTimestamp(),
                });

                navigate("/onboarding");
            } else {
                navigate(
                    snap.data().profileStep2Completed
                        ? "/dashboard"
                        : "/onboarding"
                );
            }
        } catch (err) {
            alert(err.message);
        }
    };

    return (
        <section className="auth-section" id="auth-section">
            <div className="auth-container">
                <div className="auth-left">
                    <h2>24 Years of Real Connections</h2>
                    <p>Make space for real love.</p>
                </div>

                <div className="auth-card">
                    <div className="auth-card-header">
                        🔒 Register now to see who’s in your area
                        <span>It’s free to join</span>
                    </div>

                    <button
                        className="social-btn google"
                        onClick={handleGoogleLogin}
                    >
                        Continue with Google
                    </button>

                    <button className="social-btn facebook" disabled>
                        Continue with Facebook
                    </button>

                    <div className="divider">or login with email</div>

                    <form className="email-login">
                        <input type="email" placeholder="Email address" disabled />
                        <input type="password" placeholder="Password" disabled />
                        <button type="button" disabled>
                            Login (coming soon)
                        </button>
                    </form>
                </div>
            </div>
        </section>
    );
}
