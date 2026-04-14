// import { useState } from "react";
// import { useTasks } from "./TaskProvider";
// import { PlusCircle } from "lucide-react";

// const TaskInput = () => {
//   const { addTask, PRIORITIES } = useTasks();
//   const [title, setTitle] = useState("");
//   const [description, setDescription] = useState("");
//   const [priority, setPriority] = useState(PRIORITIES.MEDIUM);
//   const [isExpanded, setIsExpanded] = useState(false);

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     if (!title.trim()) return;
    
//     addTask({
//       title,
//       description,
//       priority
//     });
    
//     // Reset form
//     setTitle("");
//     setDescription("");
//     setPriority(PRIORITIES.MEDIUM);
//     setIsExpanded(false);
//   };

//   return (
//     <div className="bg-card rounded-lg shadow p-4 mb-6">
//       <form onSubmit={handleSubmit}>
//         <div className="flex items-center mb-3">
//           <input
//             type="text"
//             placeholder="Add a task..."
//             value={title}
//             onChange={(e) => setTitle(e.target.value)}
//             onFocus={() => setIsExpanded(true)}
//             className="flex-grow px-4 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary bg-background"
//           />
//           <button
//             type="submit"
//             className="ml-2 p-2 bg-primary text-primary-foreground rounded-md hover:bg-opacity-90 transition-colors"
//             disabled={!title.trim()}
//           >
//             <PlusCircle size={20} />
//           </button>
//         </div>
        
//         {isExpanded && (
//           <div className="space-y-3">
//             <textarea
//               placeholder="Description (optional)"
//               value={description}
//               onChange={(e) => setDescription(e.target.value)}
//               className="w-full px-4 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary bg-background"
//               rows="3"
//             ></textarea>
            
//             <div>
//               <label className="block text-sm font-medium mb-1">Priority:</label>
//               <div className="flex space-x-2">
//                 {Object.values(PRIORITIES).map((p) => (
//                   <button
//                     key={p}
//                     type="button"
//                     onClick={() => setPriority(p)}
//                     className={`px-3 py-1 rounded-md capitalize ${
//                       priority === p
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
//                 type="button"
//                 onClick={() => setIsExpanded(false)}
//                 className="px-4 py-2 border border-border rounded-md hover:bg-secondary transition-colors"
//               >
//                 Cancel
//               </button>
//               <button
//                 type="submit"
//                 className="px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-opacity-90 transition-colors"
//                 disabled={!title.trim()}
//               >
//                 Add Task
//               </button>
//             </div>
//           </div>
//         )}
//       </form>
//     </div>
//   );
// };

// export default TaskInput;
import { useState } from "react";
import { useTasks } from "./TaskProvider";
import { PlusCircle, Calendar as CalendarIcon } from "lucide-react";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { format } from "date-fns";
import { cn } from "@/lib/utils";

const TaskInput = () => {
  const { addTask, PRIORITIES } = useTasks();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState(PRIORITIES.MEDIUM);
  const [dueDate, setDueDate] = useState(null);
  const [isExpanded, setIsExpanded] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    
    addTask({
      title,
      description,
      priority,
      dueDate: dueDate ? dueDate.toISOString() : null
    });
    
    // Reset form
    setTitle("");
    setDescription("");
    setPriority(PRIORITIES.MEDIUM);
    setDueDate(null);
    setIsExpanded(false);
  };

  return (
    <div className="bg-white rounded-lg shadow-md border border-green-100 p-5 mb-6">
      <form onSubmit={handleSubmit}>
        <div className="flex items-center mb-3">
          <input
            type="text"
            placeholder="Add a task..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            onFocus={() => setIsExpanded(true)}
            className="flex-grow px-4 py-3 border border-green-200 rounded-l-md focus:outline-none focus:ring-2 focus:ring-green-500 bg-white"
          />
          <button
            type="submit"
            className="ml-0 p-3 bg-green-600 text-white rounded-r-md hover:bg-green-700 transition-colors"
            disabled={!title.trim()}
          >
            <PlusCircle size={20} />
          </button>
        </div>
        
        {isExpanded && (
          <div className="space-y-4">
            <textarea
              placeholder="Description (optional)"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-4 py-3 border border-green-200 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 bg-white"
              rows="3"
            ></textarea>
            
            <div className="flex flex-col md:flex-row space-y-4 md:space-y-0 md:space-x-4">
              <div className="w-full md:w-1/2">
                <label className="block text-sm font-medium mb-2 text-green-700">Priority:</label>
                <div className="flex space-x-2">
                  {Object.values(PRIORITIES).map((p) => (
                    <button
                      key={p}
                      type="button"
                      onClick={() => setPriority(p)}
                      className={`px-4 py-2 rounded-md capitalize transition-colors ${
                        priority === p
                          ? p === PRIORITIES.HIGH
                            ? "bg-destructive text-destructive-foreground"
                            : p === PRIORITIES.MEDIUM
                            ? "bg-yellow-500 text-white"
                            : "bg-green-600 text-white"
                          : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                      }`}
                    >
                      {p}
                    </button>
                  ))}
                </div>
              </div>
              
              <div className="w-full md:w-1/2">
                <label className="block text-sm font-medium mb-2 text-green-700">Due Date (optional):</label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      className={cn(
                        "w-full justify-start text-left font-normal border-green-200 hover:bg-green-50 hover:text-green-700",
                        !dueDate && "text-muted-foreground"
                      )}
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {dueDate ? format(dueDate, "PPP") : <span>Pick a date</span>}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                      mode="single"
                      selected={dueDate}
                      onSelect={setDueDate}
                      initialFocus
                      className={cn("p-3 pointer-events-auto")}
                    />
                  </PopoverContent>
                </Popover>
              </div>
            </div>
            
            <div className="flex justify-end space-x-2">
              <button
                type="button"
                onClick={() => setIsExpanded(false)}
                className="px-4 py-2 border border-green-200 rounded-md hover:bg-gray-50 transition-colors text-green-700"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors"
                disabled={!title.trim()}
              >
                Add Task
              </button>
            </div>
          </div>
        )}
      </form>
    </div>
  );
};

export default TaskInput;
