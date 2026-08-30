import React from "react";

export default function Team() {
  const info = [
    {
      color: "bg-white",
      img: "/fgirl.jpg",
      name: "PRECIOUS NWADINOBI",
      position: "CEO",
      bio: "Precious heads our tech team, ensuring our platform is cutting edge",
    },

    {
      color: "bg-white",
      img: "/fboy.jpg",
      name: "UKAEGBU CHIBUZO",
      position: "CEO",
      bio: "Chibuzo leads the company with the vision to make healthcare accessible",
    },

    {
      color: "bg-white",
      img: "/fgirl.jpg",
      name: "HART REJOICE",
      position: "CEO",
      bio: "Rejoice overseas operations to ensure smooth functioning",
    },

    {
      color: "bg-white",
      img: "/fmanCeo.jpg",
      name: "NWANKWO IFEANYI OGBONNAYA",
      position: "CEO",
      bio: "IFEANYI overseas the documentation of this site",
    },
  ];
  return (
    <section className="px-6 md:px-10 lg:px-6 py-4 flex flex-col justify-center items-center">
      <div className="text-center space-y-2">
        <h1 className="font-bold text-2xl">MEET THE TEAM</h1>
        <p className="text-[18px]">Get to know the dedicated professionals behind carekonect</p>
      </div>

      <section className="gap-8 grid md:grid-cols-4 space-y-8 p-6">
        {info.map((get) => (
          <div className={`${get.color} text-[14px] shadow-2xl shadow-gray-300 rounded-2xl py-6  lg:px-4 md:px-2 px-8 space-y-2 lg:min-h-86 lg:max-h-80 md:min-h-90 md:max-h-115`}>
            <img src={get.img} alt="ppl" className="w-24 h-24" />

            <h2 className="font-semi-bold text-xl tracking-tighter text-black">Name: {get.name}</h2>
            <h2 className="font-semi-bold text-xl tracking-tighter text-black">Position: {get.position}</h2>
            <p className="font-semi-bold text-[18px] tracking-tighter text-gray-600">Bio: {get.bio}</p>
          </div>
        ))}
      </section>
    </section>
  );
}
