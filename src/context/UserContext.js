"use client";

import { createContext, useContext, useState } from "react";

const UserContext = createContext();

export function UserProvider({ children }) {
  const [activeUser, setActiveUser] = useState(null);

  const logout = () => {
    setActiveUser(null);
  };

  return (
    <UserContext.Provider
      value={{
        activeUser,
        setActiveUser,
        logout,
      }}
    >
      {children}
    </UserContext.Provider>
  );
}

export const useUser = () => useContext(UserContext);
