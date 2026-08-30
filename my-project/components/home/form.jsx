import React from "react";
import { email, z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "@/components/ui/toast";

const schema = z.object({
  name: z
    .string()
    .min(3, "Name must be at least 3 characters")
    .max(8, "Name must not be more than 8 characters"),
  email: z.email("Invalid email"),
  feedback: z.string().min(10, "Message must contain at least 10 characters"),
  phone: z.string().optional(),
});

export default function Form() {
  const {
    register,
    reset,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),
  });
  const submitfn = (data) => {
    console.log(data);
    toast.add({
      title: "Success !!",
      description: `Hello ${data.name}, your message has been sent successfully`,
    });
    reset()
  };
  return (
    <section className="grid md:grid-cols-2 justify-center items-center m-5 gap-10">
      <div className="text-center font-semibold md:text-lg lg:text-xl text-[13px] m-auto flex flex-col justify-center items-center p-10">
        <h1 className="md:text-5xl text-3xl">Get in Touch</h1>
        <p>
          Feel free to contact us and we'll get back to you as soon as we can.
          We're here to help you with any questions or support you need.
        </p>
      </div>

      <div>
        <form
          action=""
          onSubmit={handleSubmit(submitfn)}
          className="space-y-6 px-6 py-8"
        >
          <div>
            <label htmlFor="name" className="font-bold text-2xl">
              Name
            </label>{" "}
            <br />
            <input
              type="text"
              placeholder="Enter your name"
              {...register("name")}
              className="w-full bg-gray-300 py-6 px-2 rounded-md text-gray-500"
            />
            {errors.name && (
              <p className="text-red-600">{errors.name.message}</p>
            )}
          </div>

          <div>
            <label htmlFor="email" className="font-bold text-2xl">
              Email Address
            </label>{" "}
            <br />
            <input
              type="email"
              placeholder="Enter your email"
              {...register("email")}
              className="w-full bg-gray-300 py-6 px-2 rounded-md text-gray-500"
            />
            {errors.email && (
              <p className="text-red-600">{errors.email.message}</p>
            )}
          </div>

          <div>
            <label htmlFor="" className="block font-bold text-2xl">
              Phone Number
            </label>
            <input
              type="text"
              placeholder="+234"
              {...register("phone")}
              className="w-full bg-gray-300 py-6 px-2 rounded-md text-gray-500"
            />
          </div>

          <div>
            <label htmlFor="message" className="font-bold text-2xl">
              Leave a Message
            </label>
            <br />
            <textarea
              name="message"
              id="msg"
              placeholder="message"
              {...register("feedback")}
              className="w-full bg-gray-300 px-2 min-h-40  rounded-md text-gray-500 scrollbar-none"
            ></textarea>
            {errors.feedback && (
              <p className="text-red-600">{errors.feedback.message}</p>
            )}
          </div>

          <button type="submit" className="bg-green-700 px-4 py-6 rounded-md text-white text-xl w-full -mt-5">
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
}
