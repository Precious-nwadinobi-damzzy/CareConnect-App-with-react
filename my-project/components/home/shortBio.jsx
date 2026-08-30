import React from "react";
import LearnMore from "../layout/LearnMore";

export default function ShortBio() {
  const button = {
    path: "/LearnMore",
    title: "Learn More",
  };
  return (
    <section>
      <div className="flex items-center lg:justify-center lg:px-26 mx-6 overflow-auto scrollbar-none">
        <img src="/firstImage.png" alt="Gosab" className="h-30 w-30" />
        <img src="/secondImage.png" alt="DrugSquare" className="h-20 w-20" />
        <img src="/thirdLogo.png" alt="medicare" className="h-25 w-25" />
        <img src="/fourthLogo.png" alt="StorkHome" className="h-25 w-25" />
        <img src="/fifthLogo.png" alt="Otema" className="h-25 w-25" />
        <img src="/sixthLogo.png" alt="Medical Clinic" className="h-25 w-25" />
        <img src="seventhLogo.png" alt="Alvisdra" className="h-25 w-25" />
        <img
          src="
          /eightLogo.png"
          alt="FMC"
          className="h-20 w-25"
        />
      </div>

      <div className="grid md:grid-cols-2 text-center md:text-left">
        <div className="py-4 lg:py-10 px-7 md:px-12 md:text-[15px] lg:text-xl space-y-6 mt-4">
          <h1 className="font-bold  text-3xl">ABOUT US</h1>
          <p>
            CareKonect simplifies health management with personalized advice,
            tailored recommendations, and 24/7 support for booking appointments
            and answering health questions. Enjoy a seamless, proactive, and
            secure healthcare experience with CareKonect.
          </p>

          <button
            key={button.path}
            to={button.title}
            className="bg-green-800 p-4 rounded-md text-white font-bold w-40"
          >
            {button.title}
          </button>
        </div>

        <div>
          <img src="/nurseImage.jpg" alt="nurseimage" />
        </div>
      </div>

      <LearnMore />
    </section>
  );
}
