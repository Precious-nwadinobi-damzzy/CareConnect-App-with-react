import React from "react";

export default function Hero({ img, children, opacity }) {
  return (
    <div className="min-h-screen relative flex justify-center items-center">
      <img
        src={img}
        alt="hero image"
        className="w-full h-full object-cover absolute"
      />
      <div className={`${opacity} absolute inset-0`} />
      <div className="z-30 relative flex flex-col gap-8 text-white justify-center items-center pb-4">
        {children}
      </div>
    </div>
  );
}
