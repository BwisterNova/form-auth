import { createBrowserRouter } from "react-router-dom";
import SignIn from "./components/SignIn";
import SignUp from "./components/SignUp";
import Dashboard from "./components/Dashboard";
import App from "./App.jsx";

// Define the routes for the application using createBrowserRouter
// This is the modern way to handle routing in React Router v6+
const router = createBrowserRouter([
  {
    path: "/", // Root path for App
    element: <App />,
  },
  {
    path: "/signin", // Root path for sign-in
    element: <SignIn />,
  },
  {
    path: "/signup", // Path for sign-up
    element: <SignUp />,
  },
  {
    path: "/dashboard", // Path for dashboard
    element: <Dashboard />,
  },
]);

export default router;
