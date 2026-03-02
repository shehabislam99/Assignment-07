import vector1 from "../assets/vector1.png";
import vector2 from "../assets/vector2.png";
export default function Banner({ inProgress, resolved }) {

  return (
    <div className="flex justify-between gap-6 items-center text-white px-15 mt-20 flex-col md:flex-row">
      <div className="relative w-full h-[250px] rounded-lg overflow-hidden shadow-md">
        <div className="absolute inset-0 bg-gradient-to-br from-[#632EE3] to-[#9F62F2]">
          <img src={vector1} alt="" className="absolute bottom-0 left-0" />
          <img src={vector2} alt="" className=" bg-cover w-full" />
          <img src={vector1} alt="" className="absolute bottom-0 right-0 scale-x-[-1]" />
        </div>
        <div className="relative flex flex-col justify-center items-center h-full text-white">
          <div className="text-[24px]">In Progress</div>
          <div className="text-[60px] font-semibold mt-2">{inProgress}</div>
        </div>
      </div>

      <div className="relative w-full h-[250px] rounded-lg overflow-hidden shadow-md">
        <div className="absolute inset-0 bg-gradient-to-r from-[#54CF67] to-[#00827A]">
           <img src={vector1} alt="" className="absolute bottom-0 left-0" />
          <img src={vector2} alt="" className=" bg-cover w-full" />
          <img src={vector1} alt="" className="absolute bottom-0 right-0 scale-x-[-1]" />
        </div>
        <div className="relative flex flex-col justify-center items-center h-full text-white">
          <div className="text-[24px]">Resolved</div>
          <div className="text-[60px] mt-2 font-semibold">{resolved}</div>
        </div>
      </div>
    </div>
  );
}

    