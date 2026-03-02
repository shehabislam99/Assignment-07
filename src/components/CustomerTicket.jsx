import { Calendar } from "lucide-react";
export default function CustomerCard({ ticket, onClick })
 {
  const statusColor = ticket.status === "Open" ? "bg-[#B9F8CF] text-[#0B5E06]" :
                      ticket.status ==="In-Progress" ? "bg-[#F8F3B9] text-[#9C7700]":"bg-[#F8F3B9]";
  const priorityColor =
    ticket.priority === "HIGH PRIORITY"
      ? "text-[#F83044]"
      : ticket.priority === "MEDIUM PRIORITY"
      ? "text-[#FEBB0C]"
      : ticket.priority === "LOW PRIORITY"?
      "text-[#02A53B]":"text-[#02A53B]";
  return (
    <div
      onClick={() => onClick(ticket)}
      className="bg-white rounded-lg p-3 shadow-sm hover:shadow-md cursor-pointer border border-gray-100"
    >
      <div className="flex justify-between items-start">
          <h3 className="text-[18px] text-[#34485A] font-semibold">{ticket.title}</h3>
         <div className="gap-2">
          <span className={`flex items-center gap-1 w-full text-[16px] ${statusColor} px-3 py-1 rounded-full`}>
           <span className={`w-3 h-3 rounded-full
             ${ticket.status === "Open" ? "bg-[#02A53B]"
              : ticket.status === "In-Progress" ? "bg-[#FEBB0C]" 
              : "bg-[#FEBB0C]"}`}></span>
            {ticket.status}
          </span>
        </div>
        </div>
        <p className="py-2 text-[16px] text-[#627382]">{ticket.description} </p>
      
      <div className="mt-3 flex items-center justify-between text-[14px] text-gray-500">
        <div className="flex justify-between gap-3">
          <span> {ticket.id}</span>
        <span className={`${priorityColor} font-medium`}>{ticket.priority}</span>
        </div>
        <div className="flex justify-between gap-3">
          <span>{ticket.customer}</span>
        <div className="flex items-center gap-1">
          <Calendar size={16} />
          <span>{ticket.createdAt}</span>
        </div>
        </div>
      </div>
    </div>
  );
}
