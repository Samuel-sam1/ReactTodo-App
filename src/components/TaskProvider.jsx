// import { createContext, useContext, useEffect, useState } from "react";

// const TaskContext = createContext();

// const PRIORITIES = {
//   HIGH: "high",
//   MEDIUM: "medium",
//   LOW: "low"
// };

// export function TaskProvider({ children }) {
//   const [tasks, setTasks] = useState(() => {
//     const storedTasks = localStorage.getItem("tasks");
//     return storedTasks ? JSON.parse(storedTasks) : [];
//   });
//   const [filteredTasks, setFilteredTasks] = useState(tasks);
//   const [searchTerm, setSearchTerm] = useState("");
  
//   useEffect(() => {
//     localStorage.setItem("tasks", JSON.stringify(tasks));
//   }, [tasks]);
  
//   useEffect(() => {
//     if (!searchTerm.trim()) {
//       setFilteredTasks(tasks);
//     } else {
//       setFilteredTasks(
//         tasks.filter(task => 
//           task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
//           task.description.toLowerCase().includes(searchTerm.toLowerCase())
//         )
//       );
//     }
//   }, [searchTerm, tasks]);

//   const addTask = (task) => {
//     const newTask = {
//       id: Date.now().toString(),
//       title: task.title,
//       description: task.description || "",
//       priority: task.priority || PRIORITIES.MEDIUM,
//       completed: false,
//       createdAt: new Date().toISOString(),
//     };
//     setTasks(prevTasks => [...prevTasks, newTask]);
//   };

//   const updateTask = (id, updatedTask) => {
//     setTasks(prevTasks =>
//       prevTasks.map(task => (task.id === id ? { ...task, ...updatedTask } : task))
//     );
//   };

//   const deleteTask = (id) => {
//     setTasks(prevTasks => prevTasks.filter(task => task.id !== id));
//   };

//   const toggleTaskCompletion = (id) => {
//     setTasks(prevTasks =>
//       prevTasks.map(task =>
//         task.id === id ? { ...task, completed: !task.completed } : task
//       )
//     );
//   };

//   // Calculate progress for the progress ring
//   const calculateProgress = () => {
//     if (tasks.length === 0) return 0;
//     const completedTasks = tasks.filter(task => task.completed).length;
//     return Math.round((completedTasks / tasks.length) * 100);
//   };

//   return (
//     <TaskContext.Provider
//       value={{
//         tasks: filteredTasks,
//         addTask,
//         updateTask,
//         deleteTask,
//         toggleTaskCompletion,
//         searchTerm,
//         setSearchTerm,
//         PRIORITIES,
//         progress: calculateProgress()
//       }}
//     >
//       {children}
//     </TaskContext.Provider>
//   );
// }

// export const useTasks = () => {
//   const context = useContext(TaskContext);
//   if (context === undefined) {
//     throw new Error("useTasks must be used within a TaskProvider");
//   }
//   return context;
// };
import { createContext, useContext, useEffect, useState } from "react";
import { v4 as uuidv4 } from "uuid";
import { toast } from "@/hooks/use-toast";

const TaskContext = createContext();

// Priorities for tasks
export const PRIORITIES = {
  HIGH: "high",
  MEDIUM: "medium",
  LOW: "low"
};

// Get today's date for "today" category filter
const getTodayDate = () => {
  const today = new Date();
  return today.toDateString();
};

// Check if a task is due today
const isTaskDueToday = (dueDate) => {
  if (!dueDate) return false;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  
  const taskDueDate = new Date(dueDate);
  taskDueDate.setHours(0, 0, 0, 0);
  
  return today.getTime() === taskDueDate.getTime();
};

// Check if a task is overdue
const isTaskOverdue = (dueDate) => {
  if (!dueDate) return false;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  
  const taskDueDate = new Date(dueDate);
  taskDueDate.setHours(0, 0, 0, 0);
  
  return today.getTime() > taskDueDate.getTime();
};

export function TaskProvider({ children }) {
  // Initialize tasks from localStorage or empty array
  const [tasks, setTasks] = useState(() => {
    const storedTasks = localStorage.getItem("tasks");
    return storedTasks ? JSON.parse(storedTasks) : [];
  });
  
  // State for filtered tasks
  const [filteredTasks, setFilteredTasks] = useState([]);
  const [activeFilter, setActiveFilter] = useState("all");
  
  // Calculate task completion progress
  const [progress, setProgress] = useState(0);

  // Update progress when tasks change
  useEffect(() => {
    const calculateProgress = () => {
      if (tasks.length === 0) return 0;
      const completedCount = tasks.filter(task => task.completed).length;
      return Math.round((completedCount / tasks.length) * 100);
    };
    
    setProgress(calculateProgress());
    
    // Also update filtered tasks when all tasks change
    filterTasksByCategory(activeFilter);
    
    // Save to localStorage
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks, activeFilter]);

  // Check for due and overdue tasks
  useEffect(() => {
    const checkDueTasks = () => {
      const dueTasks = tasks.filter(task => !task.completed && isTaskDueToday(task.dueDate));
      const overdueTasks = tasks.filter(task => !task.completed && isTaskOverdue(task.dueDate));
      
      // Show notifications for due tasks
      dueTasks.forEach(task => {
        toast({
          title: "Task Due Today",
          description: `"${task.title}" is due today!`,
          variant: "warning",
        });
        
        // Send email notification (in a real app, this would call a backend service)
        sendEmailNotification(task, "due");
      });
      
      // Show notifications for overdue tasks
      overdueTasks.forEach(task => {
        if (!task.notifiedOverdue) {
          toast({
            title: "Task Overdue",
            description: `"${task.title}" is overdue!`,
            variant: "destructive",
          });
          
          // Send email notification (in a real app, this would call a backend service)
          sendEmailNotification(task, "overdue");
          
          // Mark as notified so we don't keep sending notifications
          updateTask(task.id, { notifiedOverdue: true });
        }
      });
    };
    
    // Check when component mounts and then every hour
    checkDueTasks();
    const interval = setInterval(checkDueTasks, 3600000); // Every hour
    
    return () => clearInterval(interval);
  }, [tasks]);

  // Send email notification (simulated)
  const sendEmailNotification = (task, type) => {
    // In a real application, this would make an API call to a backend service
    // that would then send an email to the user
    console.log(`Email notification sent for task: "${task.title}"`);
    console.log(`Type: ${type}, User email: ${localStorage.getItem("userEmail") || "user@example.com"}`);
    console.log(`Due date: ${task.dueDate ? new Date(task.dueDate).toLocaleDateString() : "None"}`);
    
    // For demonstration purposes, we'll show a toast when an "email" would be sent
    toast({
      title: "Email Notification Sent",
      description: `An email reminder for "${task.title}" would be sent in a real application.`,
    });
  };

  // Add a new task
  const addTask = (taskData) => {
    const newTask = {
      id: uuidv4(),
      title: taskData.title,
      description: taskData.description || "",
      completed: false,
      priority: taskData.priority || PRIORITIES.MEDIUM,
      createdAt: new Date().toISOString(),
      category: taskData.category || "inbox",
      dueDate: taskData.dueDate || null,
      notifiedOverdue: false
    };
    
    setTasks(prevTasks => [...prevTasks, newTask]);
    
    // Show success toast
    toast({
      title: "Task Added",
      description: `"${newTask.title}" has been added to your tasks.`,
    });
  };

  // Toggle task completion
  const toggleTaskCompletion = (taskId) => {
    setTasks(prevTasks => 
      prevTasks.map(task => {
        if (task.id === taskId) {
          const completed = !task.completed;
          
          // Show toast based on status change
          toast({
            title: completed ? "Task Completed" : "Task Reopened",
            description: `"${task.title}" has been ${completed ? "marked as complete" : "reopened"}.`,
            variant: completed ? "success" : "default",
          });
          
          return { ...task, completed };
        }
        return task;
      })
    );
  };

  // Delete a task
  const deleteTask = (taskId) => {
    const taskToDelete = tasks.find(task => task.id === taskId);
    setTasks(prevTasks => prevTasks.filter(task => task.id !== taskId));
    
    // Show toast
    if (taskToDelete) {
      toast({
        title: "Task Deleted",
        description: `"${taskToDelete.title}" has been deleted.`,
        variant: "destructive",
      });
    }
  };

  // Update a task
  const updateTask = (taskId, updatedData) => {
    setTasks(prevTasks => 
      prevTasks.map(task => 
        task.id === taskId ? { ...task, ...updatedData } : task
      )
    );
  };
  
  // Filter tasks by category
  const filterTasksByCategory = (category) => {
    setActiveFilter(category);
    
    if (category === "all") {
      setFilteredTasks(tasks);
      return;
    }
    
    if (category === "today") {
      const todayString = getTodayDate();
      setFilteredTasks(tasks.filter(task => {
        const taskDate = new Date(task.createdAt).toDateString();
        return taskDate === todayString;
      }));
      return;
    }
    
    if (category === "important") {
      setFilteredTasks(tasks.filter(task => task.priority === PRIORITIES.HIGH));
      return;
    }

    if (category === "due-today") {
      setFilteredTasks(tasks.filter(task => isTaskDueToday(task.dueDate) && !task.completed));
      return;
    }

    if (category === "overdue") {
      setFilteredTasks(tasks.filter(task => isTaskOverdue(task.dueDate) && !task.completed));
      return;
    }
    
    // For other categories, filter by category name
    setFilteredTasks(tasks.filter(task => task.category === category));
  };

  return (
    <TaskContext.Provider value={{ 
      tasks: activeFilter === "all" ? tasks : filteredTasks,
      addTask, 
      toggleTaskCompletion, 
      deleteTask, 
      updateTask,
      filterTasksByCategory,
      progress,
      activeFilter,
      PRIORITIES,
      getDueStatusClass: (dueDate) => {
        if (!dueDate) return "";
        if (isTaskOverdue(dueDate)) return "text-destructive";
        if (isTaskDueToday(dueDate)) return "text-yellow-500";
        return "text-green-600";
      }
    }}>
      {children}
    </TaskContext.Provider>
  );
}

export const useTasks = () => {
  const context = useContext(TaskContext);
  if (context === undefined) {
    throw new Error("useTasks must be used within a TaskProvider");
  }
  return context;
};
