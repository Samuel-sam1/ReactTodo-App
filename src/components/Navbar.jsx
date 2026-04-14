import { Search, List, Grid, Sun, Moon } from "lucide-react";
import { useTheme } from "./ThemeProvider";
import { useView } from "./ViewProvider";
import { useTasks } from "./TaskProvider";
import { useAuth } from "./AuthProvider";
import { useState } from "react";

const Navbar = () => {
  const { theme, toggleTheme } = useTheme();
  const { view, toggleView } = useView();
  const { setSearchTerm } = useTasks();
  const { user, logout } = useAuth();
  const [showSearch, setShowSearch] = useState(false);
  
  const toggleSearch = () => {
    setShowSearch(!showSearch);
    if (showSearch) {
      setSearchTerm("");
    }
  };

  return (
    <nav className="bg-card sticky top-0 z-10 shadow">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <h1 className="text-xl font-bold">TO DO+</h1>
            </div>
          </div>
          
          {user && (
            <div className="flex items-center ml-4 space-x-4">
              <div className={`${showSearch ? "block" : "hidden"} md:block`}>
                <input
                  type="text"
                  placeholder="Search tasks..."
                  className="px-4 py-2 rounded-md bg-secondary focus:outline-none focus:ring-2 focus:ring-primary w-full md:w-64"
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              
              <button
                onClick={toggleSearch}
                className="p-2 rounded-full hover:bg-secondary md:hidden"
                aria-label="Search"
              >
                <Search size={20} />
              </button>
              
              <button
                onClick={toggleView}
                className="p-2 rounded-full hover:bg-secondary"
                aria-label={`Switch to ${view === "list" ? "block" : "list"} view`}
              >
                {view === "list" ? <Grid size={20} /> : <List size={20} />}
              </button>
              
              <button
                onClick={toggleTheme}
                className="p-2 rounded-full hover:bg-secondary"
                aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
              >
                {theme === "light" ? <Moon size={20} /> : <Sun size={20} />}
              </button>
              
              <div className="relative">
                <button
                  onClick={logout}
                  className="flex text-sm border-2 border-transparent rounded-full focus:outline-none focus:border-gray-300"
                >
                  <img
                    className="h-8 w-8 rounded-full object-cover"
                    src={user.avatar || `https://ui-avatars.com/api/?name=${user.name}&background=random`}
                    alt={user.name}
                  />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
