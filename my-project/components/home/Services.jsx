import React from "react";
import { FaDesktop } from "react-icons/fa";
import { LiaFileMedicalSolid } from "react-icons/lia";

export default function Services() {
  const services = [
    {
      icon: <FaDesktop />,
      h2: "TELEMEDICINE",
      p: "CareKonect: Consult doctors, get prescriptions, and access advice from home.",
      darkGreen: "text-green-700",
      green: "bg-green-200",
    },

    {
      icon: <LiaFileMedicalSolid />,
      h2: "APPOINTMENT SCHEDULE",
      p: "CareKonect simplifies healthcare appointments, offering quick booking, real-time slots and instant confirmations.",
      darkGreen: "text-green-700",
      green: "bg-green-200",
    },

    {
      icon: <FaDesktop />,
      h2: "HEALTH RECORDS",
      p: "CareKonect: Securely manage, access, and share your health records.",
      darkGreen: "text-green-700",
      green: "bg-green-200",
    },

    {
      icon: <FaDesktop />,
      h2: "TELEMEDICINE",
      p: "CareKonect: Consult doctors, get prescriptions, and access advice from home.",
      darkGreen: "text-green-700",
      green: "bg-green-200",
    },

    // {
    //   icon: <FaDesktop />,
    //   h2: "TELEMEDICINE",
    //   p: "CareKonect: Consult doctors, get prescriptions, and access advice from home.",
    // },
  ];
  return (
    <section className="bg-white text-center space-y-10 py-6 lg:px-50 md:px-35 px-10 m-auto">
      <h1 className="font-bold text-2xl">WE PROVIDE</h1>
      <div className="grid md:grid-cols-2 gap-10 lg:gap-16 justify-center items-center m-auto">
        {services.map((s) => (
          <div className="bg-white p-10 lg:p-6 md:px-4 shadow-2xl shadow-gray-300 m-auto lg:max-h-40 lg:min-h-50 min-h-50 md:min-h-70 md:max-h-20 w-full">
            <div
              className={`${s.darkGreen} ${s.green} rounded-full flex items-center justify-center w-14 h-14 text-[24px] m-auto -mt-16`}
            >
              {s.icon}
            </div>

            <div className="mt-6 space-y-3">
              <h2 className="font-bold text-xl">{s.h2}</h2>
              <p>{s.p}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
