import { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const storedUser = localStorage.getItem("user");
    return storedUser ? JSON.parse(storedUser) : null;
  });
  const [registeredUsers, setRegisteredUsers] = useState(() => {
    const storedUsers = localStorage.getItem("registeredUsers");
    return storedUsers ? JSON.parse(storedUsers) : {};
  });

  useEffect(() => {
    if (user) {
      localStorage.setItem("user", JSON.stringify(user));
    } else {
      localStorage.removeItem("user");
    }
    localStorage.setItem("registeredUsers", JSON.stringify(registeredUsers));
  }, [user, registeredUsers]);

  const login = (userData) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const { email } = userData;
        // Check if user exists in registeredUsers
        if (!registeredUsers[email]) {
          reject(new Error("User not found. Please sign up first."));
          return;
        }
        // Update user with stored data (including todos)
        const fullUserData = { ...registeredUsers[email], email };
        setUser(fullUserData);
        resolve(fullUserData);
      }, 500);
    });
  };

  const signup = (userData) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const { email, name, avatar } = userData;
        // Register new user
        const newUser = { name, avatar, todos: [] }; // Initialize with empty todo list
        setRegisteredUsers((prev) => ({ ...prev, [email]: newUser }));
        setUser({ email, ...newUser });
        resolve({ email, ...newUser });
      }, 500);
    });
  };

  const logout = () => {
    setUser(null);
  };

  // Function to update todos (to be used in your dashboard)
  const updateTodos = (todos) => {
    if (user) {
      setRegisteredUsers((prev) => ({
        ...prev,
        [user.email]: { ...prev[user.email], todos },
      }));
      setUser((prev) => ({ ...prev, todos }));
    }
  };

  return (
    <AuthContext.Provider value={{ user, login, signup, logout, updateTodos }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
