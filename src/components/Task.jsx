export default function Taskform({ onComplete, onRemove, taskList, removeTasks }) {
  return (
    <div className="mt-20 md:w-1/3">
      <h3 className="text-[24px] text-[#34485A] font-semibold mb-4">Task Status</h3>


      <div className="bg-white rounded-lg p-4 shadow-sm">
        <div className="space-y-3">
          {taskList.length === 0 && (
            <div>
              <h4 className="text-[18px] text-center text-[#34485A] font-medium">
                No task in progress
              </h4>
              <p className="text-[16px] text-center text-gray-500">
                Click on a ticket to start working
              </p>
            </div>
          )}
          {taskList.map((task) => (
            <div
              key={task.id}
              className="border border-gray-200 rounded-sm p-3 flex flex-col gap-2"
            >
              <div className="font-medium text-[16px] text-[#001931]">{task.title}</div>
              <div className=" mt-2">
                <button
                  onClick={() => onComplete(task.id)}
                  className="w-full bg-[#02a53b]  text-white text-[16px] font-semibold
                   py-2 rounded-md"
                >
                  Complete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="text-[24px] text-[#34485A] font-semibold my-3">Resolved Tasks</div>
      <div className="bg-white rounded-lg p-3 shadow-sm">
        <div className="space-y-3">
          {removeTasks.length === 0 && (
            <div className="text-[16px] text-[#627382]">No resolved tasks yet.</div>
          )}
          {removeTasks.map((task) => (
            <div
              key={task.id}
              className="rounded-sm p-2 flex flex-col gap-2"
            >
              <div className="flex justify-between items-center">
                <div className="font-medium text-[16px] text-[#001931]">{task.title}</div>
              </div>
              <div className="flex justify-between gap-4 mt-2">
               <div className="flex justify-between">
                 <i class="mt-1 text-[#02A53B] fa-solid fa-square-check"></i>
                 <span className="text-[#02A53B] text-[16px] font-semibold">
                  
                  Completed</span>
               </div>
                <button
                  onClick={() => onRemove(task.id)}
                  className=" bg-yellow-300 w-1/3 text-[14px] py-1 rounded-sm"
                >
                  Click Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
