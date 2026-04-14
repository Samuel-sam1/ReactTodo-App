import { useTasks } from "./TaskProvider";
import TaskItem from "./TaskItem";
import { useView } from "./ViewProvider";

const TaskList = () => {
  const { tasks } = useTasks();
  const { view } = useView();
  
  // Separate completed and incomplete tasks
  const incompleteTasks = tasks.filter(task => !task.completed);
  const completedTasks = tasks.filter(task => task.completed);

  if (tasks.length === 0) {
    return (
      <div className="text-center p-8 bg-card rounded-lg shadow">
        <h3 className="text-xl font-medium mb-2">No tasks yet</h3>
        <p className="text-muted-foreground">Add a task to get started!</p>
      </div>
    );
  }

  return (
    <div>
      <div className={view === "list" ? "" : "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"}>
        {incompleteTasks.map(task => (
          <TaskItem key={task.id} task={task} />
        ))}
      </div>
      
      {completedTasks.length > 0 && (
        <div className="mt-8">
          <h3 className="text-lg font-medium mb-4 border-b pb-2">Completed Tasks</h3>
          <div className={view === "list" ? "" : "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"}>
            {completedTasks.map(task => (
              <TaskItem key={task.id} task={task} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default TaskList;
