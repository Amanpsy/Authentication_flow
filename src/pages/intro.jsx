import React, { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { useNavigate } from "react-router-dom";

gsap.registerPlugin();

function Intro() {
  const containerRef = useRef(null);
  const textRef = useRef(null);
  const buttonRef = useRef(null);
  const navigate = useNavigate();

  useGSAP(() => {
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

    tl.from(textRef.current, {
      duration: 1,
      y: 50,
      opacity: 0,
      filter: "blur(6px)",
      scale: 0.9,
    })
      .to(textRef.current, {
        duration: 0.8,
        scale: 1.05,
        color: "#00b3b3", // Bright teal accent
        yoyo: true,
        repeat: 1,
      })
      .from(buttonRef.current, {
        duration: 1,
        y: 30,
        opacity: 0,
        filter: "blur(4px)",
        scale: 0.9,
      }, "-=0.5");
  }, { scope: containerRef });

  return (
    <div
      ref={containerRef}
      className="flex flex-col items-center justify-center h-screen bg-gradient-to-br from-[#008080] to-[#00b3b3] text-white"
    >
      <h1
        ref={textRef}
        className="text-5xl md:text-6xl font-extrabold mb-8 tracking-wide drop-shadow-lg"
      >
        Authentication Assignment
      </h1>
      <button
        ref={buttonRef}
        onClick={() => navigate("/login")}
        className="bg-white text-[#008080] px-8 py-4 rounded-2xl font-bold shadow-2xl hover:scale-110 hover:shadow-3xl transition-all duration-300 transform"
        style={{ border: "2px solid #00b3b3" }}
      >
        Click to Begin 🚀
      </button>
    </div>
  );
}

export default Intro;
