export default function logo({ ClickNewTicket }) {
  return (
    <div className="bg-[#ffffff] border-box shadow-sm">
      <div className="px-15">
        <div className="flex flex-col md:flex-row justify-between py-5">
            <div className="font-bold text-[24px] ">CS — Ticket System</div>
           <div className="gap-8 flex flex-col md:flex-row  justify-between "> 
            <ul className="mt-2 gap-8 flex flex-col md:flex-row  justify-between font-medium">
              <a  href="">Home</a>
              <a  href="">FAQ</a>
              <a  href="">Changelog</a>
              <a  href="">Blog</a>
              <a  href="">Download</a>
              <a  href="">Contact</a>
            </ul>
          <button
            onClick={ClickNewTicket}
            className="bg-gradient-to-br from-[#632EE3] to-[#9F62F2] text-white px-4 py-2 rounded-md text-[16px] font-medium shadow-sm "
          ><span className="mr-2">+</span>
           New Ticket
          </button>
          </div>
        </div>
      </div>
    </div>
  );
}
