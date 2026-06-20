import { createBrowserRouter } from "react-router-dom";

import MainLayout from "../layouts/MainLayout";
import Login from "../pages/Login";
import Dashboard from "../pages/Dashboard";
import Courses from "../pages/Courses";
import CourseDetails from "../pages/CourseDetails";
// import MentorDashboard from "../pages/MentorDashboard";
import NotFound from "../pages/NotFound";
import ProtectedRoute from "./ProtectedRoutes";
import Register from "../pages/Register";

export const router = createBrowserRouter([
  {
     element: (
      <ProtectedRoute>
        <MainLayout />
      </ProtectedRoute>
    ),
    children: [
      {
        path: "/dashboard",
        element: <Dashboard />,
      },
      {
        path: "/courses",
        element: <Courses />,
      },
      {
        path: "/courses/:courseId",
        element: <CourseDetails />,
      },
      // {
      //   path: "/mentor",
      //   element: <MentorDashboard />,
      // },
    ],
  },
  {
    path: "/",
    element: <Login />,
  },
  {
    path: "/register",
    element: <Register />,
  },
    {
        path: "*",
        element: <NotFound />,
    },
]);