"use client";
import React from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { useRef } from "react";

// Register the GSAP plugin
gsap.registerPlugin(useGSAP);

const GsapBasics = () => {
  const container = useRef(null);

  useGSAP(
    () => {
      gsap.fromTo(
        container.current,
        { opacity: 0, y: 60 },
        { opacity: 1, y: 0, duration: 2, ease: "power2.out" },
      );
    },
    { scope: container },
  );

  // spining round
  useGSAP(() => {
    gsap.to("#box", {
      rotate: 360,
      repeat: -1,
      ease: "linear",
      duration: 2,
      transformOrigin: "center center",
    });
  });

  return (
    <div className="flex flex-col gap-28 ">
      <div
        ref={container}
        style={{
          width: 120,
          height: 120,
          background: "#18A0FB",
          color: "white",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: 12,
          fontWeight: 600,
        }}
      >
        Gsap Basics
      </div>
      <div
        id="box"
        className="h-[400px] w-[400px] text-black uppercase flex items-center justify-center bg-gray-100"
      >
        circlation animation
      </div>

      <div>
        <div>div1</div>
        <div>div2</div>
        <div>div3</div>
      </div>
    </div>
  );
};

export default GsapBasics;
