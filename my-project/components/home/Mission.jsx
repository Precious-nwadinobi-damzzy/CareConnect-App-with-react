import React from "react";

export default function Mission() {
  return (
    <section className="flex flex-col md:flex-row-reverse gap-10 px-4 md:px-8 py-16 min-h-screen md:pl-20">
      <div className="p-4 flex flex-1 flex-col justify-center gap-4">
        <h1 className="font-bold text-4xl text-center">OUR MISSION</h1>
        <h2 className="text-green-700 text-3xl font-bold text-center md:text-left">
          CareKonect: Connecting you to a better health
        </h2>
        <p className="leading-7 text-[1rem] md:text-[1.3rem] text-center md:text-left">
          At CareKonect, our mission is to simplify and enhance healthcare
          access for everyone. We strive to connect patients with healthcare
          providers through a seamless, user-friendly platform, ensuring timely
          and efficient appointment scheduling, prescription management, and
          secure access to health records. Our commitment is to empower
          individuals to take control of their health with ease and confidence,
          fostering a healthier and more connected community.
        </p>
      </div>

      <div className="flex flex-1 flex-col md:flex-row md:gap-4">
        <div className="w-full space-y-5">
          <img
            src="/SecondGreen.jpg"
            alt=""
            className="h-90 object-cover w-full"
          />
          <img
            src="/Walking.jpg"
            alt="Doctor Clothe"
            className="h-90 object-cover w-full"
          />
        </div>

        <div className="w-full space-y-5 mt-8">
          <img
            src="/DoctorClothe.jpg"
            alt="someone is walking"
            className="h-90 object-cover w-full"
          />
          <img
            src="/FirstGreen.jpg"
            alt=""
            className="h-90 object-cover w-full"
          />
        </div>
      </div>
    </section>
  );
}
