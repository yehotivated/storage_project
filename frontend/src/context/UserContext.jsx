import { createContext, useContext, useState } from "react";

// Create context
export const UserContext = createContext();

// Provider component
export function UserProvider({ children }) {
  const [user, setUser] = useState(null); // { username, token }

  return (
    <UserContext.Provider value={{ user, setUser }}>
      {children}
    </UserContext.Provider>
  );
}

// Hook to use user context
export const useUser = () => useContext(UserContext);