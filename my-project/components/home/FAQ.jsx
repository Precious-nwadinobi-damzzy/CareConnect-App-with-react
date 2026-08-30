import React, { useState } from "react";
import { FiPlus } from "react-icons/fi";
import { RxCross2 } from "react-icons/rx";

export default function FAQ() {
  const faqs = [
    {
      id: 1,
      question: "What is CareKonect?",
      answer:
        "CareKonect is a healthcare service platform designed to connect patients with top-tier healthcare providers, offering services like patient-provider matching, appointment scheduling, and telehealth consultations",
    },
    {
      id: 2,
      question: "Is CareKonect available in my area?",
      answer:
        "CareKonect is continously expanding its network. To check if our services are available in your area, please enter your location where required",
    },
    {
      id: 3,
      question: "Will I recieve reminders for my appointments?",
      answer:
        "Telehealth allows you to have virtual consultations with healthcare providers using video conferencing",
    },

    {
      id: 4,
      question: "What is telehealth, and how does it work with CareKonect?",
      answer:
        "Telehealth allows you to have virtual consultations with healthcare providers using video conferencing",
    },
    {
      id: 5,
      question: "Will my medical information be shared with anyone?",
      answer:
        "Your medical information is confidential and will only be shared with your healthcare provider. We do not share your information with third parties without your explicit consent.",
    },

    {
      id: 6,
      question: "How do I pay for services on CareKonect?",
      answer:
        "Payments can be made through our secure online payment system using a credit card or other available payment methods.",
    },
  ];

  const [openId, setOpenId] = useState();

  const handleToggle = (id) => {
    openId === id ? setOpenId() : setOpenId(id);
  };

  return (
    <section className=" grid grid-cols-1 lg:grid-cols-2 gap-6 py-6 justify-center items-center">
      <section className="flex flex-col justify-center text-center space-y-4 pb-4 px-6 lg:px-25 lg:text-left">
        <p className="text-green-700">Got Questions?</p>

        <h1 className="font-bold text-3xl md:text-5xl md:leading-18">
          Frequently Asked Questions
        </h1>

        <p className="text-green-700">
          Still have questions that aren't covered? visit our help desk today
          and get the answers you need.
        </p>

        <button className="bg-green-600 px-8 py-4 text-white rounded-md w-[80%] md:w-[40%] lg:w-full m-auto">
          Contact our Help Desk
        </button>
      </section>

      <section className="space-y-10 lg:space-y-20 px-6">
        {faqs.map((f) => (
          <section key={f.id} className="border-b border-b-black pb-2 ">
            <div className="flex justify-between px-4 py-2 text-xl">
              <p className="text-[18px] font-semibold -ml-4">{f.question}</p>
              <div
                onClick={() => handleToggle(f.id)}
                className="-mr-4 text-2xl font-extralight"
              >
                {openId === f.id ? <RxCross2 /> : <FiPlus />}
              </div>
            </div>

            {openId === f.id && (
              <div className="py-2 px-4 text-[16px] leading-8 -ml-4 -mb-4">
                {f.answer}
              </div>
            )}
          </section>
        ))}
      </section>
    </section>
  );
}
