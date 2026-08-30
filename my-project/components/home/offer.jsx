import { icons } from "lucide-react";
import React, { Children } from "react";
import { FaHandHoldingHeart, FaRegCalendarCheck } from "react-icons/fa";
import { MdOutlinePersonalInjury } from "react-icons/md";

export default function Offer() {
  const divs = [
    {
      h1: "ALL YOUR HEALTHCARE NEEDS",
      p: "Search for and book a doctor's appointment, either in-clinic, or a teleconsultation",
      color: "bg-white",
      icon: <FaHandHoldingHeart />,
    },

    {
      h1: "VERIFIED PATIENTS REVIEWS",
      p: "Doctor ratings are from patients who booked and visited the doctor through CareKonect",
      color: "bg-white",
      icon: <MdOutlinePersonalInjury />,
    },

    {
      h1: "YOUR BOOKING IS CONFIRMED",
      p: "Your booking is automatically confirmed, as the doctor specifies his working hours and is notified of the booking",
      color: "bg-white",
      icon: <FaRegCalendarCheck />,
    },
  ];

  return (
    <section className="bg-linear-to-b from-[#5DD9A0] via-[#42a96e] to-[#206e30] space-y-4 p-4 justify-center items-center">
      <h1 className="font-bold text-2xl text-center">WHAT WE OFFER</h1>
      <section className="md:grid md:grid-cols-3 md:gap-4 gap-8 flex flex-col">
        {divs.map((divs) => (
          <div className={`${divs.color} p-4 rounded-md space-y-4`}>
            <div className="rounded-full bg-green-500 text-green-700 w-10 h-10 text-[20px] flex justify-center items-center">
              {divs.icon}
            </div>
            <h1 className="font-bold text-[18px]">{divs.h1}</h1>
            <p className="text-[18px]">{divs.p}</p>
          </div>
        ))}
      </section>
    </section>
  );
}
