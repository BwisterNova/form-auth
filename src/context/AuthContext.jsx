import { createContext, useContext, useState } from "react";

// Create a context for authentication state
// This allows sharing authentication data across the app without prop drilling
const AuthContext = createContext();

// AuthProvider component: Wraps the app to provide authentication context
// It manages the session state and makes it available to child components
export function AuthProvider({ children }) {
  // State to hold the current user session (e.g., user data from Supabase)
  // Initially set to null (no user logged in)
  const [session, setSession] = useState(null);

  // Provide the session state to all child components
  // Note: setSession is not exposed here, but can be added if needed for login/logout
  return (
    <AuthContext.Provider value={{ session }}>{children}</AuthContext.Provider>
  );
}

// Custom hook to use the AuthContext
// This makes it easy to access authentication state in any component
export default function useAuth() {
  return useContext(AuthContext);
}
