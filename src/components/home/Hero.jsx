import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { SplitText, ScrollTrigger } from "gsap/all";
import { useRef } from "react";
import { useMediaQuery } from "react-responsive";

gsap.registerPlugin(SplitText, ScrollTrigger);

const Hero = () => {
  const videoRef = useRef();
  const isMobile = useMediaQuery({ maxWidth: 767 });

  useGSAP(() => {
    const heroSplit = new SplitText(".title", { type: "chars,words" });
    const paragraphSplit = new SplitText(".subtitle", { type: "lines" });

    heroSplit.chars.forEach((char) => char.classList.add("text-gradient"));

    gsap.from(heroSplit.chars, {
      yPercent: 100,
      duration: 1.8,
      ease: "expo.out",
      stagger: 0.06,
    });

    gsap.from(paragraphSplit.lines, {
      opacity: 0,
      yPercent: 100,
      duration: 1.8,
      ease: "expo.out",
      stagger: 0.1,
      delay: 1,
    });

    gsap
      .timeline({
        scrollTrigger: {
          trigger: "#hero",
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      })
      .to(".left-mic", { y: -200 }, 0)
      .to(".right-mic", { y: 200 }, 0);
  }, []);

  return (
    <>
      <section id="hero" className="noisy">
        <h1 className="title text-5xl md:text-8xl">Mchudson Entertainment</h1>

        <img
          src="/images/hero-left-mic.png"
          alt="left-mic"
          className="left-mic"
        />
        <img
          src="/images/hero-right-mic.png"
          alt="right-mic"
          className="right-mic"
        />

        <div className="text-center">
          <p className="subtitle text-2xl md:text-3xl my-5 md:my-14">
            For all your professional quality audio and visual production
          </p>
          <h3 className="subtitle my-4 md:my-10">
            From idea to recording to mixing finally to release as well as distribution
          </h3>
          <div className="text-center flex flex-row justify-center gap-4">
            <button className="rounded-full border-2 border-white hover:bg-white hover:text-black p-2 w-40">
              Book session
            </button>
            <button className="rounded-full border-2 border-white hover:bg-white hover:text-black p-2 w-50">
              View our work
            </button>
          </div>
        </div>
      </section>

      <div className="video fixed inset-0 w-screen h-screen pointer-events-none">
        <video
          ref={videoRef}
          src="/videos/input.mp4"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          className="w-full h-full object-cover"
        />
      </div>
    </>
  );
};

export default Hero;