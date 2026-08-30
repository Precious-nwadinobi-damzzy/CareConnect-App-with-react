import React from "react";
import Hero from "@/components/ui/hero";
import Offer from "@/components/home/offer";
import Mission from "@/components/home/Mission";
import Team from "@/components/home/Team";

function About() {
  return (
    <div>
      <Hero img={"/doctorcare.jpg"} opacity={"bg-black/50"}>
        <h1 className="font-extrabold text-5xl">ABOUT US</h1>
      </Hero>
      <Offer />
      <Team/>
      <Mission />
    </div>
  );
}

export default About;
