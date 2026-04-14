// import { useAuth } from "../components/AuthProvider";
// import Login from "../components/Login";
// import Navbar from "../components/Navbar";
// import Sidebar from "../components/Sidebar";
// import TaskInput from "../components/TaskInput";
// import TaskList from "../components/TaskList";
// import WeatherWidget from "../components/WeatherWidget";

// const Index = () => {
//   const { user } = useAuth();

//   if (!user) {
//     return <Login />;
//   }

//   return (
//     <div className="min-h-screen bg-background">
//       <Navbar />
//       <div className="flex">
//         <Sidebar />
//         <main className="flex-1 p-6">
//           <div className="max-w-4xl mx-auto">
//             <div className="mb-6">
//               <h1 className="text-2xl font-bold mb-1">
//                 Welcome back, {user.name}!
//               </h1>
//               <p className="text-muted-foreground">
//                 Here's your task overview for today
//               </p>
//             </div>

//             <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
//               <div className="md:col-span-2">
//                 <TaskInput />
//               </div>
//               <div>
//                 <WeatherWidget />
//               </div>
//             </div>

//             <TaskList />
//             <div class="flex justify-center pt-10">
//               <a href="https://sam-s-portfolio-roan.vercel.app/" target="_blank" class="text-center font-bold text-2xl underline">
//                 DEVSAM
//               </a>
              
//             </div>
            
//           </div>
//         </main>
//       </div>
//     </div>
//   );
// };
// export default Index;
import { useAuth } from "../components/AuthProvider";
import { useView } from "../components/ViewProvider";
import Login from "../components/Login";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import TaskInput from "../components/TaskInput";
import TaskList from "../components/TaskList";
import WeatherWidget from "../components/WeatherWidget";
import EmailCollector from "../components/EmailCollector";

const Index = () => {
  const { user } = useAuth();
  const { showStats } = useView();

  if (!user) {
    return <Login />;
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="flex">
        {showStats && <Sidebar />}
        <main className={`flex-1 p-6 ${showStats ? "" : "w-full"}`}>
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="md:col-span-2">
                <EmailCollector />
                <TaskInput />
              </div>
              <div>
                <WeatherWidget />
              </div>
            </div>
            
            <TaskList />
          </div>
        </main>
      </div>
    </div>
  );
};

export default Index;

