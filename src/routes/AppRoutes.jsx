import React from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import { loadAuthSession, clearAuthSession } from "../auth/authStorage";
import {
  AuthCallback,
  BusinessOnboarding,
  ClientQueue,
  ClientRegister,
  Login,
  LgpdConsent,
  ProfessionalDashboard,
  ProfessionalRegister,
  ProfileSettings,
  PrivacyPolicy,
  TermsOfUse,
  RoleChoice,
  Billing,
  SubscriptionCheckout,
} from "../pages";

const ROLE_HOME = Object.freeze({
  USER: "/clientQueue",
  PROFESSIONAL: "/professionalDashboard",
});

function RoleRoute({ role, children }) {
  const session = loadAuthSession();

  if (!session) return <Navigate to="/login" replace />;

  if (!ROLE_HOME[session.role]) {
    clearAuthSession();
    return <Navigate to="/login" replace />;
  }

  const allowedRoles = Array.isArray(role) ? role : [role];
  if (!allowedRoles.includes(session.role))
    return <Navigate to={ROLE_HOME[session.role]} replace />;

  return children;
}

function PublicRoute({ children }) {
  const session = loadAuthSession();

  if (session && ROLE_HOME[session.role])
    return <Navigate to={ROLE_HOME[session.role]} replace />;

  return children;
}

function HomeRoute() {
  const session = loadAuthSession();

  if (!session) return <Navigate to="/login" replace />;

  return (
    <Navigate
      to={
        session.role === "PROFESSIONAL"
          ? "/professionalDashboard"
          : "/clientQueue"
      }
      replace
    />
  );
}

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/oauth/callback" element={<AuthCallback />} />
      <Route path="/auth/callback" element={<AuthCallback />} />
      <Route path="/inicio" element={<HomeRoute />} />
      <Route path="/lgpd-consent" element={<LgpdConsent />} />
      <Route path="/politica-de-privacidade" element={<PrivacyPolicy />} />
      <Route path="/termos-de-uso" element={<TermsOfUse />} />

      <Route
        path="/login"
        element={
          <PublicRoute>
            <Login />
          </PublicRoute>
        }
      />
      <Route
        path="/register"
        element={
          <PublicRoute>
            <RoleChoice />
          </PublicRoute>
        }
      />
      <Route
        path="/clientRegister"
        element={
          <PublicRoute>
            <ClientRegister />
          </PublicRoute>
        }
      />
      <Route
        path="/professionalRegister"
        element={
          <PublicRoute>
            <ProfessionalRegister />
          </PublicRoute>
        }
      />

      <Route
        path="/clientQueue"
        element={
          <RoleRoute role={["USER", "PROFESSIONAL"]}>
            <ClientQueue />
          </RoleRoute>
        }
      />
      <Route
        path="/professionalDashboard"
        element={
          <RoleRoute role="PROFESSIONAL">
            <ProfessionalDashboard />
          </RoleRoute>
        }
      />
      <Route
        path="/professional/business/new"
        element={
          <RoleRoute role="PROFESSIONAL">
            <BusinessOnboarding />
          </RoleRoute>
        }
      />
      <Route
        path="/billing"
        element={
          <RoleRoute role="PROFESSIONAL">
            <Billing key="billing" />
          </RoleRoute>
        }
      />
      <Route
        path="/pricing"
        element={
          <RoleRoute role="PROFESSIONAL">
            <Billing />
          </RoleRoute>
        }
      />
      <Route
        path="/billing/checkout/:planId"
        element={
          <RoleRoute role="PROFESSIONAL">
            <SubscriptionCheckout />
          </RoleRoute>
        }
      />
      <Route
        path="/profile"
        element={
          <RoleRoute role={loadAuthSession()?.role}>
            <ProfileSettings />
          </RoleRoute>
        }
      />

      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}
