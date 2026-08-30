import React from "react";
import { BiMessage } from "react-icons/bi";

export default function Review() {
  const review = [
    {
      color: "bg-white",
      img: "/man.jpg",
      name: "John Doe",
      position: "HR Manager",
      p: "CareKonect made booking my doctor's appointment so easy and stress free. I found the perfect specialist in minutes",
      div: <BiMessage />,
    },

    {
      color: "bg-white",
      img: "/suit.jpg",
      name: "Dr. John M.",
      position: "General Practitioner",
      p: "Using CareKonect has streamlined my appointment scheduling process, allowing me to focus more on patient care",
      div: <BiMessage />,
    },

    {
      color: "bg-white",
      img: "/white.jpg",
      name: "Michael B.",
      position: "HR Manager",
      p: "Thanks to CareKonect, I no longer have to wait on hold to schedule my visits. It's a game changer for managing my healthcare",
      div: <BiMessage />,
    },
  ];
  return (
    <section className="bg-gray-200 pt-10 pb-6 lg:pb-3 flex flex-col items-center justify-center min-h-90 space-y-2 md:mx-16 -mt-8">
      <h1 className="font-bold text-center md:text-4xl text-3xl">WHAT OUR USERS SAY</h1>
      <div className="grid lg:grid-cols-3 grid-cols-1 md:gap-14 gap-20 items-center justify-center py-4 px-8">
        {review.map((r) => (
          <div className="relative">
          <div className="bg-white p-5 space-y-3 rounded-md">
            <p className="text-[16px] tracking-wider">{r.p}</p>

            <div className="flex gap-6">
              <img src={r.img} alt="" className="w-10 h-10" />
              <div>
                <p className="text-green-500">{r.name}</p>
                <p>{r.position}</p>
              </div>
            </div>

            {/* The self closing div  that i used to style to look like the message icon*/}
            <div className="border-t-70 border-t-white  absolute xl:top-50 lg:top-50 md:top-top-53 left-8 border-x-34 border-x-transparent"  />
          </div>
          </div>
        ))}
      </div>
    </section>
  );
}
