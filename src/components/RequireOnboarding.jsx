import { Navigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../firebase";
import { useEffect, useState } from "react";

export default function RequireOnboarding({ children }) {
    const { user, loading } = useAuth();
    const [status, setStatus] = useState("loading");

    useEffect(() => {
        if (!user) return;

        let mounted = true;

        const check = async () => {
            try {
                const snap = await getDoc(doc(db, "users", user.uid));

                if (!mounted) return;

                if (!snap.exists()) {
                    setStatus("step1");
                    return;
                }

                const data = snap.data();

                if (!data.profileStep1Completed) {
                    setStatus("step1");
                } else if (!data.profileStep2Completed) {
                    setStatus("step2");
                } else {
                    setStatus("done");
                }
            } catch {
                setStatus("step1");
            }
        };

        check();

        return () => {
            mounted = false;
        };
    }, [user]);

    if (loading || status === "loading") return null;

    if (!user) return <Navigate to="/" replace />;

    if (status === "step1") return <Navigate to="/onboarding" replace />;

    if (status === "step2") return <Navigate to="/onboarding/step-2" replace />;

    return children;
}
