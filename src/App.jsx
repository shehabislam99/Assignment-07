import { useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Logo from "./components/Logo.jsx";
import Footer from "./components/footer.jsx"
import Banner from "./components/Banner.jsx";
import Taskform from "./components/Task.jsx";
import { initialTickets} from "./data/tickets.js";
import CustomerCard from "./components/CustomerTicket.jsx";

export default function App() {
  const [tickets] = useState(initialTickets);
  const [removeTasks, setRemoveTasks] = useState([]);
  const [taskLists, setTaskList] = useState([]);
  const [resolvedCount, setResolveCount] = useState(0);

  const CardClick = (ticket) => {
    setTaskList((prev) => [ticket, ...prev]);
    toast.success(`In Progress!`);
  };

  const CompletedTask = (ticketId) => {
    const task = taskLists.find((tick) =>tick.id === ticketId);
    setTaskList((prev) => prev.filter((t) => t.id !== ticketId));
    setRemoveTasks((prev) => [task, ...prev]);
    setResolveCount((c) => c + 1);
    toast.success(`Completed!`);
  };

  const RemoveTask = (ticketId) => {
   setRemoveTasks((prev) => prev.filter((tick) => tick.id !== ticketId));
  };


  return (
    <div className="min-h-screen bg-[#f5f5f5] text-[#130B2D] flex flex-col">
      <ToastContainer position="top-right" autoClose={2000}></ToastContainer> 
      <Logo ></Logo> 
      <Banner inProgress={taskLists.length} resolved={resolvedCount}></Banner> 

      <div className="flex-1 px-6 md:px-15 mt-6">
        <div className="md:flex gap-6">
          <div className="mt-20">
            <h2 className="text-[24px] text-[#34485A] font-semibold mb-4">Customer Tickets</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {tickets.map((ticket) => (
                <CustomerCard key={ticket.id} ticket={ticket} onClick={CardClick}></CustomerCard> 
              ))}
            </div>
          </div>

          <Taskform
            taskList={taskLists}
            removeTasks={removeTasks}
            onComplete={CompletedTask}
            onRemove={RemoveTask}
          ></Taskform>
        </div>
      </div>
      <Footer></Footer>
    </div>
  );
}
