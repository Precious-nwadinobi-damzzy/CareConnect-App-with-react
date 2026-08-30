// import Aboutus from '@/components/layout/Aboutus'
import React from "react";
import ShortBio from "@/components/home/shortBio";
import Hero from "@/components/ui/hero";
import Offer from "@/components/home/offer";
import Mission from "@/components/home/Mission";
import Review from "@/components/home/Review";
import Services from "@/components/home/Services";

function Home() {
  return (
    <div>
      {/* <Aboutus/> */}
      <Hero img={"/doctorcare.jpg"} opacity={"bg-black/80"}>
        <h1 className="text-[#16A362] font-bold text-3xl sm:text-2xl md:text-6xl leading-tight tracking-wide max-w-4xl text-center">
          Book HealthCare Appointments{" "}
          <span className="text-white">with Ease</span>
        </h1>
        <p className="md:text-2xl sm:text-xl max-w-3xl leading-relaxed text-center">
          Connecting you with the right healthcare professionals quickly and
          conveniently
        </p>
        <button className="py-2 text-lg bg-[#16A362] md:px-8 px-2 font-medium rounded-sm  text-center">
          Book Appointment
        </button>
      </Hero>
      <ShortBio />
      <Offer />
      <Mission />
      <Review />
      <Services/>
    </div>
  );
}

export default Home;
