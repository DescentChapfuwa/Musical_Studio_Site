import { steps } from "../constants";
import { ArrowRight, ArrowDown } from "lucide-react";

const Process = () => {
  return (
    <section className="w-full bg-white py-14 md:py-10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-5">
        {/* Title */}
        <h1 className="font-modern-negra text-3xl lg:text-5xl text-center p-1 mb-6 text-black">
          Process
        </h1>

        {/* Process */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <div
                key={index}
                className="flex flex-col lg:flex-row items-center"
              >
                {/* Badge */}
                <div className="relative w-[160px] md:w-[180px] hover:shadow-2xl transition-shadow duration-300 hover:border-amber-300 hover:border rounded-2xl ">
                  {/* sketch border */}
                  <div className="absolute inset-0 rotate-[-3deg] border-2 border-black rounded-xl"  hover:border-green-300 hover:border rounded-2xl/>

                  <div className="relative bg-white border-2 border-black rounded-xl px-4 py-4 md:px-5 md:py-5">
                    <div className="flex flex-col items-center gap-2">
                      <Icon
                        size={26}
                        strokeWidth={2.5}
                        className="text-black"
                      />

                      <h3 className="text-black font-black text-xs md:text-sm tracking-wide text-center">
                        {step.title}
                      </h3>
                    </div>
                  </div>
                </div>

                {/* Arrows */}
                {index !== steps.length - 1 && (
                  <>
                    {/* desktop + tablet */}
                    <ArrowRight
                      size={28}
                      strokeWidth={3}
                      className="hidden md:block text-black mx-4"
                    />

                    {/* mobile */}
                    <ArrowDown
                      size={26}
                      strokeWidth={3}
                      className="md:hidden text-black mt-5"
                    />
                  </>
                )}
              </div>
            );
          })}
        </div>

        {/* Bottom Text */}
        <p className="text-center text-black mt-14 text-base md:text-lg italic">
          No handoffs everything from start 2 finish
        </p>
      </div>
    </section>
  );
};

export default Process;
