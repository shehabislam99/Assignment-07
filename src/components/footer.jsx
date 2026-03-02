  export default function Footer() {
  return (

<footer class="w-full bg-[#000000] text-white mt-20 pt-16 pb-8">
  <div class="mx-auto px-4 md:px-15">
    <div class="flex flex-col md:flex-row justify-between gap-10  border-b border-[#A1A1AA] pb-16">
      <div class="flex-1 max-w-sm">
        <h2 class="text-[24px] font-bold">CS — Ticket System</h2>
        <p class="text-[16px] text-[#A1A1AA] mt-2 leading-relaxed">
          Lorem Ipsum is simply dummy text of the <br />
           printing and typesetting industry. Lorem <br />
            Ipsum has been the industry's standard <br />
             dummy text ever since the 1500s, when an <br />
              unknown printer took a galley of type and <br />
               scrambled it to make a type specimen book.
        </p>
      </div>

      <div class="flex-1 flex flex-wrap justify-between gap-10 md:gap-6">
        <div>
          <h3 class="text-[24px] font-semibold">Company</h3>
          <ul class="mt-2 space-y-2 text-[16px] text-[#A1A1AA]">
            <li>About Us</li>
            <li>Our Mission</li>
            <li>Contact Sales</li>
          </ul>
        </div>
        
        <div>
          <h3 class="text-[24px] font-semibold">Services</h3>
          <ul class="mt-2 space-y-2 text-[16px] text-[#A1A1AA]">
            <li>Products & Services</li>
            <li>Customer Stories</li>
            <li>Download Apps</li>
          </ul>
        </div>
        
        <div>
          <h3 class="text-[24px] font-semibold">Information</h3>
          <ul class="mt-2 space-y-2 text-[16px] text-gray-400">
            <li>Privacy Policy</li>
            <li>Terms & Conditions</li>
            <li>Join Us</li>
          </ul>
        </div>
        
        <div>
          <h3 class="text-[24px] font-semibold">Social Links</h3>
          <ul class="mt-2 space-y-2 text-[16px] text-[#A1A1AA]">
            <li><span className="w-[11.5px] h-[11.75px] bg-[#FFFFFF] rounded-full text-[#000000] mr-1"><i class="fa-brands fa-x-twitter"></i></span>@CS-Ticket System</li>
            <li><span className="w-[11.5px] h-[11.75px] bg-[#FFFFFF] rounded-full text-[#000000] mr-1"><i class="fa-brands fa-linkedin-in"></i></span>@CS-Ticket System</li>
            <li><span className="w-[11.5px] h-[11.75px] bg-[#FFFFFF] rounded-full text-[#000000] mr-1"><i class="fa-brands fa-facebook-f"></i></span>@CS-Ticket System</li>
            <li><span className="w-[11.5px] h-[11.75px] bg-[#FFFFFF] rounded-full text-[#000000] mr-1"><i class="fa-solid fa-envelope"></i></span>support@cst.com</li>
          </ul>
        </div>
      </div>
    </div>
    
    <div class="text-center mt-8 text-[#FAFAFA]] text-[16px]">
      © 2025 CS-Ticket System. All rights reserved.
    </div>
  </div>
</footer>

    
    
    );
}
    