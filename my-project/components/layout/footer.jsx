import React from "react";
import { BiLogoAdobe } from "react-icons/bi";

export default function Footer() {
  return (
    <section className="bg-linear-to-b from-[#42a96e] to-[#206e30] text-white pt-18 px-12  text-[10px] md:text-[14px] lg:text-[18px">
      <section
        className="grid grid-cols-3 md:grid-cols-4 gap-4 lg:gap-30 pb-4 pl-2"
      >
        <div className="col-span-3 md:col-span-1 gap-4 items-center md:items-start flex md:flex-col -mt-8 ">
          <img src="/CKLogo.png" alt="" className="md:w-50 w-35 h-12" />
          <p>About Us</p>
          <p>Our Team</p>
          <p>Careers</p>
          <p>Press</p>
        </div>

        
          <div className="flex flex-col gap-4">
            <h3 className="font-semibold">Search By</h3>
            <p>Specialty</p>
            <p>City</p>
            <p>Insurance</p>
            <p>Hospital</p>
            <p>Center</p>
          </div>

           <div className="flex flex-col gap-4">
            <h3 className="font-semibold" >Are you A Doctor?</h3>
            <p>Join CareKonect</p>
          </div>

           <div className="flex flex-col gap-4">
            <h3 className="font-semibold" >Need Help?</h3>
            <p>Medical Library</p>
            <p>Contact Us</p>
            <p>Terms of Use</p>
            <p>Privacy Policy</p>
            <p>Doctor's Privacy Policy</p>
          </div>
       
      </section>

      <div className="border-t border-t-white" />

      <section className="grid grid-cols-1  md:flex gap-4 justify-between py-5">
        <div className="flex items-center">
          <BiLogoAdobe />
          <p>Adobe</p>
            <p className="ml-4">© 2024 Adobe Inc. All rights reserved.</p>
         
        </div>

        <div className="flex md:gap-20 gap-4">
          

          <select name="language" id="lang">
            <option value="english" className="bg-green-700">English</option>
            <option value="igbo" className="bg-green-700">Igbo</option>
            <option value="spanish" className="bg-green-700">Spanish</option>
            <option value="german" className="bg-green-700">German</option>
            <option value="french" className="bg-green-700">French</option>
            <option value="hausa" className="bg-green-700">Hausa</option>
          </select>

          <p>Privay</p>

          <p>Community</p>

          <p>Do not sell or share my personal information</p>
        </div>
      </section>
    </section>
  );
}
