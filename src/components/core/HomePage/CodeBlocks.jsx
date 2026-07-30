import React from "react";
import CTAButton from "./Button";
import HighlightText from "./HighlightText";
import { FaArrowRight } from "react-icons/fa";
import { TypeAnimation } from "react-type-animation";

const CodeBlocks = ({
  position,
  heading,
  subheading,
  ctabtn1,
  ctabtn2,
  codeblock,
  backgroundGradient,
  codeColor,
}) => {
  return (
    <div
      className={`flex flex-col lg:${position} items-center lg:items-start my-20 gap-10 w-full px-4 sm:px-6 md:px-8`}
    >
      {/* TEXT SECTION */}
      <div className="w-full lg:w-[50%] flex flex-col gap-8 text-center lg:text-left">
        {heading}

        <div className="text-richblack-300 font-bold">{subheading}</div>

   <div className="flex flex-row flex-wrap gap-4 mt-7 justify-center lg:justify-start">
  <CTAButton active={ctabtn1.active} linkto={ctabtn1.linkto}>
    <div className="flex gap-2 items-center">
      {ctabtn1.btnText}
      <FaArrowRight />
    </div>
  </CTAButton>

  <CTAButton active={ctabtn2.active} linkto={ctabtn2.linkto}>
    {ctabtn2.btnText}
  </CTAButton>
</div>

      </div>

      {/* CODE BLOCK SECTION */}
      <div className="codeblock relative flex w-full lg:w-[600px] min-h-[280px] py-6 px-4 text-[14px] rounded-md overflow-hidden bg-richblack-800">
        {/* Glossy Background */}
        <div className="absolute inset-0 z-0 rounded-md bg-gradient-to-br from-[#87CEEB33] via-[#1A1A1A99] to-transparent backdrop-blur-md opacity-90" />

        {/* Line Numbers */}
        <div className="text-center flex flex-col w-[8%] text-richblack-400 font-inter font-bold leading-[1.6] z-10">
          {[...Array(11)].map((_, index) => (
            <p key={index}>{index + 1}</p>
          ))}
        </div>

        {/* Code Animation */}
        <div
          className={`w-[92%] flex flex-col gap-2 font-bold font-mono ${codeColor} pl-4 leading-[1.6] z-10`}
        >
          <TypeAnimation
            sequence={[codeblock, 10000, ""]}
            repeat={Infinity}
            cursor={true}
            omitDeletionAnimation={true}
            style={{
              whiteSpace: "pre-line",
              display: "block",
            }}
          />
        </div>
      </div>
    </div>
  );
};

export default CodeBlocks;
