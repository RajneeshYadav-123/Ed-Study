import React from "react";
import Instructor from "../../../assets/Images/Instructor.png";
import HighlightText from "./HighlightText";
import { FaArrowRight } from "react-icons/fa";
import CTAButton from "./Button";

const InstructorSection = () => {
  return (
    <div className="mt-16">
      <div className="flex flex-col sm:flex-row gap-10 sm:gap-20 items-center">

        {/* Image Section */}
     <div className="w-full sm:w-[50%] flex justify-center">
  <img
    src={Instructor}
    alt="Instructor"
    className="shadow-white shadow-[-20px_-20px_0_0] w-full max-w-[300px] sm:max-w-[500px]"
  />
</div>

        {/* Text Section */}
        <div className="flex flex-col w-full sm:w-[50%] gap-6 text-center sm:text-left items-center sm:items-start">

          <div className="text-4xl font-semibold">
            Become an <HighlightText text={" Instructor"} />
          </div>

          <p className="font-medium text-[16px] text-richblack-300 w-[90%] sm:w-[80%]">
            Instructors from around the world teach millions of students on StudyNotion.
            We provide the tools and skills to teach what you love.
          </p>

          <div className="w-fit">
            <CTAButton active={true} linkto={"/dashboard/instructor"}>
              <div className="flex flex-row gap-2 items-center">
                Start Teaching Today
                <FaArrowRight />
              </div>
            </CTAButton>
          </div>

        </div>

      </div>
    </div>
  );
};

export default InstructorSection;
