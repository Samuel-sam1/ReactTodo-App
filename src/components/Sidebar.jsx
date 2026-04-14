// import { useTasks } from "./TaskProvider";
// import { Home, CheckSquare, Calendar, Settings, Star, Inbox } from "lucide-react";
// import ProgressRing from "./ProgressRing";
// import { useState } from "react";

// const Sidebar = () => {
//   const { tasks, progress } = useTasks();
//   const [activeTab, setActiveTab] = useState("all");
  
//   // Task statistics
//   const totalTasks = tasks.length;
//   const completedTasks = tasks.filter(task => task.completed).length;
//   const pendingTasks = totalTasks - completedTasks;

//   return (
//     <aside className="w-64 border-r border-border h-[calc(100vh-4rem)] overflow-y-auto hidden md:block">
//       <div className="p-4">
//         <div className="mb-6">
//           <div className="flex justify-center">
//             <ProgressRing progress={progress} />
//           </div>
//         </div>
        
//         <div className="mb-6">
//           <h3 className="text-sm font-medium mb-2 text-muted-foreground">Task Stats</h3>
//           <div className="bg-card p-3 rounded-lg shadow">
//             <div className="flex justify-between mb-2">
//               <span>Total</span>
//               <span className="font-medium">{totalTasks}</span>
//             </div>
//             <div className="flex justify-between mb-2">
//               <span>Completed</span>
//               <span className="font-medium">{completedTasks}</span>
//             </div>
//             <div className="flex justify-between">
//               <span>Pending</span>
//               <span className="font-medium">{pendingTasks}</span>
//             </div>
//           </div>
//         </div>
        
//         <div>
//           <h3 className="text-sm font-medium mb-2 text-muted-foreground">Categories</h3>
//           <nav>
//             <ul className="space-y-1">
//               <li>
//                 <button 
//                   className={`w-full flex items-center space-x-3 px-3 py-2 rounded-md transition-colors ${
//                     activeTab === "all" ? "bg-primary text-primary-foreground" : "hover:bg-secondary"
//                   }`}
//                   onClick={() => setActiveTab("all")}
//                 >
//                   <Home size={18} />
//                   <span>All Tasks</span>
//                 </button>
//               </li>
//               <li>
//                 <button 
//                   className={`w-full flex items-center space-x-3 px-3 py-2 rounded-md transition-colors ${
//                     activeTab === "today" ? "bg-primary text-primary-foreground" : "hover:bg-secondary"
//                   }`}
//                   onClick={() => setActiveTab("today")}
//                 >
//                   <CheckSquare size={18} />
//                   <span>Today</span>
//                 </button>
//               </li>
//               <li>
//                 <button 
//                   className={`w-full flex items-center space-x-3 px-3 py-2 rounded-md transition-colors ${
//                     activeTab === "important" ? "bg-primary text-primary-foreground" : "hover:bg-secondary"
//                   }`}
//                   onClick={() => setActiveTab("important")}
//                 >
//                   <Star size={18} />
//                   <span>Important</span>
//                 </button>
//               </li>
//               <li>
              
//               </li>
//             </ul>
//           </nav>
//         </div>
//       </div>
//     </aside>
//   );
// };

// export default Sidebar;
import { useTasks } from "./TaskProvider";
import { useAuth } from "./AuthProvider";
import { useView } from "./ViewProvider";
import { Home, CheckSquare, Calendar, Settings, Star, Inbox, Menu, Clock, AlertTriangle } from "lucide-react";
import ProgressRing from "./ProgressRing";
import { useState, useEffect } from "react";

const Sidebar = () => {
  const { tasks, progress, filterTasksByCategory, activeFilter } = useTasks();
  const { user } = useAuth();
  const { toggleStats } = useView();
  const [activeTab, setActiveTab] = useState("all");
  
  // Task stats
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(task => task.completed).length;
  const pendingTasks = totalTasks - completedTasks;
  
  // Due tasks
  const dueTodayTasks = tasks.filter(task => {
    if (!task.dueDate || task.completed) return false;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const dueDate = new Date(task.dueDate);
    dueDate.setHours(0, 0, 0, 0);
    return today.getTime() === dueDate.getTime();
  }).length;
  
  // Overdue tasks
  const overdueTasks = tasks.filter(task => {
    if (!task.dueDate || task.completed) return false;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const dueDate = new Date(task.dueDate);
    dueDate.setHours(0, 0, 0, 0);
    return today.getTime() > dueDate.getTime();
  }).length;

  useEffect(() => {
    setActiveTab(activeFilter);
  }, [activeFilter]);

  const handleCategoryClick = (category) => {
    setActiveTab(category);
    filterTasksByCategory(category);
  };

  return (
    <aside className="w-64 bg-white border-r border-green-100 h-screen p-4 overflow-y-auto">
      <div className="h-full flex flex-col">
        {/* Sidebar Header with User Info and Hamburger */}
        <div className="flex items-center justify-between mb-6 pb-4 border-b border-green-100">
          <div className="flex-1">
            <h2 className="text-lg font-bold text-green-700">Welcome, {user?.name || "User"}!</h2>
            <p className="text-sm text-muted-foreground">Your tasks await</p>
          </div>
          <button 
            onClick={toggleStats}
            className="p-2 text-green-700 hover:bg-green-50 rounded-full transition-colors"
          >
            <Menu size={20} />
          </button>
        </div>
        
        {/* Task Progress */}
        <div className="mb-6 pb-4 border-b border-green-100">
          <div className="flex justify-center mb-4">
            <ProgressRing 
              progress={progress} 
              size={100} 
              strokeWidth={10} 
              circleColor="#f0fdf4" 
              progressColor="#16a34a"
            />
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div className="bg-green-50 p-2 rounded-md text-center">
              <p className="text-xs text-green-700">Completed</p>
              <p className="text-lg font-bold text-green-700">{completedTasks}</p>
            </div>
            <div className="bg-green-50 p-2 rounded-md text-center">
              <p className="text-xs text-green-700">Pending</p>
              <p className="text-lg font-bold text-green-700">{pendingTasks}</p>
            </div>
          </div>
        </div>
        
        {/* Categories */}
        <div className="flex-1">
          <h3 className="text-sm font-semibold mb-2 text-muted-foreground">CATEGORIES</h3>
          <nav className="space-y-1">
            <button
              onClick={() => handleCategoryClick("all")}
              className={`w-full flex items-center space-x-2 p-2 rounded-md ${
                activeTab === "all" ? "bg-green-100 text-green-700" : "hover:bg-green-50 text-green-600"
              }`}
            >
              <Home size={18} />
              <span>All Tasks</span>
            </button>
            <button
              onClick={() => handleCategoryClick("today")}
              className={`w-full flex items-center space-x-2 p-2 rounded-md ${
                activeTab === "today" ? "bg-green-100 text-green-700" : "hover:bg-green-50 text-green-600"
              }`}
            >
              <CheckSquare size={18} />
              <span>Today's Tasks</span>
            </button>
            <button
              onClick={() => handleCategoryClick("important")}
              className={`w-full flex items-center space-x-2 p-2 rounded-md ${
                activeTab === "important" ? "bg-green-100 text-green-700" : "hover:bg-green-50 text-green-600"
              }`}
            >
              <Star size={18} />
              <span>Important</span>
            </button>
            <button
              onClick={() => handleCategoryClick("due-today")}
              className={`w-full flex items-center justify-between p-2 rounded-md ${
                activeTab === "due-today" ? "bg-green-100 text-green-700" : "hover:bg-green-50 text-green-600"
              }`}
            >
              <div className="flex items-center space-x-2">
                <Clock size={18} />
                <span>Due Today</span>
              </div>
              {dueTodayTasks > 0 && (
                <span className="bg-yellow-500 text-white px-2 py-0.5 rounded-full text-xs">
                  {dueTodayTasks}
                </span>
              )}
            </button>
            <button
              onClick={() => handleCategoryClick("overdue")}
              className={`w-full flex items-center justify-between p-2 rounded-md ${
                activeTab === "overdue" ? "bg-green-100 text-green-700" : "hover:bg-green-50 text-green-600"
              }`}
            >
              <div className="flex items-center space-x-2">
                <AlertTriangle size={18} />
                <span>Overdue</span>
              </div>
              {overdueTasks > 0 && (
                <span className="bg-destructive text-destructive-foreground px-2 py-0.5 rounded-full text-xs">
                  {overdueTasks}
                </span>
              )}
            </button>
            <button
              onClick={() => handleCategoryClick("inbox")}
              className={`w-full flex items-center space-x-2 p-2 rounded-md ${
                activeTab === "inbox" ? "bg-green-100 text-green-700" : "hover:bg-green-50 text-green-600"
              }`}
            >
              <Inbox size={18} />
              <span>Inbox</span>
            </button>
          </nav>
        </div>
        
        {/* Settings */}
        <div className="mt-auto pt-4 border-t border-green-100">
          <button
            className="w-full flex items-center space-x-2 p-2 rounded-md hover:bg-green-50 text-green-600"
          >
            <Settings size={18} />
            <span>Settings</span>
          </button>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
