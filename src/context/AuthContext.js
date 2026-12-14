import { createContext, useState } from 'react';

export const AuthContext = createContext(null);

export default function AuthContextProvider({ children }) {
  const [user, setUser] = useState(null);

  function authenticate(data) {
    setUser({
      uid: data.localId,
      token: data.idToken,
      email: data.email,
    });
  }

  function logout() {
    setUser(null);
  }

  return (
    <AuthContext.Provider
      value={{
        isAuthenticated: user !== null,
        user,
        authenticate,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
