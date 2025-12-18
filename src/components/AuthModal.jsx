import { signInWithPopup } from "firebase/auth";
import { doc, getDoc, setDoc, serverTimestamp } from "firebase/firestore";
import { auth, googleProvider, db } from "../firebase";
import { useNavigate } from "react-router-dom";

export default function AuthModal({ mode = "signup", onClose }) {
  const navigate = useNavigate();

  const handleGoogle = async () => {
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const user = result.user;

      // Save to Firestore if new
      const userRef = doc(db, "users", user.uid);
      const snap = await getDoc(userRef);

      if (!snap.exists()) {
        await setDoc(userRef, {
          uid: user.uid,
          name: user.displayName || "",
          email: user.email || "",
          photo: user.photoURL || "",
          provider: "google",
          createdAt: serverTimestamp(),
          profileCompleted: false,
        });
        navigate("/onboarding");
      } else {
        // If profileCompleted false -> onboarding, else dashboard
        const data = snap.data();
        navigate(data?.profileCompleted ? "/dashboard" : "/onboarding");
      }

      onClose?.();
    } catch (e) {
      console.error("AUTH ERROR:", e?.code, e?.message);
      alert(e?.message || "Login failed");
    }
  };

  return (
    <div className="auth-overlay" onClick={onClose}>
      <div className="auth-modal" onClick={(e) => e.stopPropagation()}>
        <button className="auth-close" onClick={onClose} aria-label="Close">✕</button>

        <h2>{mode === "login" ? "Login" : "Sign up"}</h2>
        <p className="auth-sub">
          {mode === "login"
            ? "Welcome back. Continue to your dashboard."
            : "Create your account to unlock real profiles and chat."}
        </p>

        <button className="social-btn google" onClick={handleGoogle} type="button">
          Continue with Google
        </button>

        <div className="auth-hint">
          {mode === "login" ? "No account yet? Use Sign up." : "Already have an account? Use Login."}
        </div>
      </div>
    </div>
  );
}
