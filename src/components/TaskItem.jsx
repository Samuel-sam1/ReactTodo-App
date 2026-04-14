// import { Trash2, CheckCircle, Circle, Star, Edit } from "lucide-react";
// import { useTasks } from "./TaskProvider";
// import { useState } from "react";

// const TaskItem = ({ task }) => {
//   const { toggleTaskCompletion, deleteTask, updateTask, PRIORITIES } = useTasks();
//   const [isEditing, setIsEditing] = useState(false);
//   const [editedTitle, setEditedTitle] = useState(task.title);
//   const [editedDescription, setEditedDescription] = useState(task.description);
//   const [editedPriority, setEditedPriority] = useState(task.priority);

//   const handleEdit = () => {
//     if (isEditing) {
//       updateTask(task.id, {
//         title: editedTitle,
//         description: editedDescription,
//         priority: editedPriority
//       });
//       setIsEditing(false);
//     } else {
//       setIsEditing(true);
//     }
//   };

//   const handleCancel = () => {
//     setEditedTitle(task.title);
//     setEditedDescription(task.description);
//     setEditedPriority(task.priority);
//     setIsEditing(false);
//   };

//   const priorityColors = {
//     [PRIORITIES.HIGH]: "border-l-4 border-destructive",
//     [PRIORITIES.MEDIUM]: "border-l-4 border-yellow-500",
//     [PRIORITIES.LOW]: "border-l-4 border-success"
//   };

//   return (
//     <div className={`bg-card rounded-lg shadow mb-3 overflow-hidden ${priorityColors[task.priority]}`}>
//       <div className="p-4">
//         {isEditing ? (
//           <div className="space-y-3">
//             <input
//               type="text"
//               value={editedTitle}
//               onChange={(e) => setEditedTitle(e.target.value)}
//               className="w-full px-4 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary bg-background"
//             />
            
//             <textarea
//               value={editedDescription}
//               onChange={(e) => setEditedDescription(e.target.value)}
//               className="w-full px-4 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary bg-background"
//               rows="2"
//             ></textarea>
            
//             <div>
//               <label className="block text-sm font-medium mb-1">Priority:</label>
//               <div className="flex space-x-2">
//                 {Object.values(PRIORITIES).map((p) => (
//                   <button
//                     key={p}
//                     type="button"
//                     onClick={() => setEditedPriority(p)}
//                     className={`px-3 py-1 rounded-md capitalize ${
//                       editedPriority === p
//                         ? p === PRIORITIES.HIGH
//                           ? "bg-destructive text-destructive-foreground"
//                           : p === PRIORITIES.MEDIUM
//                           ? "bg-yellow-500 text-white"
//                           : "bg-success text-success-foreground"
//                         : "bg-secondary text-secondary-foreground"
//                     }`}
//                   >
//                     {p}
//                   </button>
//                 ))}
//               </div>
//             </div>
            
//             <div className="flex justify-end space-x-2">
//               <button
//                 onClick={handleCancel}
//                 className="px-3 py-1 border border-border rounded-md hover:bg-secondary transition-colors"
//               >
//                 Cancel
//               </button>
//               <button
//                 onClick={handleEdit}
//                 className="px-3 py-1 bg-primary text-primary-foreground rounded-md hover:bg-opacity-90 transition-colors"
//               >
//                 Save
//               </button>
//             </div>
//           </div>
//         ) : (
//           <div>
//             <div className="flex items-start justify-between">
//               <div className="flex items-start space-x-3">
//                 <button
//                   onClick={() => toggleTaskCompletion(task.id)}
//                   className="mt-1 text-primary hover:text-opacity-80 transition-colors focus:outline-none"
//                 >
//                   {task.completed ? (
//                     <CheckCircle className="text-success" size={20} />
//                   ) : (
//                     <Circle size={20} />
//                   )}
//                 </button>
                
//                 <div className="flex-1">
//                   <h3 className={`text-lg font-medium ${task.completed ? "line-through text-muted-foreground" : ""}`}>
//                     {task.title}
//                   </h3>
//                   {task.description && (
//                     <p className={`mt-1 text-sm ${task.completed ? "line-through text-muted-foreground" : ""}`}>
//                       {task.description}
//                     </p>
//                   )}
//                   <div className="mt-2 flex items-center">
//                     <span className="inline-flex items-center px-2 py-1 text-xs font-medium rounded-full capitalize bg-secondary text-secondary-foreground">
//                       {task.priority}
//                     </span>
//                   </div>
//                 </div>
//               </div>
              
//               <div className="flex space-x-1">
//                 <button
//                   onClick={handleEdit}
//                   className="p-1 text-primary hover:text-opacity-80 transition-colors focus:outline-none"
//                 >
//                   <Edit size={18} />
//                 </button>
//                 <button
//                   onClick={() => deleteTask(task.id)}
//                   className="p-1 text-destructive hover:text-opacity-80 transition-colors focus:outline-none"
//                 >
//                   <Trash2 size={18} />
//                 </button>
//               </div>
//             </div>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default TaskItem;
import { Trash2, CheckCircle, Circle, Edit, Calendar } from "lucide-react";
import { useTasks } from "./TaskProvider";
import { useState } from "react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { Calendar as CalendarComponent } from "@/components/ui/calendar";
import { format } from "date-fns";
import { cn } from "@/lib/utils";

const TaskItem = ({ task }) => {
  const { toggleTaskCompletion, deleteTask, updateTask, PRIORITIES, getDueStatusClass } = useTasks();
  const [isEditing, setIsEditing] = useState(false);
  const [editedTitle, setEditedTitle] = useState(task.title);
  const [editedDescription, setEditedDescription] = useState(task.description);
  const [editedPriority, setEditedPriority] = useState(task.priority);
  const [editedDueDate, setEditedDueDate] = useState(task.dueDate ? new Date(task.dueDate) : null);

  const handleEdit = () => {
    if (isEditing) {
      updateTask(task.id, {
        title: editedTitle,
        description: editedDescription,
        priority: editedPriority,
        dueDate: editedDueDate ? editedDueDate.toISOString() : null
      });
      setIsEditing(false);
    } else {
      setIsEditing(true);
    }
  };

  const handleCancel = () => {
    setEditedTitle(task.title);
    setEditedDescription(task.description);
    setEditedPriority(task.priority);
    setEditedDueDate(task.dueDate ? new Date(task.dueDate) : null);
    setIsEditing(false);
  };

  const priorityColors = {
    [PRIORITIES.HIGH]: "border-l-4 border-destructive",
    [PRIORITIES.MEDIUM]: "border-l-4 border-yellow-500",
    [PRIORITIES.LOW]: "border-l-4 border-success"
  };

  const formattedDueDate = task.dueDate ? format(new Date(task.dueDate), "PPP") : null;
  const dueDateStatusClass = getDueStatusClass(task.dueDate);

  return (
    <div className={`bg-card rounded-lg shadow mb-3 overflow-hidden ${priorityColors[task.priority]}`}>
      <div className="p-4">
        {isEditing ? (
          <div className="space-y-3">
            <input
              type="text"
              value={editedTitle}
              onChange={(e) => setEditedTitle(e.target.value)}
              className="w-full px-4 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary bg-background"
            />
            
            <textarea
              value={editedDescription}
              onChange={(e) => setEditedDescription(e.target.value)}
              className="w-full px-4 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary bg-background"
              rows="2"
            ></textarea>
            
            <div className="flex flex-col md:flex-row space-y-4 md:space-y-0 md:space-x-4">
              <div className="w-full md:w-1/2">
                <label className="block text-sm font-medium mb-1">Priority:</label>
                <div className="flex space-x-2">
                  {Object.values(PRIORITIES).map((p) => (
                    <button
                      key={p}
                      type="button"
                      onClick={() => setEditedPriority(p)}
                      className={`px-3 py-1 rounded-md capitalize ${
                        editedPriority === p
                          ? p === PRIORITIES.HIGH
                            ? "bg-destructive text-destructive-foreground"
                            : p === PRIORITIES.MEDIUM
                            ? "bg-yellow-500 text-white"
                            : "bg-success text-success-foreground"
                          : "bg-secondary text-secondary-foreground"
                      }`}
                    >
                      {p}
                    </button>
                  ))}
                </div>
              </div>
              
              <div className="w-full md:w-1/2">
                <label className="block text-sm font-medium mb-1">Due Date:</label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      className={cn(
                        "w-full justify-start text-left font-normal",
                        !editedDueDate && "text-muted-foreground"
                      )}
                    >
                      <Calendar className="mr-2 h-4 w-4" />
                      {editedDueDate ? format(editedDueDate, "PPP") : <span>No due date</span>}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <div className="p-2">
                      <Button
                        variant="ghost"
                        className="mb-2 text-xs"
                        onClick={() => setEditedDueDate(null)}
                      >
                        Clear date
                      </Button>
                      <CalendarComponent
                        mode="single"
                        selected={editedDueDate}
                        onSelect={setEditedDueDate}
                        initialFocus
                        className={cn("p-3 pointer-events-auto")}
                      />
                    </div>
                  </PopoverContent>
                </Popover>
              </div>
            </div>
            
            <div className="flex justify-end space-x-2">
              <button
                onClick={handleCancel}
                className="px-3 py-1 border border-border rounded-md hover:bg-secondary transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleEdit}
                className="px-3 py-1 bg-primary text-primary-foreground rounded-md hover:bg-opacity-90 transition-colors"
              >
                Save
              </button>
            </div>
          </div>
        ) : (
          <div>
            <div className="flex items-start justify-between">
              <div className="flex items-start space-x-3">
                <button
                  onClick={() => toggleTaskCompletion(task.id)}
                  className="mt-1 text-primary hover:text-opacity-80 transition-colors focus:outline-none"
                >
                  {task.completed ? (
                    <CheckCircle className="text-success" size={20} />
                  ) : (
                    <Circle size={20} />
                  )}
                </button>
                
                <div className="flex-1">
                  <h3 className={`text-lg font-medium ${task.completed ? "line-through text-muted-foreground" : ""}`}>
                    {task.title}
                  </h3>
                  {task.description && (
                    <p className={`mt-1 text-sm ${task.completed ? "line-through text-muted-foreground" : ""}`}>
                      {task.description}
                    </p>
                  )}
                  <div className="mt-2 flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center px-2 py-1 text-xs font-medium rounded-full capitalize bg-secondary text-secondary-foreground">
                      {task.priority}
                    </span>
                    
                    {formattedDueDate && (
                      <span className={`inline-flex items-center px-2 py-1 text-xs font-medium rounded-full capitalize bg-secondary ${dueDateStatusClass}`}>
                        <Calendar className="mr-1 h-3 w-3" />
                        {formattedDueDate}
                      </span>
                    )}
                  </div>
                </div>
              </div>
              
              <div className="flex space-x-1">
                <button
                  onClick={handleEdit}
                  className="p-1 text-primary hover:text-opacity-80 transition-colors focus:outline-none"
                >
                  <Edit size={18} />
                </button>
                <button
                  onClick={() => deleteTask(task.id)}
                  className="p-1 text-destructive hover:text-opacity-80 transition-colors focus:outline-none"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default TaskItem;
