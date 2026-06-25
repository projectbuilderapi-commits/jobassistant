import {
  Routes,
  Route,
} from "react-router-dom";

import Dashboard
  from "../pages/Dashboard";

import Applications
  from "../pages/Applications";

import Interviews
  from "../pages/Interviews";

import Companies
  from "../pages/Companies";

import Profile
  from "../pages/Profile";

import Settings
  from "../pages/Settings";

import AppLayout
  from "../layout/AppLayout";

const AppRoutes = () => {
  return (
    <Routes>

      <Route
        element={
          <AppLayout />
        }
      >
        <Route
          path="/"
          element={
            <Dashboard />
          }
        />

        <Route
          path="/applications"
          element={
            <Applications />
          }
        />

        <Route
          path="/interviews"
          element={
            <Interviews />
          }
        />

        <Route
          path="/companies"
          element={
            <Companies />
          }
        />

        <Route
          path="/profile"
          element={
            <Profile />
          }
        />

        <Route
          path="/settings"
          element={
            <Settings />
          }
        />
      </Route>

    </Routes>
  );
};

export default AppRoutes;