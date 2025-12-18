import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";
import Onboarding from "./pages/Onboarding";

import OnboardingStep1 from "./components/OnboardingStep1";
import OnboardingStep2 from "./components/OnboardingStep2";
import RequireOnboarding from "./components/RequireOnboarding";

import { useAuth } from "./hooks/useAuth";

export default function App() {
    const { loading } = useAuth();

    if (loading) return null;

    return (
        <BrowserRouter>
            <Navbar />

            <Routes>
                {/* Public */}
                <Route path="/" element={<Home />} />

                {/* Onboarding flow */}
                <Route path="/onboarding" element={<Onboarding />}>
                    <Route index element={<OnboardingStep1 />} />
                    <Route path="step-2" element={<OnboardingStep2 />} />
                </Route>

                {/* Protected: requires step 2 done */}
                <Route
                    path="/dashboard"
                    element={
                        <RequireOnboarding>
                            <Dashboard />
                        </RequireOnboarding>
                    }
                />

                <Route
                    path="/profile"
                    element={
                        <RequireOnboarding>
                            <Profile />
                        </RequireOnboarding>
                    }
                />

                {/* Fallback */}
                <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
        </BrowserRouter>
    );
}
